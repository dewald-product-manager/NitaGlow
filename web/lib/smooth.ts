/**
 * Smooth wheel scrolling: a notched mouse wheel moves the page in steps of about 100 px, which reads as a jolt in the
 * held sections and carousels. Here each notch sets a target and the page eases toward it every frame, so it glides.
 * Only for a mouse wheel: a trackpad, touch, the keyboard and the scrollbar already scroll smoothly and stay native.
 * Off for reduced motion, inside anything that scrolls on its own, and with ctrl held (zoom). The page still scrolls
 * natively underneath (window.scrollTo), so sticky sections, scroll listeners and anchors all work as before.
 */
type Cleanup = () => void;

export function initSmoothWheel(): Cleanup {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  if (!window.matchMedia('(pointer: fine)').matches) return () => {};

  const root = document.documentElement;
  let target = window.scrollY, cur = window.scrollY, raf = 0, gliding = false;

  const max = () => root.scrollHeight - window.innerHeight;

  /* a notched wheel reports multiples of 120 in wheelDelta; a trackpad reports small, uneven steps */
  const isNotched = (e: WheelEvent) => {
    const wd = (e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY;
    if (typeof wd === 'number' && wd !== 0) return Math.abs(wd) % 120 === 0;
    return e.deltaMode !== 0 || Math.abs(e.deltaY) >= 50;
  };

  /* anything between the pointer and the page that scrolls vertically on its own keeps its own wheel */
  const scrollsItself = (el: Element | null) => {
    for (let n = el; n && n !== document.body && n !== root; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 1) return true;
    }
    return false;
  };

  /* time-based easing: the same glide at 60, 120 or 144 Hz and through a dropped frame, so it never stutters or drags */
  let last = 0;
  const step = (now: number) => {
    raf = 0;
    const dt = last ? Math.min(now - last, 50) : 16.7;
    last = now;
    cur += (target - cur) * (1 - Math.exp(-dt / 125));
    if (Math.abs(target - cur) < 0.5) cur = target;
    window.scrollTo({ top: cur, behavior: 'instant' as ScrollBehavior });
    if (cur !== target) raf = requestAnimationFrame(step);
    else { gliding = false; last = 0; }
  };

  const onWheel = (e: WheelEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (!isNotched(e) || scrollsItself(e.target as Element)) return;
    if (root.classList.contains('nav-open') || document.body.style.overflow === 'hidden') return;
    e.preventDefault();
    if (!gliding) { cur = window.scrollY; target = cur; }
    const px = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
    target = Math.max(0, Math.min(max(), target + px));
    gliding = true;
    if (!raf) raf = requestAnimationFrame(step);
  };

  /* any other scroll (keys, scrollbar, anchors, a script) takes over from the glide */
  const onScroll = () => { if (!gliding) { cur = target = window.scrollY; } };
  const stop = () => { if (gliding) { cancelAnimationFrame(raf); raf = 0; gliding = false; last = 0; cur = target = window.scrollY; } };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', stop);
  window.addEventListener('pointerdown', stop);
  root.classList.add('smooth-wheel');
  return () => {
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('keydown', stop);
    window.removeEventListener('pointerdown', stop);
    cancelAnimationFrame(raf);
    root.classList.remove('smooth-wheel');
  };
}
