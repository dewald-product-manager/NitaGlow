/**
 * Phones only: the few things CSS cannot do by itself. Nothing here moves the page; it only listens to where the reader
 * has put it, and each handler changes one or two properties that the phone can redraw without laying the page out again.
 *
 *   data-haul="km"         the road to scale: counts the kilometres and fills the road to where the reader is
 *   data-map, data-by      a picture flown between views by the swipe row named in data-by
 *   .gx[data-gaps]         the ring on The opportunity, set by the swipe row under it
 */
import { offFrame, onFrame, write } from './frame';

type Cleanup = () => void;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** How far along a row is, in cards: 1.5 is half way between the second and the third. */
function along(row: HTMLElement): number {
  const n = row.children.length - 1, max = row.scrollWidth - row.clientWidth;
  return n < 1 || max < 4 ? 0 : clamp((row.scrollLeft / max) * n, 0, n);
}

export function initMobile(reduce: boolean): Cleanup {
  const phone = window.matchMedia('(max-width: 860px)');
  let offs: Cleanup[] = [];
  const stop = () => { offs.forEach((f) => f()); offs = []; };

  const follow = (row: HTMLElement, paint: () => void) => {
    const ask = () => onFrame(paint);
    row.addEventListener('scroll', ask, { passive: true });
    const ro = new ResizeObserver(ask);
    ro.observe(row);
    ask();
    offs.push(() => { row.removeEventListener('scroll', ask); ro.disconnect(); offFrame(paint); });
  };

  const start = () => {
    stop();
    if (!phone.matches) return;

    document.querySelectorAll<HTMLElement>('[data-haul]').forEach((el) => {
      const km = Number(el.dataset.haul);
      const road = el.querySelector<HTMLElement>('.mxh-road'), here = el.querySelector<HTMLElement>('.mxh-here');
      const num = el.querySelector<HTMLElement>('[data-km]'), done = el.querySelector<HTMLElement>('.mxh-done');
      if (!road || !here || !num || !done) return;
      let seen = false, shown = -1;
      const paint = () => {
        const r = road.getBoundingClientRect(), h = here.getBoundingClientRect();
        /* the marker travels the road less its own height, so that run is what stands for the whole distance */
        const p = clamp((h.top - r.top) / Math.max(1, r.height - h.height));
        const v = Math.round((p * km) / 10) * 10;
        write(() => {
          done.style.transform = `scaleY(${p.toFixed(4)})`;
          if (v !== shown) { shown = v; num.textContent = v.toLocaleString('en-US'); here.classList.toggle('far', v > 70); }
        });
      };
      const ask = () => { if (seen) onFrame(paint); };
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; ask(); }, { rootMargin: '20%' });
      io.observe(el);
      window.addEventListener('scroll', ask, { passive: true });
      offs.push(() => { io.disconnect(); window.removeEventListener('scroll', ask); offFrame(paint); });
    });

    document.querySelectorAll<HTMLElement>('[data-map]').forEach((el) => {
      const row = document.querySelector<HTMLElement>(el.dataset.by ?? ''), pic = el.querySelector<HTMLElement>('.mxm-in');
      if (!row || !pic) return;
      const views = JSON.parse(el.dataset.map ?? '[]') as [number, number, number][];
      const pins = Array.from(pic.querySelectorAll('i'));
      follow(row, () => {
        const at = reduce ? Math.round(along(row)) : along(row);
        const i = Math.min(views.length - 2, Math.floor(at)), f = at - i, e = f * f * (3 - 2 * f);
        const [a, b] = [views[i], views[i + 1]];
        const mix = (k: 0 | 1 | 2) => a[k] + (b[k] - a[k]) * e;
        const w = pic.offsetWidth, h = pic.offsetHeight, W = el.clientWidth, H = el.clientHeight, z = mix(2);
        const x = clamp(W / 2 - (mix(0) / 100) * w * z, W - w * z, 0), y = clamp(H / 2 - (mix(1) / 100) * h * z, H - h * z, 0);
        const on = Math.round(at) - 1;
        write(() => {
          pic.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${z.toFixed(3)})`;
          pic.style.setProperty('--z', z.toFixed(3));
          pins.forEach((p, k) => p.classList.toggle('on', k === on));
        });
      });
    });

    document.querySelectorAll<HTMLElement>('.gx[data-gaps]').forEach((g) => {
      const row = g.querySelector<HTMLElement>('.gx-steps');
      if (row) follow(row, () => { const i = String(Math.round(along(row))); write(() => { g.dataset.g = i; }); });
    });
  };

  start();
  phone.addEventListener('change', start);
  return () => { phone.removeEventListener('change', start); stop(); };
}
