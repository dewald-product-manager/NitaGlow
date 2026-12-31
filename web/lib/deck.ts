/**
 * Decks: on phones a list marked data-deck is one row of cards to swipe through, instead of a stack down the page.
 * The row itself is CSS (styles/mobile/core.css: native scrolling with snap points), so it works before and without
 * this script. This adds the pager under each row: a segment per card, the count, and previous/next buttons for anyone
 * who would rather tap than swipe. Wide screens never see any of it.
 *
 *   data-deck            the row; its children are the cards
 *   data-deck-label      what the row holds, for screen readers
 *   data-deck-flat       on a wrapper inside the row whose children are cards too
 */
type Cleanup = () => void;
let deckId = 0;

const arrow = (d: string) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

/** Is the ground behind this element dark? The first painted background up the tree decides. */
function onDark(el: HTMLElement): boolean {
  for (let n: HTMLElement | null = el.parentElement; n; n = n.parentElement) {
    const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (m && (m[3] ?? 1) > 0.5) return m[0] * 0.299 + m[1] * 0.587 + m[2] * 0.114 < 128;
  }
  return false;
}

export function initDecks(reduce: boolean): Cleanup {
  const phone = window.matchMedia('(max-width: 860px)');
  const offs = Array.from(document.querySelectorAll<HTMLElement>('[data-deck]')).map((row) => initDeck(row, phone, reduce));
  return () => offs.forEach((off) => off());
}

function initDeck(row: HTMLElement, phone: MediaQueryList, reduce: boolean): Cleanup {
  const cardsOf = () => Array.from(row.children)
    .flatMap((c) => (c.hasAttribute('data-deck-flat') ? Array.from(c.children) : [c]))
    .filter((c): c is HTMLElement => c instanceof HTMLElement && c.offsetWidth > 0);

  const ui = document.createElement('div');
  ui.className = 'deck-ui';
  ui.hidden = true;
  ui.innerHTML = `<span class="deck-seg" aria-hidden="true"></span><span class="deck-n" role="status" aria-live="polite" aria-atomic="true"></span><span class="deck-go"><button type="button" aria-label="Previous">${arrow('M14 6l-6 6 6 6')}</button><button type="button" aria-label="Next">${arrow('M10 6l6 6-6 6')}</button></span>`;
  row.insertAdjacentElement('afterend', ui);
  const seg = ui.querySelector<HTMLElement>('.deck-seg')!;
  const num = ui.querySelector<HTMLElement>('.deck-n')!;
  const [prev, next] = Array.from(ui.querySelectorAll<HTMLButtonElement>('button'));
  const jumpNav = row.previousElementSibling instanceof HTMLElement && row.previousElementSibling.matches('[data-deck-nav]')
    ? row.previousElementSibling
    : null;
  const jumpLinks = jumpNav ? Array.from(jumpNav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) : [];
  const label = row.dataset.deckLabel;
  if (label) { prev.setAttribute('aria-label', `Previous: ${label}`); next.setAttribute('aria-label', `Next: ${label}`); }
  let assignedId = false;

  /* xs: the places the row can rest. On a phone that is one per card; on a tablet, where two or three cards show at
     once, the last cards share the final place, so the count never jumps from 2 to 4 */
  let cards: HTMLElement[] = [], xs: number[] = [], cur = -1, raf = 0, max = 0, live0 = false;
  const paint = () => {
    raf = 0;
    if (!cards.length) return;
    const x = row.scrollLeft;
    /* the card nearest the resting line; the last one once the row can go no further */
    let at = 0;
    if (x >= max - 2) at = xs.length - 1;
    else xs.forEach((v, i) => { if (Math.abs(v - x) < Math.abs(xs[at] - x)) at = i; });
    if (at === cur) return;
    cur = at;
    Array.from(seg.children).forEach((s, i) => s.classList.toggle('on', i === at));
    cards.forEach((c, i) => c.classList.toggle('deck-cur', i === at));
    num.textContent = `${at + 1} / ${xs.length}`;
    num.setAttribute('aria-label', `Item ${at + 1} of ${xs.length}`);
    if (jumpLinks.length) {
      const currentId = cards[at]?.id;
      jumpLinks.forEach((link) => {
        if (link.hash === `#${currentId}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    prev.disabled = at === 0;
    next.disabled = at === xs.length - 1;
  };
  const measure = () => {
    const was = live0 ? xs.length : 0;
    cards = phone.matches ? cardsOf() : [];
    max = row.scrollWidth - row.clientWidth;
    const live = cards.length > 1 && max > 4;
    live0 = live;
    ui.hidden = !live;
    row.classList.toggle('deck-live', live);
    if (!live) {
      cards = []; cur = -1;
      row.removeAttribute('tabindex'); row.removeAttribute('role'); row.removeAttribute('aria-roledescription');
      if (assignedId) { row.removeAttribute('id'); assignedId = false; }
      return;
    }
    if (!row.id) { row.id = `mobile-deck-${++deckId}`; assignedId = true; }
    row.tabIndex = 0;
    if (!/^(UL|OL)$/.test(row.tagName)) { row.setAttribute('role', 'group'); row.setAttribute('aria-roledescription', 'carousel'); }
    if (label && !row.hasAttribute('aria-label')) row.setAttribute('aria-label', label);
    prev.setAttribute('aria-controls', row.id); next.setAttribute('aria-controls', row.id);
    ui.classList.toggle('dark', onDark(row));
    const pad = parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
    const left = row.getBoundingClientRect().left;
    const near = cards[0].offsetWidth * 0.2;
    xs = cards.map((c) => Math.min(max, Math.max(0, c.getBoundingClientRect().left - left + row.scrollLeft - pad)))
      .filter((v, i, all) => i === 0 || v - all[i - 1] > near);
    /* a short last step is folded into the one before it, which then rests at the very end */
    if (max - xs[xs.length - 1] > 2) xs[xs.length - 1] = max;
    if (was !== xs.length) seg.innerHTML = '<i></i>'.repeat(xs.length);
    cur = -1;
    paint();
  };
  const go = (i: number) => {
    const to = Math.min(xs.length - 1, Math.max(0, i));
    row.scrollTo({ left: xs[to], behavior: reduce ? 'auto' : 'smooth' });
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
  const onKey = (event: KeyboardEvent) => {
    if (!live0 || event.target !== row) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(cur - 1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); go(cur + 1); }
    else if (event.key === 'Home') { event.preventDefault(); go(0); }
    else if (event.key === 'End') { event.preventDefault(); go(xs.length - 1); }
  };
  const back = () => go(cur - 1), on = () => go(cur + 1);
  row.addEventListener('scroll', onScroll, { passive: true });
  row.addEventListener('keydown', onKey);
  prev.addEventListener('click', back);
  next.addEventListener('click', on);
  const ro = new ResizeObserver(() => measure());
  ro.observe(row);
  phone.addEventListener('change', measure);
  measure();
  return () => {
    row.removeEventListener('scroll', onScroll);
    row.removeEventListener('keydown', onKey);
    phone.removeEventListener('change', measure);
    ro.disconnect();
    cancelAnimationFrame(raf);
    ui.remove();
    row.classList.remove('deck-live');
    if (assignedId) row.removeAttribute('id');
    cardsOf().forEach((c) => c.classList.remove('deck-cur'));
  };
}
