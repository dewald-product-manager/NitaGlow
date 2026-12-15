/**
 * One eased glide for every programmatic scroll: links to a place on the same page, and the back-to-top button.
 * A long, soft ease-in-out whose length grows a little with the distance, so a short hop and a trip to the top of a
 * long page both feel unhurried. Any wheel, touch, key or pointer press hands the page straight back to the reader.
 */
import { offFrame, onFrame, write } from './frame';

type Cleanup = () => void;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let run = 0;
let cancelRun: (() => void) | null = null;

export function glideTo(y: number, done?: () => void) {
  cancelRun?.();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const to = Math.max(0, Math.min(max, y));
  const from = window.scrollY;
  const dist = Math.abs(to - from);
  if (reduced() || dist < 2) { window.scrollTo({ top: to, behavior: 'instant' as ScrollBehavior }); done?.(); return; }
  const dur = Math.min(1500, Math.max(650, 420 + dist * 0.16));
  const t0 = performance.now();
  const stop = () => { cancelAnimationFrame(run); run = 0; off(); cancelRun = null; };
  const off = () => ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((k) => window.removeEventListener(k, stop));
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((k) => window.addEventListener(k, stop, { passive: true }));
  cancelRun = stop;
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / dur);
    window.scrollTo({ top: from + (to - from) * ease(t), behavior: 'instant' as ScrollBehavior });
    if (t < 1) run = requestAnimationFrame(step);
    else { stop(); done?.(); }
  };
  run = requestAnimationFrame(step);
}

/** where a section should land: under the fixed header (and the page's sub-navigation, if any), honouring scroll-margin */
function landing(el: HTMLElement) {
  const cs = getComputedStyle(el);
  const margin = parseFloat(cs.scrollMarginTop) || 0;
  let off = margin;
  /* a negative margin (phones) trims html's scroll-padding, which the browser adds for a native jump: add it here too */
  if (margin < 0) off += parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  if (!margin) {
    const header = document.querySelector<HTMLElement>('.site-header');
    off = (header?.offsetHeight ?? 80) + 16;
  }
  return el.getBoundingClientRect().top + window.scrollY - off;
}

/** same-page links glide instead of jumping; the address and keyboard focus follow, as with a native anchor */
export function initGlideLinks(): Cleanup {
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank') return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname.replace(/\/$/, '') !== window.location.pathname.replace(/\/$/, '')) return;
    const id = decodeURIComponent(url.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    glideTo(landing(el), () => {
      if (!el.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    });
    history.pushState(null, '', url.hash);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

/**
 * Back to top: a square button that appears once the reader is well past the opening screen. It sits just above the
 * floating call to action (or the phone tab bar, when either is showing), fills with ink on hover, and a thin line
 * along its foot shows how far down the page the reader is.
 */
export function initBackTop(): Cleanup {
  const btn = document.querySelector<HTMLButtonElement>('.to-top');
  if (!btn) return () => {};
  const bar = btn.querySelector<HTMLElement>('.tt-bar');
  const wideQ = window.matchMedia('(min-width: 1041px)');
  const paint = () => {
    if (!wideQ.matches) return; /* phones have no back-to-top button */
    const vh = window.innerHeight;
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const on = y > vh * 1.2;
    /* lift clear of whatever else is pinned to the foot of the screen */
    const base = btn.getBoundingClientRect().bottom + (parseFloat(btn.style.getPropertyValue('--lift')) || 0);
    let top = vh;
    [document.querySelector<HTMLElement>('.float-cta.show'), document.querySelector<HTMLElement>('.tabbar:not(.tb-hide)')].forEach((el) => {
      if (!el || getComputedStyle(el).display === 'none') return;
      const r = el.getBoundingClientRect();
      if (r.height && r.top < vh && r.right > btn.getBoundingClientRect().left) top = Math.min(top, r.top);
    });
    const lift = top < vh ? Math.max(0, base - top + 10) : 0;
    write(() => {
      btn.classList.toggle('show', on);
      /* one control in the corner at a time: the next-section arrow steps aside once back-to-top is offered */
      document.documentElement.classList.toggle('tt-on', on);
      bar?.style.setProperty('transform', `scaleX(${Math.min(1, y / max).toFixed(4)})`);
      btn.style.setProperty('--tp', Math.min(1, y / max).toFixed(4));
      btn.style.setProperty('--lift', `${lift.toFixed(1)}px`);
    });
  };
  const ask = () => onFrame(paint);
  const onClick = () => {
    glideTo(0, () => document.querySelector<HTMLElement>('.site-header a, a.skip')?.focus({ preventScroll: true }));
  };
  btn.addEventListener('click', onClick);
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  /* the call to action and the tab bar settle a moment after the scroll; check again once they have */
  const tick = window.setInterval(ask, 400);
  ask();
  return () => {
    btn.removeEventListener('click', onClick);
    window.removeEventListener('scroll', ask);
    window.removeEventListener('resize', ask);
    window.clearInterval(tick);
    document.documentElement.classList.remove('tt-on');
    offFrame(paint);
  };
}
