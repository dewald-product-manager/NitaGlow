/**
 * Rows of cards on wide screens: "The proof" and "Four ways to work with us" on Home, "What Oribi looks for" on Investors.
 *
 * The row is an ordinary scrolling row with snap points (styles/slider.css), so a trackpad, a touch screen, shift and the
 * wheel, Tab and a screen reader all move it the way they move anything else, and the page scrolls past it untouched. This
 * adds what a mouse and a keyboard lack: the row can be taken hold of, thrown and caught again; a button each way; the
 * arrow keys. (Phones have the same rows with their own pager: lib/deck.ts.)
 *
 *   while it is held     the row is the hand: it moves exactly as far, with no easing; past either end it gives a little
 *   when it is let go    it leaves at the speed it was moving, and one spring brings it to rest on a card
 */
type Cleanup = () => void;

/** per ms: how firmly the spring pulls. It is critically damped, so the row never swings past where it is going */
const PULL = 0.0098;
/** ms: a thrown row is headed for where it would be after this long at the speed it left the hand */
const CARRY = 210;
/** px per ms: a flick, which moves on by a card however short it was */
const FLICK = 0.32;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function initSliders(reduce: boolean): Cleanup {
  const offs = Array.from(document.querySelectorAll<HTMLElement>('[data-pcar]')).map((root) => slider(root, reduce));
  return () => offs.forEach((off) => off());
}

function slider(root: HTMLElement, reduce: boolean): Cleanup {
  const track = root.querySelector<HTMLElement>('.pc-track');
  const cards = Array.from(root.querySelectorAll<HTMLElement>('.pc-card'));
  const count = root.querySelector<HTMLElement>('.pc-n b');
  const bar = root.querySelector<HTMLElement>('.pc-bar i');
  const [prev, next] = Array.from(root.querySelectorAll<HTMLButtonElement>('.pc-go button'));
  if (!track || !prev || !next || cards.length < 2) return () => {};
  const wide = window.matchMedia('(min-width: 861px)');
  const label = track.dataset.deckLabel;

  /* rests: where the row stops for each card. The last card stops against the right edge of the page's column */
  let live = false, rests: number[] = [], end = 0, at = -1;
  const nearest = (x: number) => rests.reduce((best, r, i) => (Math.abs(r - x) < Math.abs(rests[best] - x) ? i : best), 0);

  const measure = () => {
    if (!live) return;
    end = Math.max(0, track.scrollWidth - track.clientWidth);
    const first = cards[0].getBoundingClientRect().left;
    rests = cards.map((c) => Math.min(end, c.getBoundingClientRect().left - first));
    at = -1;
    paint();
  };

  /* which card is at the front, and which buttons still lead somewhere. They stay in the tab order at the ends of the row,
     so the keyboard never loses its place */
  const paint = () => {
    /* the line under the row: how far along it is, a quarter long at the first card and full at the last */
    if (bar) bar.style.setProperty('--rp', (end ? (track.scrollLeft / end) * (1 - 1 / cards.length) + 1 / cards.length : 1).toFixed(4));
    const i = nearest(track.scrollLeft);
    if (i === at) return;
    at = i;
    if (count) count.textContent = String(i + 1).padStart(2, '0');
    prev.setAttribute('aria-disabled', String(i === 0));
    next.setAttribute('aria-disabled', String(i === cards.length - 1));
  };

  /* ---- the spring ---- */
  let raf = 0, last = 0, x = 0, v = 0, goal = 0;
  /* past an end the row follows less and less, and never further than a fifth of the window */
  const give = (o: number) => { const w = track.clientWidth * 0.2; return Math.sign(o) * w * (1 - 1 / ((Math.abs(o) * 0.55) / w + 1)); };
  const place = () => {
    const inside = clamp(x, 0, end), o = x - inside;
    track.scrollLeft = inside;
    track.style.transform = o ? `translate3d(${(-give(o)).toFixed(2)}px, 0, 0)` : '';
  };
  const hold = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
  /* snapping is the browser's again once the row is at rest */
  const settle = () => { hold(); v = 0; track.style.transform = ''; root.classList.remove('moving'); };
  const step = (now: number) => {
    const dt = last ? Math.min(40, now - last) : 1000 / 60;
    last = now;
    const d = x - goal, pull = v + PULL * d, fade = Math.exp(-PULL * dt);
    x = goal + (d + pull * dt) * fade;
    v = (v - PULL * pull * dt) * fade;
    if (Math.abs(x - goal) < 0.4 && Math.abs(v) < 0.02) { x = goal; place(); settle(); return; }
    place();
    raf = requestAnimationFrame(step);
  };
  const glide = (to: number, speed = 0) => {
    goal = to;
    if (reduce) { x = to; place(); settle(); return; }
    if (!raf) { if (!held) x = track.scrollLeft; v = speed; raf = requestAnimationFrame(step); }
    root.classList.add('moving');
  };
  const go = (i: number, speed = 0) => glide(rests[clamp(i, 0, cards.length - 1)], speed);
  /* pressed again while it is still moving: on from the card it was headed for */
  const by = (n: number) => go((raf ? nearest(goal) : at) + n);

  /* ---- the hand ---- */
  let id = -1, x0 = 0, y0 = 0, from = 0, held = false, start = 0, trail: { t: number; x: number }[] = [];
  const take = (e: PointerEvent) => {
    held = true;
    x0 = e.clientX;
    track.setPointerCapture(e.pointerId);
    root.classList.add('moving', 'held');
    window.getSelection()?.removeAllRanges();
  };
  const down = (e: PointerEvent) => {
    if (!live || e.pointerType === 'touch' || e.button !== 0 || end < 2) return;
    id = e.pointerId; x0 = e.clientX; y0 = e.clientY;
    trail = [{ t: e.timeStamp, x: e.clientX }];
    /* a press on a row that is still gliding catches it where it is */
    if (raf) { hold(); start = nearest(goal); from = x; take(e); }
    else { from = track.scrollLeft; start = nearest(from); }
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    if (!held) {
      const dx = Math.abs(e.clientX - x0);
      if (dx < 5 || dx < Math.abs(e.clientY - y0)) return;
      take(e);
    }
    trail.push({ t: e.timeStamp, x: e.clientX });
    while (trail.length > 2 && e.timeStamp - trail[0].t > 90) trail.shift();
    x = from - (e.clientX - x0);
    place();
  };
  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    id = -1;
    if (!held) return;
    /* the press ends here: it does not also open the link it ended on */
    const swallow = (c: Event) => { c.preventDefault(); c.stopPropagation(); };
    window.addEventListener('click', swallow, { capture: true, once: true });
    window.setTimeout(() => window.removeEventListener('click', swallow, true), 60);
    const a = trail[0], b = trail[trail.length - 1];
    const speed = e.type === 'pointerup' && b.t > a.t && e.timeStamp - b.t < 60 ? -(b.x - a.x) / (b.t - a.t) : 0;
    let i = nearest(x + speed * CARRY);
    if (i === start && Math.abs(speed) > FLICK) i = start + Math.sign(speed);
    go(i, speed);
    held = false;
    root.classList.remove('held');
  };

  const key = (e: KeyboardEvent) => {
    if (!live || e.altKey || e.ctrlKey || e.metaKey) return;
    const to = { ArrowRight: () => by(1), ArrowLeft: () => by(-1), Home: () => go(0), End: () => go(cards.length - 1) }[e.key];
    if (!to || (/^(Home|End)$/.test(e.key) && e.target !== track)) return;
    e.preventDefault();
    to();
  };
  /* a trackpad pushed sideways takes over from the glide */
  const wheel = (e: WheelEvent) => { if (raf && Math.abs(e.deltaX) > Math.abs(e.deltaY)) settle(); };
  const back = () => { if (at > 0 || raf) by(-1); };
  const on = () => { if (at < cards.length - 1 || raf) by(1); };
  const noGhost = (e: Event) => e.preventDefault();

  /* each card's figures are drawn once, when the card is first there to be read */
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    e.target.classList.add('on');
    e.target.querySelector('.item')?.classList.add('on');
  }), { threshold: 0.4 });
  cards.forEach((c) => seen.observe(c));

  const set = () => {
    const was = live;
    live = wide.matches;
    if (live === was) return;
    root.classList.toggle('live', live);
    if (live) {
      track.tabIndex = 0;
      track.setAttribute('role', 'group');
      if (label) track.setAttribute('aria-label', label);
      measure();
    } else {
      id = -1; held = false;
      settle();
      root.classList.remove('held');
      ['tabindex', 'role', 'aria-label'].forEach((a) => track.removeAttribute(a));
      at = -1;
    }
  };

  const ro = new ResizeObserver(measure);
  ro.observe(track);
  track.addEventListener('scroll', paint, { passive: true });
  track.addEventListener('pointerdown', down);
  track.addEventListener('pointermove', move);
  track.addEventListener('pointerup', up);
  track.addEventListener('pointercancel', up);
  track.addEventListener('dragstart', noGhost);
  track.addEventListener('wheel', wheel, { passive: true });
  root.addEventListener('keydown', key);
  prev.addEventListener('click', back);
  next.addEventListener('click', on);
  wide.addEventListener('change', set);
  set();
  return () => {
    hold();
    ro.disconnect();
    seen.disconnect();
    track.removeEventListener('scroll', paint);
    track.removeEventListener('pointerdown', down);
    track.removeEventListener('pointermove', move);
    track.removeEventListener('pointerup', up);
    track.removeEventListener('pointercancel', up);
    track.removeEventListener('dragstart', noGhost);
    track.removeEventListener('wheel', wheel);
    root.removeEventListener('keydown', key);
    prev.removeEventListener('click', back);
    next.removeEventListener('click', on);
    wide.removeEventListener('change', set);
    root.classList.remove('live', 'moving', 'held');
    track.style.transform = '';
  };
}
