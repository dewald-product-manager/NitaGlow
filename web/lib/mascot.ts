/**
 * The hero mascot turns a little towards the pointer and with the scroll: nine illustrated views in one sheet, blended
 * between neighbours so the turn is smooth. Nothing moves on its own; it only follows the reader.
 */
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export function initMascot(reduce: boolean): () => void {
  const el = document.querySelector<HTMLElement>('[data-turn]');
  const hero = el?.closest<HTMLElement>('.hero');
  if (!el || !hero || reduce) return () => {};
  const a = el.querySelector<HTMLElement>('i.a'), b = el.querySelector<HTMLElement>('i.b');
  if (!a || !b) return () => {};
  const N = 9, COLS = 3;
  let pointer = 0, cur = 4, raf = 0, ready = false;
  const sheet = new Image();
  sheet.onload = () => { ready = true; el.classList.add('turning'); draw(); };
  const src = getComputedStyle(el).getPropertyValue('--sheet').trim().replace(/^url\(["']?|["']?\)$/g, '');
  const place = (n: HTMLElement, f: number) => { n.style.backgroundPosition = `${(f % COLS) * 50}% ${Math.floor(f / COLS) * 50}%`; };
  const want = () => { const r = hero.getBoundingClientRect(); const sc = clamp(-r.top / Math.max(1, r.height), 0, 1); return clamp(4 + pointer * 3.2 - sc * 2.5, 0, N - 1); };
  const draw = () => {
    raf = 0; if (!ready) return;
    const w = want(); cur += (w - cur) * 0.1;
    const i = Math.min(N - 2, Math.floor(cur)), f = cur - i;
    place(a, i); place(b, i + 1); b.style.opacity = f.toFixed(3);
    if (Math.abs(w - cur) > 0.002) raf = requestAnimationFrame(draw);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const r = hero.getBoundingClientRect(); pointer = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1); wake(); };
  const leave = () => { pointer = 0; wake(); };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !sheet.src && src) sheet.src = src; });
  io.observe(el);
  hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave);
  window.addEventListener('scroll', wake, { passive: true });
  return () => { cancelAnimationFrame(raf); io.disconnect(); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); window.removeEventListener('scroll', wake); el.classList.remove('turning'); };
}
