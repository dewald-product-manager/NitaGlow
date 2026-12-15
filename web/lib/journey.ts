/**
 * Moving through content: numbered lists that follow the reader,
 * and a story rail that fills as the steps go by. Plain DOM, no dependencies; skipped for reduced motion.
 */
import { offFrame, onFrame, write } from './frame';
import { damper } from './motion';
import { initScene } from './scene';
import { initPan } from './pan3d';
import { Score } from './score';

type Cleanup = () => void;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** One frame loop for everything here, driven by scroll and resize. */
export function initJourney(reduce: boolean): Cleanup {
  const q = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
  const lists = q('.unlock, .numbered').map((list) => ({ list, rows: Array.from(list.querySelectorAll<HTMLElement>(':scope > li')) }));
  const stories = q('.story-steps').map((el) => ({ el, steps: Array.from(el.querySelectorAll<HTMLElement>('.story-step')), media: el.closest('.story-wrap')?.querySelector<HTMLElement>('.story-media') ?? null }));
  if (!lists.length && !stories.length) return () => {};

  if (reduce) {
    lists.forEach(({ list, rows }) => { list.style.setProperty('--rp', '1'); rows.forEach((r) => r.classList.add('seen')); });
    return () => lists.forEach(({ list, rows }) => { list.style.removeProperty('--rp'); rows.forEach((r) => r.classList.remove('seen')); });
  }

  lists.forEach(({ list }) => list.classList.add('follow'));
  const paint = () => {
    const vh = window.innerHeight;
    const mid = vh * 0.55;
    lists.forEach(({ list, rows }) => {
      const r = list.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      let best = -1, dist = Infinity;
      rows.forEach((row, i) => {
        const b = row.getBoundingClientRect();
        const d = Math.abs(b.top + b.height / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      const inside = r.top < mid && r.bottom > mid - 40;
      const seen = rows.map((row) => row.getBoundingClientRect().top < mid);
      write(() => {
        list.style.setProperty('--rp', clamp((mid - r.top) / Math.max(1, r.height), 0, 1).toFixed(3));
        rows.forEach((row, i) => {
          row.classList.toggle('cur', inside && i === best);
          row.classList.toggle('seen', seen[i]);
        });
      });
    });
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
    lists.forEach(({ list, rows }) => { list.classList.remove('follow'); list.style.removeProperty('--rp'); rows.forEach((r) => r.classList.remove('cur', 'seen')); });
    stories.forEach(({ el, steps, media }) => { el.style.removeProperty('--sp'); media?.style.removeProperty('--sp'); steps.forEach((s) => s.classList.remove('past')); });
  };
}

/**
 * The home page proof: on wide screens the panel pins while you scroll, and the four figures take
 * the stage one at a time, each counting up as it arrives, while the farm picture drifts and zooms.
 */
/* The card's curve (the photograph's right edge, as #pp-wave in app/page.tsx), sampled top to bottom in 0..1 units. */
const WAVE: [number, number][] = (() => {
  const segs: [number, number][][] = [
    [[0.97, 0], [0.95, 0.22], [0.88, 0.38], [0.83, 0.5]],
    [[0.83, 0.5], [0.77, 0.64], [0.7, 0.78], [0.74, 0.88]],
    [[0.74, 0.88], [0.77, 0.95], [0.82, 0.99], [0.84, 1]],
  ];
  const out: [number, number][] = [];
  segs.forEach(([a, b, c, d], n) => {
    for (let j = n ? 1 : 0; j <= 12; j++) {
      const t = j / 12, u = 1 - t;
      const f = (q: 0 | 1) => u * u * u * a[q] + 3 * u * u * t * b[q] + 3 * u * t * t * c[q] + t * t * t * d[q];
      out.push([f(0), f(1)]);
    }
  });
  return out;
})();

export function initProofStage(reduce: boolean): Cleanup {
  const stage = document.querySelector<HTMLElement>('[data-pstage]');
  const panel = stage?.querySelector<HTMLElement>('.proof-panel');
  const items = stage ? Array.from(stage.querySelectorAll<HTMLElement>('.pp-nums .item')) : [];
  const nums = panel?.querySelector<HTMLElement>('.pp-nums');
  if (!stage || !panel || !nums || items.length < 2) return () => {};
  if (reduce || !window.matchMedia('(min-width: 861px) and (min-height: 560px)').matches) return () => {};

  const rail = document.createElement('div');
  rail.className = 'ps-rail';
  rail.setAttribute('aria-hidden', 'true');
  const total = items.length;
  rail.innerHTML = `<span class="ps-n"><b>01</b> / ${String(total).padStart(2, '0')}</span><span class="ps-bar"><i></i>${items.map(() => '<u></u>').join('')}</span>`;
  nums.appendChild(rail);
  const nEl = rail.querySelector<HTMLElement>('.ps-n b')!;
  stage.classList.add('live');
  stage.style.setProperty('--ps-n', String(total));

  const imgs = Array.from(panel.querySelectorAll<HTMLImageElement>('.pp-img img[data-i]'));
  const arts = Array.from(panel.querySelectorAll<HTMLImageElement>('.pp-art'));
  const caps = Array.from(panel.querySelectorAll<HTMLElement>('.pp-cap span'));
  let warmed = false;
  const warmImages = () => {
    if (warmed) return;
    warmed = true;
    [...imgs, ...arts].forEach((img) => {
      img.loading = 'eager';
      img.decode?.().catch(() => {});
    });
  };
  const preload = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { warmImages(); preload.disconnect(); }
  }, { rootMargin: '900px 0px' });
  preload.observe(stage);

  /* The stage holds while the reader scrolls through the four figures. The scroll only chooses which figure is shown;
     each change then plays as one short, timed transition (the photograph dissolves into the next and settles, the
     words leave and the next arrive line by line), so the card is never caught half-way between two figures. */
  let shown = -1, settle = 0;
  const show = (c: number) => {
    const prev = shown;
    shown = c;
    /* the direction of travel: forward, the next photograph wipes up from below; back, it wipes down from above */
    stage.classList.toggle('back', prev > c);
    nEl.textContent = String(c + 1).padStart(2, '0');
    items.forEach((it, i) => {
      /* a carousel: what has been read sits to the left, what is still to come to the right */
      it.style.setProperty('--off', String(Math.sign(i - c)));
      it.classList.toggle('on', i === c);
      it.setAttribute('aria-hidden', i === c ? 'false' : 'true');
    });
    caps.forEach((el) => el.classList.toggle('on', Number(el.dataset.i) === c));
    /* the photograph that was showing stays underneath, whole, while the next fades in over it */
    imgs.forEach((img) => {
      const i = Number(img.dataset.i);
      img.style.setProperty('--off', String(i - c));
      img.classList.toggle('on', i === c);
      img.classList.toggle('was', i === prev && prev !== c);
    });
    clearTimeout(settle);
    settle = window.setTimeout(() => imgs.forEach((img) => img.classList.remove('was')), 1100);
    rail.style.setProperty('--rc', String(c / Math.max(1, total - 1)));
    rail.querySelectorAll('u').forEach((u, i) => u.classList.toggle('on', i <= c));
  };
  const paint = () => {
    const r = stage.getBoundingClientRect();
    const span = Math.max(1, r.height - panel.offsetHeight);
    const p = clamp(-(r.top - parseFloat(getComputedStyle(panel).top || '0')) / span, 0, 1);
    const c = clamp(Math.floor(p * total), 0, total - 1);
    write(() => {
      document.body.classList.toggle('stage-proof', p > 0 && p < 1);
      rail.style.setProperty('--rp', p.toFixed(4));
      if (c !== shown) show(c);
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
    clearTimeout(settle);
    preload.disconnect();
    rail.remove();
    stage.classList.remove('live');
    document.body.classList.remove('stage-proof');
    stage.style.removeProperty('--ps-n');
    imgs.forEach((img) => { img.classList.remove('on', 'was'); img.style.removeProperty('--off'); });
    caps.forEach((el) => el.classList.remove('on'));
    items.forEach((it) => { it.classList.remove('on'); it.removeAttribute('aria-hidden'); it.style.removeProperty('--off'); });
  };
}

/**
 * "What is next": tabs choose the project; on wide screens the section pins and scrolling drives a marker
 * along the project's road, milestone by milestone, opening each stop's card as it arrives.
 */
export function initRoadmap(reduce: boolean): Cleanup {
  const root = document.querySelector<HTMLElement>('[data-roadmap]');
  if (!root) return () => {};
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panes = Array.from(root.querySelectorAll<HTMLElement>('.rm-project'));
  const features = Array.from(root.querySelectorAll<HTMLElement>('.rm-feature'));
  const scroll = root.querySelector<HTMLElement>('.rm-scroll');
  const pin = root.querySelector<HTMLElement>('.rm-pin');
  if (!tabs.length || !scroll || !pin) return () => {};
  const isLive = !reduce && window.matchMedia('(min-width: 861px) and (min-height: 560px)').matches;

  type Geo = { path: SVGPathElement; len: number; cum: number[]; marker: SVGGElement | null; stops: HTMLElement[]; card: HTMLElement | null; shown: number };
  const geo = new Map<HTMLElement, Geo>();
  const prep = (pane: HTMLElement) => {
    const hit = geo.get(pane);
    if (hit) return hit;
    const path = pane.querySelector<SVGPathElement>('.rm-route');
    const stops = Array.from(pane.querySelectorAll<HTMLElement>('.rm-stops > li'));
    if (!path) return null;
    const len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    /* length along the road at which each stop sits, found by scanning for the nearest point */
    const vb = path.ownerSVGElement!.viewBox.baseVal;
    const cum = stops.map((li) => {
      const x = (parseFloat(li.style.getPropertyValue('--x')) / 100) * vb.width;
      const y = (parseFloat(li.style.getPropertyValue('--y')) / 100) * vb.height;
      let best = 0, bd = Infinity;
      for (let s = 0; s <= 300; s++) {
        const pt = path.getPointAtLength((len * s) / 300);
        const d = (pt.x - x) ** 2 + (pt.y - y) ** 2;
        if (d < bd) { bd = d; best = (len * s) / 300; }
      }
      return best;
    });
    for (let i = 1; i < cum.length; i++) cum[i] = Math.max(cum[i], cum[i - 1]);
    const g: Geo = { path, len, cum, marker: pane.querySelector<SVGGElement>('.rm-marker'), stops, card: pane.querySelector<HTMLElement>('.rm-now'), shown: -1 };
    geo.set(pane, g);
    return g;
  };

  let current = panes.find((p) => p.classList.contains('on')) ?? panes[0];
  let lastPP = -1;
  /* autoplay position (0..1) while the journey plays by itself; -1 while the scroll drives it */
  let auto = -1;
  let score: Score | null = null;
  const view = root.querySelector<HTMLElement>('[data-scene]');
  const scene = !reduce && view ? initScene(view) : null;
  const panView = root.classList.contains('rm-v2') ? root.querySelector<HTMLElement>('.rm-view') : null;
  const pan = isLive && panView ? initPan(panView) : null;
  /* two dampers in a row: the scene eases into a move and settles out of it, rather than starting with a jolt */
  const ease2a = damper(4.2), ease2b = damper(5.2);
  const ease2 = (target: number, now: number) => { const a = ease2a(target, now); const b = ease2b(a.value, now); return { value: b.value, moving: a.moving || b.moving }; };
  const setPP = (p: number) => {
    scene?.set(p);
    pan?.set(p);
    score?.set(p);
    const q = Math.round(p * 1000) / 1000;
    if (q === lastPP) return;
    lastPP = q;
    root.style.setProperty('--pp', q.toFixed(3));
    root.dataset.era = q < 0.34 ? '0' : q < 0.67 ? '1' : '2';
  };
  /* phones and other un-pinned layouts: the scene window above the list follows how far down the list you are */
  const lite = (now: number) => {
    const list = current.querySelector<HTMLElement>('.rm-stops');
    if (!list) return;
    const vh = window.innerHeight;
    const r = list.getBoundingClientRect();
    const s = ease2(auto >= 0 ? auto : clamp((vh * 0.6 - r.top) / Math.max(1, r.height), 0, 1), now);
    if (s.moving) onFrame(paint);
    write(() => setPP(s.value));
    const stops = Array.from(list.querySelectorAll<HTMLElement>(':scope > li'));
    let last = -1;
    if (auto >= 0) last = Math.round(s.value * (stops.length - 1));
    else stops.forEach((li, i) => { if (li.getBoundingClientRect().top < vh * 0.62) last = i; });
    write(() => stops.forEach((li, i) => li.classList.toggle('cur', i === last)));
  };
  const paint = (now: number) => {
    if (!isLive) { if (!reduce) lite(now); return; }
    const g = prep(current);
    if (!g) return;
    const r = scroll.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(pin).top || '0');
    const s = ease2(auto >= 0 ? auto : clamp(-(r.top - top) / Math.max(1, r.height - pin.offsetHeight), 0, 1), now);
    if (s.moving) onFrame(paint);
    const p = s.value;
    document.body.classList.toggle('stage-next', root.getBoundingClientRect().top < window.innerHeight * 1.2 && root.getBoundingClientRect().bottom > window.innerHeight * 0.6);
    const n = g.stops.length;
    const t = p * (n - 1);
    const i0 = Math.min(n - 1, Math.floor(t));
    const len = g.cum[i0] + (g.cum[Math.min(n - 1, i0 + 1)] - g.cum[i0]) * (t - i0);
    g.path.style.strokeDashoffset = String(g.len - len);
    const pt = g.path.getPointAtLength(len);
    g.marker?.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    const k = Math.round(t);
    g.stops.forEach((li, i) => { li.classList.toggle('seen', i <= t + 0.04); li.classList.toggle('cur', i === k); li.style.setProperty('--f', Math.max(0, 1 - Math.abs(i - t)).toFixed(3)); });
    if (g.card && g.shown !== k) {
      g.shown = k;
      const li = g.stops[k];
      const set = (sel: string, v: string) => { const el = g.card!.querySelector<HTMLElement>(sel); if (el) el.textContent = v; };
      set('.rn-when', li.dataset.when ?? ''); set('.rn-title', li.dataset.title ?? ''); set('.rn-note', li.dataset.note ?? '');
      set('.rn-count b', String(k + 1).padStart(2, '0'));
      const ico = g.card.querySelector<HTMLElement>('.rn-ico');
      const src = li.querySelector('.rm-node svg');
      if (ico && src) { ico.innerHTML = src.outerHTML; const sv = ico.querySelector('svg'); sv?.setAttribute('width', '40'); sv?.setAttribute('height', '40'); }
      g.card.querySelectorAll('.rn-bar i').forEach((b, i) => b.classList.toggle('d', i <= k));
      g.card.classList.remove('swap'); void g.card.offsetWidth; g.card.classList.add('swap');
    }
    setPP(p);
  };
  const ask = () => onFrame(paint);

  /* one indicator slides under the tab bar to the chosen project */
  const tablist = root.querySelector<HTMLElement>('.rm-tabs');
  const slide = () => {
    const t = tabs.find((x) => x.getAttribute('aria-selected') === 'true');
    if (!t || !tablist) return;
    tablist.style.setProperty('--tx', `${t.offsetLeft}px`);
    tablist.style.setProperty('--tw', `${t.offsetWidth}px`);
    /* the chosen tab's capsule hugs its mark and name */
    const kids = Array.from(t.children) as HTMLElement[];
    if (kids.length) {
      const lr = tablist.getBoundingClientRect();
      const a = kids[0].getBoundingClientRect(), b = kids[kids.length - 1].getBoundingClientRect();
      tablist.style.setProperty('--px', `${a.left - lr.left + tablist.scrollLeft}px`);
      tablist.style.setProperty('--pw', `${b.right - a.left}px`);
    }
    tablist.classList.add('slid');
  };
  const slideRO = tablist ? new ResizeObserver(slide) : null;
  if (tablist) slideRO?.observe(tablist);
  const dots = Array.from(root.querySelectorAll<HTMLElement>('.rm-dots i'));
  const select = (id: string) => {
    tabs.forEach((t) => { const on = t.dataset.rm === id; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    slide();
    panes.forEach((p) => { const on = p.id === `rm-${id}`; p.classList.toggle('on', on); if (on) current = p; });
    features.forEach((f) => { f.hidden = f.dataset.for !== id; });
    dots.forEach((d) => d.classList.toggle('on', d.dataset.rm === id));
    root.style.setProperty('--rm-n', String(current.dataset.n ?? 7));
    ask();
  };
  const handlers = tabs.map((t) => { const h = () => select(t.dataset.rm ?? ''); t.addEventListener('click', h); return h; });
  /* the arrows either side of the bar step through the projects in turn, and bring the chosen tab into view */
  const arrows = Array.from(root.querySelectorAll<HTMLButtonElement>('.rm-arr'));
  const step = (e: Event) => go(Number((e.currentTarget as HTMLElement).dataset.step ?? 1));
  const go = (d: number) => {
    const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    const next = tabs[(i + d + tabs.length) % tabs.length];
    select(next.dataset.rm ?? '');
    next.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
  };
  arrows.forEach((a) => a.addEventListener('click', step));
  /* a sideways swipe anywhere in the section moves to the next or previous project; the tab strip keeps its own scroll */
  let sx = 0, sy = 0, sOn = false;
  const tStart = (e: TouchEvent) => {
    sOn = !(e.target as Element).closest('.rm-tabs');
    if (!sOn) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  };
  const tEnd = (e: TouchEvent) => {
    if (!sOn) return;
    sOn = false;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    root.classList.add('swiped');
    go(dx < 0 ? 1 : -1);
  };
  root.addEventListener('touchstart', tStart, { passive: true });
  root.addEventListener('touchend', tEnd, { passive: true });
  const keys = (e: Event) => {
    const ev = e as KeyboardEvent;
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0 || !['ArrowRight', 'ArrowLeft'].includes(ev.key)) return;
    const next = tabs[(i + (ev.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus(); select(next.dataset.rm ?? '');
    ev.preventDefault();
  };
  const tabBar = root.querySelector('.rm-tabs');
  tabBar?.addEventListener('keydown', keys);
  const want = new URLSearchParams(window.location.search).get('p');
  if (want && tabs.some((t) => t.dataset.rm === want)) select(want); else select(current.id.replace('rm-', ''));

  if (isLive) root.classList.add('live');
  if (isLive || !reduce) {
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    ask();
  }

  /* Play: the journey runs by itself at a calm, even pace, about six seconds a milestone, holds at the oasis, then
     hands back to the scroll. Pressing again pauses it; any scroll, wheel, swipe or scrolling key takes back control. */
  const playBox = reduce ? null : root.querySelector<HTMLElement>('[data-play]');
  const pBtn = playBox?.querySelector<HTMLButtonElement>('.rp-btn') ?? null;
  const pLab = playBox?.querySelector<HTMLElement>('.rp-label') ?? null;
  const sBtn = playBox?.querySelector<HTMLButtonElement>('.rp-sound') ?? null;
  const offPlay: (() => void)[] = [];
  if (playBox && pBtn) {
    playBox.hidden = false;
    const DUR = 44;
    let playing = false, autoRaf = 0, last = 0, holdUntil = 0, scrollAt = 0;
    const state = () => {
      const s = auto < 0 ? 'idle' : playing ? 'playing' : 'paused';
      pBtn.dataset.state = s;
      pBtn.setAttribute('aria-label', s === 'playing' ? 'Pause the journey' : 'Play the journey');
      if (pLab) pLab.textContent = s === 'idle' ? 'Play the journey' : s === 'playing' ? 'Playing · scroll to take over' : 'Paused · scroll to continue';
      root.classList.toggle('autoplay', auto >= 0);
      playBox.style.setProperty('--rp', String(Math.max(0, auto)));
    };
    const reset = () => {
      auto = -1; playing = false; last = 0;
      cancelAnimationFrame(autoRaf); autoRaf = 0;
      state(); ask();
    };
    const tick = (now: number) => {
      autoRaf = 0;
      if (auto < 0 || !playing) { last = 0; return; }
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      if (auto < 1) { auto = Math.min(1, auto + dt / DUR); if (auto >= 1) holdUntil = now + 3500; }
      else if (now > holdUntil) { reset(); return; }
      playBox.style.setProperty('--rp', auto.toFixed(4));
      ask();
      autoRaf = requestAnimationFrame(tick);
    };
    const press = () => {
      if (auto < 0) { auto = 0; playing = true; scrollAt = window.scrollY; }
      else playing = !playing;
      last = 0;
      state();
      if (playing && !autoRaf) autoRaf = requestAnimationFrame(tick);
    };
    pBtn.addEventListener('click', press);
    /* the reader takes back control */
    const takeOver = () => { if (auto >= 0) reset(); };
    const onScroll = () => { if (auto >= 0 && Math.abs(window.scrollY - scrollAt) > 24) reset(); };
    const onKey = (e: KeyboardEvent) => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key) && !(e.target as HTMLElement)?.closest?.('button, input, textarea, select')) takeOver(); };
    window.addEventListener('wheel', takeOver, { passive: true });
    window.addEventListener('touchmove', takeOver, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    state();
    offPlay.push(() => {
      cancelAnimationFrame(autoRaf);
      pBtn.removeEventListener('click', press);
      window.removeEventListener('wheel', takeOver);
      window.removeEventListener('touchmove', takeOver);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      root.classList.remove('autoplay');
      playBox.hidden = true;
      auto = -1;
    });
  }
  /* the score: generated in the browser, off until asked for, and only while the journey is on screen */
  if (playBox && sBtn) {
    const sLab = sBtn.querySelector('span');
    const mark = (on: boolean) => {
      sBtn.setAttribute('aria-pressed', String(on));
      sBtn.setAttribute('aria-label', on ? 'Turn the score off' : 'Turn the score on');
      if (sLab) sLab.textContent = on ? 'Score on' : 'Score off';
    };
    const toggle = async () => {
      if (score?.on) { score.stop(); mark(false); return; }
      score ??= new Score();
      score.set(Math.max(0, lastPP));
      /* one piece of music at a time: the film's soundtrack steps aside */
      document.querySelector<HTMLButtonElement>('.sound-toggle[aria-pressed="true"]')?.click();
      mark(await score.start());
    };
    sBtn.addEventListener('click', toggle);
    const filmSound = (e: Event) => { if ((e.target as HTMLElement)?.closest?.('.sound-toggle') && score?.on) { score.stop(); mark(false); } };
    document.addEventListener('click', filmSound);
    const away = new IntersectionObserver(([e]) => { if (!e.isIntersecting && score?.on) { score.stop(); mark(false); } });
    away.observe(root);
    offPlay.push(() => { sBtn.removeEventListener('click', toggle); document.removeEventListener('click', filmSound); away.disconnect(); score?.destroy(); score = null; });
  }
  return () => {
    offPlay.forEach((f) => f());
    window.removeEventListener('scroll', ask);
    window.removeEventListener('resize', ask);
    offFrame(paint);
    tabs.forEach((t, i) => t.removeEventListener('click', handlers[i]));
    arrows.forEach((a) => a.removeEventListener('click', step));
    tabBar?.removeEventListener('keydown', keys);
    root.removeEventListener('touchstart', tStart);
    root.removeEventListener('touchend', tEnd);
    root.classList.remove('live');
    scene?.destroy();
    pan?.destroy();
    slideRO?.disconnect();
    document.body.classList.remove('stage-next');
    root.style.removeProperty('--pp'); root.style.removeProperty('--rm-n'); delete root.dataset.era;
    geo.forEach((g) => { g.path.style.strokeDasharray = ''; g.path.style.strokeDashoffset = ''; g.stops.forEach((li) => li.classList.remove('seen', 'cur')); g.shown = -1; });
  };
}

/**
 * "The proof" as a carousel of cards: on wide screens the stage holds while the scroll moves the track one card at a
 * time (the next card always in view at the right), then lets go after the last; scrolling back steps it back.
 */
export function initProofCarousel(reduce: boolean): Cleanup {
  const offs = Array.from(document.querySelectorAll<HTMLElement>('[data-pcar]')).map((root) => initOneCarousel(root, reduce));
  return () => offs.forEach((off) => off());
}

function initOneCarousel(root: HTMLElement | null, reduce: boolean): Cleanup {
  const pin = root?.querySelector<HTMLElement>('.pc-pin');
  const track = root?.querySelector<HTMLElement>('.pc-track');
  const cards = root ? Array.from(root.querySelectorAll<HTMLElement>('.pc-card')) : [];
  const nEl = root?.querySelector<HTMLElement>('.pc-n b');
  const bar = root?.querySelector<HTMLElement>('.pc-bar');
  if (!root || !pin || !track || cards.length < 2) return () => {};
  const wide = window.matchMedia('(min-width: 861px) and (min-height: 560px)');
  const total = cards.length;
  let shown = -1;
  const show = (c: number) => {
    shown = c;
    track.style.setProperty('--a', String(c));
    cards.forEach((card, i) => {
      card.classList.toggle('on', i === c);
      card.classList.toggle('past', i < c);
      card.querySelector('.item')?.classList.toggle('on', i === c);
    });
    if (nEl) nEl.textContent = String(c + 1).padStart(2, '0');
  };
  /* the track is locked to the scroll, which is itself smooth */
  let target = 0, cur = 0, step = 0, fresh = true, cleared = false;
  /* the card pitch is measured once and on resize, never inside the frame */
  const measure = () => { step = cards[0].offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0); };
  const glide = () => {
    cur = target;
    track.style.transform = `translate3d(${(-cur * step).toFixed(2)}px, 0, 0)`;
    /* each card brightens as it nears the middle and its photograph drifts a little against the card */
    cards.forEach((el, i) => {
      const d = i - cur;
      /* the neighbours dim, and fade almost away when the row is at either end, so it lets go clean */
      const edge = Math.min(1, Math.min(cur, total - 1 - cur) + 0.15);
      el.style.setProperty('opacity', (1 - Math.min(1, Math.abs(d)) * (0.5 + 0.42 * (1 - edge))).toFixed(3), 'important');
      const img = el.querySelector<HTMLElement>('.pc-img img');
      if (img) img.style.transform = `translate3d(${(Math.max(-1, Math.min(1, d)) * -4).toFixed(2)}%, 0, 0) scale(1.1)`;
    });
    bar?.style.setProperty('--rp', (cur / (total - 1)).toFixed(4));
    const c = Math.round(cur);
    if (c !== shown) show(c);
  };
  const paint = () => {
    if (reduce || !wide.matches) {
      if (cleared) return;
      cleared = true;
      root.classList.remove('live'); track.style.transform = '';
      cards.forEach((c) => { c.style.removeProperty('opacity'); const img = c.querySelector<HTMLElement>('.pc-img img'); if (img) img.style.transform = ''; });
      cards.forEach((c) => { c.classList.add('on'); c.querySelector('.item')?.classList.add('on'); });
      return;
    }
    cleared = false;
    /* the pitch is taken from the live layout, the first time it applies and after any resize */
    if (!root.classList.contains('live')) { root.classList.add('live'); step = 0; fresh = true; }
    if (!step) measure();
    const r = root.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    /* the row starts moving while the section is still arriving, a third of a screen before it holds, and reaches the
       last card just before it lets go: no dead stop on the way in */
    const lead = window.innerHeight * 0.34;
    const span = Math.max(1, r.height - pin.offsetHeight + lead);
    const t = Math.min(1, Math.max(0, (top + lead - r.top) / span));
    const on = r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5;
    target = Math.min(1, t / 0.9) * (total - 1);
    /* moved in the same frame as the scroll itself, so the row never trails the page */
    const still = target === cur && !fresh;
    fresh = false;
    write(() => { document.documentElement.classList.toggle('pc-on', on); if (!still) glide(); });
  };
  const ask = () => onFrame(paint);
  window.addEventListener('scroll', ask, { passive: true });
  const onResize = () => { step = 0; fresh = true; ask(); };
  window.addEventListener('resize', onResize);
  ask();
  return () => {
    window.removeEventListener('scroll', ask);
    window.removeEventListener('resize', onResize);
    offFrame(paint);
    root.classList.remove('live');
    cards.forEach((el) => { el.style.removeProperty('opacity'); const img = el.querySelector<HTMLElement>('.pc-img img'); if (img) img.style.transform = ''; });
    document.documentElement.classList.remove('pc-on');
    track.style.transform = '';
  };
}

/**
 * Cards that stack as the page scrolls: each card holds near the top while the next one slides up over it, and the
 * card underneath eases back a little and dims. Wide screens only; the CSS decides when the stack is sticky.
 */
export function initStackCards(reduce: boolean): Cleanup {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('[data-stack]'));
  if (!roots.length) return () => {};
  const cards = roots.map((r) => Array.from(r.children).filter((c): c is HTMLElement => c instanceof HTMLElement));
  let bare = false;
  const clear = () => cards.flat().forEach((c) => { c.style.removeProperty('transform'); c.style.removeProperty('--cover'); });
  const paint = () => {
    const live = !reduce && window.matchMedia('(min-width: 861px) and (min-height: 620px)').matches;
    if (!live) { if (!bare) { bare = true; clear(); } return; }
    bare = false;
    const vh = window.innerHeight;
    cards.forEach((list) => list.forEach((c, i) => {
      const next = list[i + 1];
      if (!next) { if (c.style.getPropertyValue('--cover') !== '0') write(() => { c.style.removeProperty('transform'); c.style.setProperty('--cover', '0'); }); return; }
      const a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
      if (a.bottom < -vh || a.top > vh * 2) return;
      const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / Math.max(1, a.height)));
      const e = p * p * (3 - 2 * p);
      write(() => {
        c.style.transform = `scale(${(1 - 0.06 * e).toFixed(4)})`;
        c.style.setProperty('--cover', e.toFixed(3));
      });
    }));
  };
  const ask = () => onFrame(paint);
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  ask();
  return () => { window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); offFrame(paint); clear(); };
}

/**
 * A statement that fills in as it is read: the words start pale and darken one after another as the paragraph
 * travels up the screen. The text itself is untouched; each word is wrapped in a span at run time.
 */
export function initFillText(reduce: boolean): Cleanup {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-fill]'));
  if (!els.length || reduce) return () => {};
  const sets = els.map((el) => {
    if (el.classList.contains('fill-on')) return { el, words: Array.from(el.querySelectorAll<HTMLElement>('.fw')) };
    const words: HTMLElement[] = [];
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === Node.TEXT_NODE) {
          const parts = (n.textContent || '').split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            const s = document.createElement('span'); s.className = 'fw'; s.textContent = t; words.push(s); frag.appendChild(s);
          });
          n.parentNode?.replaceChild(frag, n);
        } else if (n.nodeType === Node.ELEMENT_NODE) walk(n);
      });
    };
    walk(el);
    el.classList.add('fill-on');
    return { el, words };
  });
  const filled = new Map<HTMLElement, number>();
  const paint = () => {
    const vh = window.innerHeight;
    sets.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      /* on a phone the paragraph is fully read by the time it sits in the upper half of the screen */
      const narrow = window.innerWidth <= 860;
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / Math.max(1, narrow ? vh * 0.34 + r.height * 0.2 : vh * 0.86 - vh * 0.38 + r.height * 0.4)));
      if (filled.get(el) === p) return;
      filled.set(el, p);
      const at = p * (words.length + 2);
      write(() => words.forEach((w, i) => { w.style.opacity = String(0.18 + 0.82 * Math.min(1, Math.max(0, at - i))); }));
    });
  };
  const ask = () => onFrame(paint);
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  ask();
  return () => { window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); offFrame(paint); };
}
