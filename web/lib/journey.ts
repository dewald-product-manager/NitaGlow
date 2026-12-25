/**
 * Moving through content: a story rail that fills as the steps go by. (Rows of cards: lib/slider.ts.)
 * Plain DOM, no dependencies; skipped for reduced motion.
 */
import { offFrame, onFrame, write } from './frame';

type Cleanup = () => void;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** One frame loop for everything here, driven by scroll and resize. */
export function initJourney(reduce: boolean): Cleanup {
  const q = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
  const stories = q('.story-steps').map((el) => ({ el, steps: Array.from(el.querySelectorAll<HTMLElement>('.story-step')), media: el.closest('.story-wrap')?.querySelector<HTMLElement>('.story-media') ?? null }));
  if (!stories.length || reduce) return () => {};

  const paint = () => {
    const vh = window.innerHeight;
    const mid = vh * 0.55;
    stories.forEach(({ el, steps, media }) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = clamp((mid - r.top) / Math.max(1, r.height), 0, 1);
      const past = steps.map((s) => s.getBoundingClientRect().top + s.offsetHeight / 2 < mid && !s.classList.contains('on'));
      write(() => {
        el.style.setProperty('--sp', p.toFixed(3));
        media?.style.setProperty('--sp', p.toFixed(3));
        steps.forEach((s, i) => s.classList.toggle('past', past[i]));
      });
    });
  };
  const ask = () => onFrame(paint);
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  ask();
  return () => {
    window.removeEventListener('scroll', ask);
    window.removeEventListener('resize', ask);
    offFrame(paint);
    stories.forEach(({ el, steps, media }) => { el.style.removeProperty('--sp'); media?.style.removeProperty('--sp'); steps.forEach((s) => s.classList.remove('past')); });
  };
}
