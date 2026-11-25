/**
 * Moving through content: numbered lists that follow the reader, steppers that mark the current step,
 * and a story rail that fills as the steps go by. Plain DOM, no dependencies; skipped for reduced motion.
 */
type Cleanup = () => void;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** One frame loop for everything here, driven by scroll and resize. */
export function initJourney(reduce: boolean): Cleanup {
  const q = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
  const lists = q('.unlock, .numbered').map((list) => ({ list, rows: Array.from(list.querySelectorAll<HTMLElement>(':scope > li')) }));
  const steppers = q('.stepper').map((st) => ({ st, items: Array.from(st.querySelectorAll<HTMLElement>(':scope > li')) }));
  const stories = q('.story-steps').map((el) => ({ el, steps: Array.from(el.querySelectorAll<HTMLElement>('.story-step')), media: el.closest('.story-wrap')?.querySelector<HTMLElement>('.story-media') ?? null }));
  if (!lists.length && !steppers.length && !stories.length) return () => {};

  if (reduce) {
    lists.forEach(({ list, rows }) => { list.style.setProperty('--rp', '1'); rows.forEach((r) => r.classList.add('seen')); });
    return () => lists.forEach(({ list, rows }) => { list.style.removeProperty('--rp'); rows.forEach((r) => r.classList.remove('seen')); });
  }

  lists.forEach(({ list }) => list.classList.add('follow'));
  let raf = 0;
  const paint = () => {
    raf = 0;
    const vh = window.innerHeight;
    const mid = vh * 0.55;
    lists.forEach(({ list, rows }) => {
      const r = list.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      list.style.setProperty('--rp', clamp((mid - r.top) / Math.max(1, r.height), 0, 1).toFixed(3));
      let best = -1, dist = Infinity;
      rows.forEach((row, i) => {
        const b = row.getBoundingClientRect();
        const d = Math.abs(b.top + b.height / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      const inside = r.top < mid && r.bottom > mid - 40;
      rows.forEach((row, i) => {
        row.classList.toggle('cur', inside && i === best);
        row.classList.toggle('seen', rows[i].getBoundingClientRect().top < mid);
      });
    });
    steppers.forEach(({ st, items }) => {
      const on = items.filter((li) => li.classList.contains('on'));
      items.forEach((li) => li.classList.toggle('cur', on.length > 0 && li === on[on.length - 1]));
    });
    stories.forEach(({ el, steps, media }) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = clamp((mid - r.top) / Math.max(1, r.height), 0, 1);
      el.style.setProperty('--sp', p.toFixed(3));
      media?.style.setProperty('--sp', p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle('past', s.getBoundingClientRect().top + s.offsetHeight / 2 < mid && !s.classList.contains('on') && i >= 0));
    });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  const mo = new MutationObserver(ask);
  steppers.forEach(({ st }) => mo.observe(st, { attributes: true, subtree: true, attributeFilter: ['class'] }));
  ask();
  return () => {
    window.removeEventListener('scroll', ask);
    window.removeEventListener('resize', ask);
    mo.disconnect();
    cancelAnimationFrame(raf);
    lists.forEach(({ list, rows }) => { list.classList.remove('follow'); list.style.removeProperty('--rp'); rows.forEach((r) => r.classList.remove('cur', 'seen')); });
    steppers.forEach(({ items }) => items.forEach((li) => li.classList.remove('cur')));
    stories.forEach(({ el, steps, media }) => { el.style.removeProperty('--sp'); media?.style.removeProperty('--sp'); steps.forEach((s) => s.classList.remove('past')); });
  };
}
