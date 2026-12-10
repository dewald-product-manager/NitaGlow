/**
 * Scroll polish for the long pages: headings that rise word by word, a section index that follows the
 * reader, and a soft light that follows the pointer across dark sections. Plain DOM code, no
 * dependencies; each piece returns a cleanup so it can re-run on navigation.
 */
type Cleanup = () => void;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Splits a heading into words, keeping inline emphasis, so each word can rise from behind a mask. */
export function initHeadings(reduce: boolean): Cleanup {
  if (reduce) return () => {};
  const done: Array<[HTMLElement, string]> = [];
  document.querySelectorAll<HTMLElement>('h2.reveal').forEach((h) => {
    if (h.dataset.kin) return;
    const label = (h.textContent ?? '').replace(/\s+/g, ' ').trim();
    const original = h.innerHTML;
    let n = 0;
    const walk = (src: Node): Node => {
      if (src.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (src.textContent ?? '').split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
          const mask = document.createElement('span');
          mask.className = 'kw';
          mask.setAttribute('aria-hidden', 'true');
          const inner = document.createElement('span');
          inner.textContent = t;
          inner.style.setProperty('--i', String(n++));
          mask.appendChild(inner);
          frag.appendChild(mask);
        });
        return frag;
      }
      const copy = (src as Element).cloneNode(false);
      src.childNodes.forEach((c) => copy.appendChild(walk(c)));
      return copy;
    };
    const next = document.createDocumentFragment();
    h.childNodes.forEach((c) => next.appendChild(walk(c)));
    h.textContent = '';
    h.appendChild(next);
    h.setAttribute('aria-label', label);
    h.dataset.kin = '1';
    h.classList.add('kin');
    done.push([h, original]);
  });
  return () => done.forEach(([h, html]) => {
    h.innerHTML = html;
    h.removeAttribute('aria-label');
    h.classList.remove('kin');
    delete h.dataset.kin;
  });
}

/** A slim index on the right edge (home page only): the numbered sections, with the current one lit. */
export function initSectionIndex(): Cleanup {
  const page = document.querySelector('main .page');
  if (!page?.querySelector(':scope > .hero')) return () => {};
  if (!window.matchMedia('(min-width: 1100px) and (hover: hover)').matches) return () => {};

  const items: { section: HTMLElement; num: string; text: string }[] = [];
  page.querySelectorAll<HTMLElement>('.sec-label, .ww-label, .ppl-label, .how-label').forEach((label) => {
    const b = label.querySelector('b');
    const section = label.closest('section');
    if (!b || !section) return;
    items.push({ section, num: (b.textContent ?? '').trim(), text: (label.textContent ?? '').replace(b.textContent ?? '', '').trim() });
  });
  if (items.length < 3) return () => {};

  const nav = document.createElement('nav');
  nav.className = 'sec-index';
  nav.setAttribute('aria-label', 'Sections on this page');
  const links = items.map(({ section, num, text }, i) => {
    if (!section.id) section.id = `sec-${i + 1}`;
    const a = document.createElement('a');
    a.href = `#${section.id}`;
    a.innerHTML = `<i></i><b>${num}</b><span>${text}</span>`;
    nav.appendChild(a);
    return a;
  });
  document.body.appendChild(nav);

  const live = new Set<number>();
  const paint = () => {
    const current = Math.min(...live);
    nav.classList.toggle('show', live.size > 0);
    links.forEach((a, i) => (i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const i = items.findIndex((it) => it.section === e.target);
      if (e.isIntersecting) live.add(i); else live.delete(i);
    });
    paint();
  }, { rootMargin: '-45% 0px -45% 0px' });
  items.forEach((it) => io.observe(it.section));
  return () => { io.disconnect(); nav.remove(); };
}

/** A soft light follows the pointer across dark sections, easing toward it rather than snapping. */
export function initAmbient(reduce: boolean, finePointer: boolean): Cleanup {
  if (reduce || !finePointer) return () => {};
  const off: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>('.section.navy, .cta-band').forEach((el) => {
    const glow = document.createElement('span');
    glow.className = 'amb';
    glow.setAttribute('aria-hidden', 'true');
    el.prepend(glow);
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      glow.style.setProperty('--ax', `${x.toFixed(1)}px`);
      glow.style.setProperty('--ay', `${y.toFixed(1)}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = clamp(e.clientX - r.left, 0, r.width);
      ty = clamp(e.clientY - r.top, 0, r.height);
      if (!el.classList.contains('lit')) { x = tx; y = ty; el.classList.add('lit'); }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => el.classList.remove('lit');
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    off.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
      glow.remove();
      el.classList.remove('lit');
    });
  });
  return () => off.forEach((f) => f());
}
