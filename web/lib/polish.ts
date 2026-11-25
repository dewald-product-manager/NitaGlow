/**
 * Scroll polish: dark sections rise in as stacked sheets with soft corners, and cards tilt in 3D
 * toward the pointer. Plain DOM code; both are skipped for reduced motion, and the tilt for touch.
 */
type Cleanup = () => void;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** A dark section slides up over the one before it, its top corners rounded until it fills the screen. */
export function initSheets(reduce: boolean): Cleanup {
  if (reduce) return () => {};
  const sheets = Array.from(document.querySelectorAll<HTMLElement>('.section.navy')).filter((el) => {
    const prev = el.previousElementSibling;
    return !!prev && prev.matches('.section:not(.navy), .section.tint');
  });
  if (!sheets.length) return () => {};

  const near = new Set<HTMLElement>();
  let ticking = false;
  const paint = () => {
    ticking = false;
    const vh = window.innerHeight;
    near.forEach((el) => {
      const t = clamp(el.getBoundingClientRect().top / (vh * 0.85), 0, 1);
      el.style.setProperty('--cr', `${(t * t * (3 - 2 * t)).toFixed(3)}`);
    });
  };
  const request = () => { if (near.size && !ticking) { ticking = true; requestAnimationFrame(paint); } };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? near.add(e.target as HTMLElement) : near.delete(e.target as HTMLElement)));
    request();
  }, { rootMargin: '10% 0px 0px 0px' });
  sheets.forEach((el) => { el.classList.add('sheet'); io.observe(el); });
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  return () => {
    io.disconnect();
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
    sheets.forEach((el) => { el.classList.remove('sheet'); el.style.removeProperty('--cr'); });
  };
}

/** Cards lean toward the pointer in 3D and settle flat when it leaves. */
export function initTilt(reduce: boolean, finePointer: boolean): Cleanup {
  if (reduce || !finePointer) return () => {};
  const off: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>('.pcard, .fig-card, .ally').forEach((el) => {
    el.classList.add('tilt');
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width, 0, 1) - 0.5;
      const y = clamp((e.clientY - r.top) / r.height, 0, 1) - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
    };
    const leave = () => { el.style.transform = ''; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    off.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.classList.remove('tilt');
      el.style.transform = '';
    });
  });
  return () => off.forEach((f) => f());
}
