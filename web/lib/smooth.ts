/**
 * The mouse wheel. A notched wheel moves the page in steps of about 100 px; here the page runs through those steps as one
 * movement: it answers on the very next frame, runs on evenly between notches and comes to rest softly.
 *
 * It follows the hand as closely as the browser's own wheel does (about 110 ms behind it on average; the browser: 100 ms).
 * Anything slower reads as lag, however soft it looks, so do not lengthen FOLLOW.
 *
 * Only for a notched wheel: a trackpad, touch, the keyboard and the scrollbar are smooth already and stay native. Off for
 * reduced motion, inside anything that scrolls on its own, and with ctrl held (zoom). The page still scrolls natively
 * underneath (window.scrollTo), so held sections, scroll-tied styles and anchors work as they always do.
 *
 * This runs on the page's own thread, so a computer that is too busy to draw every frame would show it as stutter. When
 * frames keep arriving late the wheel is handed back to the browser, which scrolls on a thread of its own.
 */
type Cleanup = () => void;

/** ms: how far behind the wheel each of the two easings runs */
const FOLLOW = 55;
/** px per ms: the last few pixels are covered at this pace, instead of creeping up to the resting place */
const LAST = 0.03;

export function initSmoothWheel(): Cleanup {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  if (!window.matchMedia('(pointer: fine)').matches) return () => {};

  const root = document.documentElement;
  let target = 0, lead = 0, cur = 0, raf = 0, last = 0;

  /* a notched wheel reports multiples of 120 in wheelDelta; a trackpad reports small, uneven steps */
  const isNotched = (e: WheelEvent) => {
    const wd = (e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY;
    if (typeof wd === 'number' && wd !== 0) return Math.abs(wd) % 120 === 0;
    return e.deltaMode !== 0 || Math.abs(e.deltaY) >= 50;
  };

  /* anything between the pointer and the page that scrolls vertically on its own keeps its own wheel */
  const scrollsItself = (el: Element | null) => {
    for (let n = el; n && n !== document.body && n !== root; n = n.parentElement) {
      if (n.scrollHeight > n.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) return true;
    }
    return false;
  };

  const rest = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };

  /* frames that came late, out of the last sixty drawn while gliding */
  let drawn = 0, late = 0;

  const step = (now: number) => {
    const dt = last ? Math.min(now - last, 40) : 1000 / 60;
    if (last) { drawn++; if (now - last > 30) late++; }
    last = now;
    /* in small sub-steps, so the movement is the same at 60, 120 and 165 Hz */
    const n = Math.max(1, Math.round(dt / 4)), k = 1 - Math.exp(-dt / n / FOLLOW);
    for (let i = 0; i < n; i++) { lead += (target - lead) * k; cur += (lead - cur) * k; }
    const left = target - cur;
    if (Math.abs(left) < 8) {
      const least = LAST * dt;
      if (Math.abs(left) <= least) cur = lead = target;
      else if (Math.abs(target - lead) < 1) cur += Math.sign(left) * least;
    }
    window.scrollTo({ top: cur, behavior: 'instant' as ScrollBehavior });
    if (drawn >= 60) { if (late > 9) { off(); return; } drawn = late = 0; }
    if (cur === target) rest();
    else raf = requestAnimationFrame(step);
  };

  const onWheel = (e: WheelEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (!isNotched(e) || scrollsItself(e.target as Element)) return;
    if (root.classList.contains('menu-lock') || document.body.style.overflow === 'hidden') return;
    e.preventDefault();
    const px = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
    if (!raf) cur = lead = target = window.scrollY;
    /* turned round: what was left of the old direction is dropped, so the page turns with the hand */
    else if ((target - cur) * px < 0) lead = target = cur;
    target = Math.max(0, Math.min(root.scrollHeight - window.innerHeight, target + px));
    if (!raf && target !== cur) raf = requestAnimationFrame(step);
  };

  /* any other way of moving (a key, the scrollbar, a press) takes over from the glide at once */
  const events = ['keydown', 'pointerdown'] as const;
  const off = () => {
    rest();
    window.removeEventListener('wheel', onWheel);
    events.forEach((k) => window.removeEventListener(k, rest));
  };
  window.addEventListener('wheel', onWheel, { passive: false });
  events.forEach((k) => window.addEventListener(k, rest));
  return off;
}
