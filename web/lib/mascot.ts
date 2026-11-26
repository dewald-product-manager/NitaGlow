/**
 * The hero illustration drifts a few pixels towards the pointer and with the scroll, so it sits in depth. It never moves
 * on its own; it only follows the reader.
 */
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export function initMascot(reduce: boolean): () => void {
  const el = document.querySelector<HTMLElement>('[data-turn]');
  const hero = el?.closest<HTMLElement>('.hero, .page-hero');
  if (!el || !hero || reduce) return () => {};
  let px = 0, py = 0, cx = 0, cy = 0, cs = 0, raf = 0;
  const frame = () => {
    raf = 0;
    const r = hero.getBoundingClientRect(); const sc = clamp(-r.top / Math.max(1, r.height), 0, 1);
    cx += (px - cx) * 0.08; cy += (py - cy) * 0.08; cs += (sc - cs) * 0.12;
    el.style.setProperty('--mx', cx.toFixed(4)); el.style.setProperty('--my', cy.toFixed(4)); el.style.setProperty('--ms', cs.toFixed(4));
    if (Math.abs(px - cx) + Math.abs(py - cy) + Math.abs(sc - cs) > 0.001) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const r = hero.getBoundingClientRect(); px = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1); py = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1); wake(); };
  const leave = () => { px = 0; py = 0; wake(); };
  hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave); window.addEventListener('scroll', wake, { passive: true });
  return () => { cancelAnimationFrame(raf); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); window.removeEventListener('scroll', wake); };
}
