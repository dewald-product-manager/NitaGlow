/**
 * Scroll-led motion that glides. One frame loop eases every scene towards where the scroll says it should be, so a
 * mouse wheel's steps never show. Only what is near the screen is worked on, and nothing runs once it has settled.
 */
type Cleanup = () => void;
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** Eases a value towards its target by the time that has passed. */
export function damper(rate = 9) {
  let cur: number | null = null, last = 0;
  return (target: number, now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    if (cur === null) cur = target;
    cur += (target - cur) * (1 - Math.exp(-dt * rate));
    const moving = Math.abs(target - cur) > 0.0004;
    if (!moving) { cur = target; last = 0; }
    return { value: cur, moving };
  };
}

type Track = { el: HTMLElement; get: (r: DOMRect, vh: number) => number; apply: (v: number) => void; cur: number; near: boolean };

export function initMotion(reduce: boolean): Cleanup {
  if (reduce) return () => {};
  const off: Cleanup[] = [];
  const tracks: Track[] = [];
  let raf = 0, last = 0;
  const frame = (now: number) => {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const vh = window.innerHeight;
    let busy = false;
    tracks.forEach((t) => {
      if (!t.near) return;
      const want = t.get(t.el.getBoundingClientRect(), vh);
      /* locked to the scroll: the page already scrolls smoothly, so nothing trails behind it */
      if (t.cur !== want) { t.cur = want; t.apply(want); }
    });
    if (busy) raf = requestAnimationFrame(frame); else last = 0;
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => tracks.forEach((t) => { if (t.el === e.target) t.near = e.isIntersecting; }));
    ask();
  }, { rootMargin: '25% 0px 25% 0px' });
  const add = (el: HTMLElement, get: Track['get'], apply: Track['apply']) => { tracks.push({ el, get, apply, cur: NaN, near: false }); io.observe(el); };
  const all = <T extends HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
  const wide = () => window.matchMedia('(min-width: 861px)').matches;
  /* Calm: these scenes no longer follow the scroll; they arrive with the site's one fade and rise instead */
  const CALM = true;
  const calm = <T extends HTMLElement>(s: string) => (CALM ? [] as T[] : all<T>(s));
  /* 0 as the element's top reaches the bottom of the screen, 1 once it has risen to `end` of the screen's height */
  const enter = (end: number) => (r: DOMRect, vh: number) => clamp((vh - r.top) / (vh * (1 - end) + 1), 0, 1);
  /* -1 below the middle of the screen, 0 at the middle, 1 above it */
  const pass = (r: DOMRect, vh: number) => clamp((vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2), -1, 1);

  /* 03: the four cards are dealt from one deck */
  all('.who-cards').forEach((deck) => {
    if (!wide()) return;
    const cards = all('.who-card', deck);
    deck.classList.add('deal');
    const n = cards.length;
    /* the reader can gather the deck back up and deal it again: `shut` eases between the scroll's own progress and the
       closed stack */
    let sp = 0, shut = 0, goal = 0, anim = 0;
    const btn = deck.parentElement?.querySelector<HTMLButtonElement>('.wc-toggle');
    const render = (p: number) => {
      const w = deck.clientWidth;
      const perRow = cards.length > 1 && cards[1].offsetTop > cards[0].offsetTop + 10 ? 1 : cards.filter((c) => c.offsetTop === cards[0].offsetTop).length;
      cards.forEach((c, i) => {
        /* the deck rises face down and holds for a moment, then each card turns over, all face up by the middle of the screen */
        const k = smooth(0.3 + i * 0.06, 0.7 + i * 0.06, p);
        const mid = w / 2 - (c.offsetLeft - deck.offsetLeft + c.offsetWidth / 2);
        const x = (1 - k) * (c.offsetParent === deck ? w / 2 - (c.offsetLeft + c.offsetWidth / 2) : mid) * (perRow > 1 ? 1 : 0);
        const lift = Math.sin(Math.PI * k) * -26;
        c.style.setProperty('--dx', `${x.toFixed(1)}px`);
        c.style.setProperty('--dy', `${((1 - k) * 90 + lift).toFixed(1)}px`);
        c.style.setProperty('--dr', `${((1 - k) * (i - (n - 1) / 2) * 5).toFixed(2)}deg`);
        c.style.setProperty('--dk', k.toFixed(3));
        c.classList.toggle('face', k > .5);
        c.style.zIndex = String(n - i);
      });
    };
    const eff = () => sp + (Math.min(sp, 0.28) - sp) * shut;
    add(deck, enter(0.3), (p) => { sp = p; render(eff()); });
    const toggle = () => {
      goal = goal ? 0 : 1;
      deck.classList.toggle('shut', goal === 1);
      if (btn) { btn.setAttribute('aria-pressed', String(goal === 1)); const l = btn.querySelector('span'); if (l) l.textContent = goal ? 'Open deck' : 'Close deck'; }
      const from = shut, t0 = performance.now(), dur = 1700;
      cancelAnimationFrame(anim);
      const tick = (now: number) => {
        const t = clamp((now - t0) / dur, 0, 1), e = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
        shut = from + (goal - from) * e; render(eff());
        if (t < 1) anim = requestAnimationFrame(tick);
      };
      anim = requestAnimationFrame(tick);
    };
    btn?.addEventListener('click', toggle);
    off.push(() => { cancelAnimationFrame(anim); btn?.removeEventListener('click', toggle); deck.classList.remove('shut'); });
    off.push(() => { deck.classList.remove('deal'); cards.forEach((c) => { ['--dx', '--dy', '--dr', '--dk'].forEach((v) => c.style.removeProperty(v)); c.style.zIndex = ''; }); });
  });

  /* 05: cuttings fall onto the table, turn square and settle; each photograph slides inside its frame */
  all('.press').forEach((list) => {
    const items = all('li', list);
    const tilt = [-7, 5, -4, 8], drop = [120, 190, 150, 230];
    if (wide()) {
      list.classList.add('cuttings');
      add(list, enter(0.38), (p) => items.forEach((li, i) => {
        const k = smooth(0.12 + i * 0.08, 0.66 + i * 0.08, p);
        li.style.setProperty('--cy', `${((1 - k) * drop[i % 4]).toFixed(1)}px`);
        li.style.setProperty('--cr', `${((1 - k) * tilt[i % 4]).toFixed(2)}deg`);
        li.style.setProperty('--ck', k.toFixed(3));
      }));
    }
    add(list, pass, (v) => list.style.setProperty('--pv', v.toFixed(4)));
    off.push(() => { list.classList.remove('cuttings'); list.style.removeProperty('--pv'); items.forEach((li) => ['--cy', '--cr', '--ck'].forEach((v) => li.style.removeProperty(v))); });
  });

  /* the newspaper: it lifts off the table, opens, and its pages turn with the scroll */
  all('[data-news]').forEach((np) => {
    const faces = all('.np-page', np);
    if (!window.matchMedia('(min-width: 1000px) and (min-height: 600px)').matches) {
      faces.forEach((f) => add(f, enter(0.45), (p) => f.style.setProperty('--nk', smooth(0.05, 0.9, p).toFixed(3))));
      np.classList.add('fold');
      off.push(() => { np.classList.remove('fold'); faces.forEach((f) => f.style.removeProperty('--nk')); });
      return;
    }
    np.classList.add('live');
    const leaves = all('.np-leaf', np), n = leaves.length, S = 12;
    const curls = leaves.map((l) => {
      const f = l.querySelector('.np-face.f .np-page'), b = l.querySelector('.np-face.b .np-page');
      const c = document.createElement('div'); c.className = 'np-curl'; c.setAttribute('aria-hidden', 'true'); c.inert = true;
      let parent: HTMLElement = c; const strips: HTMLElement[] = [];
      for (let s = 0; s < S; s++) {
        const st = document.createElement('div'); st.className = 'np-strip';
        const ff = document.createElement('div'); ff.className = 'np-sf'; ff.style.left = `${-s * 100}%`; if (f) ff.appendChild(f.cloneNode(true));
        const bb = document.createElement('div'); bb.className = 'np-sb'; bb.style.left = `${-(S - 1 - s) * 100}%`; if (b) bb.appendChild(b.cloneNode(true));
        const wf = document.createElement('div'); wf.className = 'np-win'; wf.appendChild(ff); const wb = document.createElement('div'); wb.className = 'np-win b'; wb.appendChild(bb);
        const shade = document.createElement('i'); st.append(wf, wb, shade); parent.appendChild(st); parent = st; strips.push(st);
      }
      c.querySelectorAll('a,button,[tabindex]').forEach((x) => x.setAttribute('tabindex', '-1'));
      l.parentElement!.appendChild(c); return { c, strips };
    });
    const starts = n === 1 ? [0.34] : [0.24, 0.62], span = n === 1 ? 0.42 : 0.28;
    add(np, (r, vh) => clamp((vh * 0.42 - r.top) / Math.max(1, r.height - vh * 0.72), 0, 1), (p) => {
      const lift = smooth(0, starts[0] + 0.1, p);
      const ks = leaves.map((_, i) => smooth(starts[i], starts[i] + span, p));
      np.style.setProperty('--lift', lift.toFixed(4));
      np.style.setProperty('--open', ks[0].toFixed(4));
      leaves.forEach((l, i) => {
        const k = ks[i], bend = Math.sin(Math.PI * k);
        const z = ((1 - k) * (n - i) * 1.6 + k * (i + 1) * 1.6).toFixed(2);
        l.style.transform = `translateZ(${z}px) rotateY(${(-180 * k).toFixed(2)}deg)`;
        /* the page turns as one solid sheet; its bend is drawn as moving light and shadow, so there are no seams */
        const moving = false, cu = curls[i];
        l.style.visibility = moving ? 'hidden' : '';
        cu.c.style.display = moving ? '' : 'none';
        if (moving) {
          const c = bend * 118, base = -180 * k + c * 0.5;
          let acc = 0, prevSh = -1, prevHl = 0;
          cu.c.style.transform = `translateZ(${z}px)`;
          /* each strip is shaded as a gradient from the tone where the last one ended, so the bend reads as one surface */
          cu.strips.forEach((st, s) => {
            const a = s === 0 ? base : -c / (S - 1); acc += a;
            st.style.transform = `rotateY(${a.toFixed(2)}deg)`;
            const lit = Math.cos(((acc + 90) * Math.PI) / 180), sh = 0.42 * Math.abs(lit) + 0.08 * bend, hl = Math.max(0, -Math.sin((acc * Math.PI) / 180) - 0.8);
            st.style.setProperty('--sh0', (prevSh < 0 ? sh : prevSh).toFixed(3)); st.style.setProperty('--sh', sh.toFixed(3));
            st.style.setProperty('--hl0', prevHl.toFixed(3)); st.style.setProperty('--hl', hl.toFixed(3));
            prevSh = sh; prevHl = hl;
          });
        }
        l.style.setProperty('--bend', bend.toFixed(3));
        l.classList.toggle('turned', k > 0.5);
      });
      np.classList.toggle('started', p > 0.06);
      document.body.classList.toggle('stage-press', p > 0.02 && p < 0.99);
    });
    const focus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (!el.matches(':focus-visible')) return;
      const leaf = leaves.findIndex((l) => l.contains(el));
      const want = leaf < 0 ? 1 : el.closest('.np-face.b') ? starts[leaf] + span : Math.max(0, starts[leaf] - 0.02);
      const r = np.getBoundingClientRect();
      window.scrollTo({ top: r.top + window.scrollY - window.innerHeight * 0.42 + want * (r.height - window.innerHeight * 0.72), behavior: 'smooth' });
    };
    np.addEventListener('focusin', focus);
    off.push(() => { np.removeEventListener('focusin', focus); np.classList.remove('live', 'started'); document.body.classList.remove('stage-press'); curls.forEach((cu) => cu.c.remove()); leaves.forEach((l) => { l.style.transform = ''; l.style.visibility = ''; l.classList.remove('turned'); }); });
  });

  /* the journal: each plate swings up from the table and its diagram switches on */
  all('[data-journal]').forEach((j) => {
    all('.jr-row', j).forEach((s) => add(s, enter(0.34), (p) => { s.style.setProperty('--jk', smooth(0.05, 0.95, p).toFixed(3)); s.classList.toggle('on', p > 0.6); }));
    j.classList.add('live');
    off.push(() => j.classList.remove('live'));
  });

  /* the opportunity: one plate of a hundred, changing as each gap is read */
  all('[data-gaps]').forEach((g) => {
    const steps = all('.gx-step', g);
    g.classList.add('live');
    add(g, (r, vh) => clamp((vh * 0.6 - r.top) / Math.max(1, r.height - vh * 0.4), 0, 1), (p) => {
      g.style.setProperty('--gp', p.toFixed(4));
      const mid = window.innerHeight * (wide() ? 0.52 : 0.72);
      let best = 0, dist = Infinity;
      steps.forEach((s, i) => { const b = s.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - mid); if (d < dist) { dist = d; best = i; } });
      g.dataset.g = String(best);
      steps.forEach((s, i) => s.classList.toggle('on', i === best));
    });
    off.push(() => { g.classList.remove('live'); delete g.dataset.g; });
  });
  /* the portfolio timeline: time runs left to right with the scroll, from 2022 to the end of the plans; each bar extends
     as far as the line and each milestone lights as the line reaches it */
  all('[data-tl]').forEach((t) => {
    /* the timeline draws once, in time rather than with the scroll, when it is well into view: 2.4s from the first year
       to the last, each milestone lighting as the line reaches it; it never stops half drawn */
    /* each bar and milestone is given its moment once (--td, from its place on the axis); one class then sets every
       transition going. Transform, opacity and clip only: nothing is laid out again while it plays */
    const marks = all<HTMLElement>('.tl-mark, .tl-span', t);
    marks.forEach((m) => m.style.setProperty('--td', `${Math.round(250 + (parseFloat(m.dataset.at ?? '0') / 100) * 1700)}ms`));
    t.classList.add('tl-anim');
    /* on a phone the chart is wider than its frame: open it on the present, with some of the past behind it */
    const frame = t.querySelector<HTMLElement>('.tl-scroll'), today = t.querySelector<HTMLElement>('.tl-today');
    if (frame && today && window.matchMedia('(max-width: 860px)').matches) {
      const names = t.querySelector<HTMLElement>('.tl-name')?.offsetWidth ?? 0;
      frame.scrollLeft += today.getBoundingClientRect().left - frame.getBoundingClientRect().left - (names + (frame.clientWidth - names) * 0.55);
    }
    let done = false;
    const io = new IntersectionObserver((es) => { if (!done && es.some((e) => e.isIntersecting)) { done = true; io.disconnect(); t.classList.add('go'); } }, { rootMargin: '0px 0px -20% 0px', threshold: 0.2 });
    io.observe(t);
    off.push(() => { io.disconnect(); t.classList.remove('tl-anim', 'go'); marks.forEach((m) => m.style.removeProperty('--td')); });
  });
  /* steps in a row: a line runs along the top rule with the scroll and each step lights as the line reaches it */
  all('[data-steps]').forEach((l) => {
    const steps = all(':scope > li', l), n = Math.max(1, steps.length);
    l.classList.add('live');
    add(l, (r, vh) => clamp((vh * 0.84 - r.top) / (vh * 0.46), 0, 1), (p) => {
      l.style.setProperty('--sp', p.toFixed(4));
      steps.forEach((st, i) => st.classList.toggle('on', p >= i / n + 0.02));
    });
    off.push(() => { l.classList.remove('live'); l.style.removeProperty('--sp'); steps.forEach((st) => st.classList.remove('on')); });
  });
  all('[data-scrub]').forEach((s) => {
    const pts = all('.s-pt', s);
    s.classList.add('live');
    add(s, (r, vh) => clamp((vh * 0.82 - r.top) / (vh * 0.55), 0, 1), (p) => {
      s.style.setProperty('--sx', p.toFixed(4));
      pts.forEach((q) => q.classList.toggle('on', parseFloat(q.style.left) / 100 <= p + 0.005));
    });
    off.push(() => s.classList.remove('live'));
  });

  /* the partners: two halves of one table slide together, and the one pointed at opens wider */
  calm('[data-duo]').forEach((d) => {
    d.classList.add('live');
    add(d, enter(0.5), (p) => d.style.setProperty('--dv', smooth(0.1, 0.9, p).toFixed(3)));
    off.push(() => { d.classList.remove('live'); d.style.removeProperty('--dv'); });
  });

  /* the portraits: each drifts at its own depth, and the light moves from one to the next as the row is read */
  all('.team.living').forEach((team) => {
    const people = all('.member', team);
    if (!CALM) team.classList.add('moving');
    add(team, pass, (v) => {
      team.style.setProperty('--tv', v.toFixed(4));
      const row = wide();
      if (row) {
        const seat = Math.floor(clamp((v + 0.42) / 0.84, 0, 0.999) * people.length);
        void seat;
      } else {
        const mid = window.innerHeight * 0.48;
        let best = -1, dist = window.innerHeight * 0.34;
        people.forEach((m, i) => { const b = m.querySelector('.portrait')!.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - mid) + Math.abs(b.left + b.width / 2 - window.innerWidth / 2) * 0.2; if (d < dist) { dist = d; best = i; } });
        people.forEach((m, i) => m.classList.toggle('lit', i === best));
      }
    });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const m = (e.target as HTMLElement).closest<HTMLElement>('.member');
      if (!m) return;
      const b = m.querySelector('.portrait')!.getBoundingClientRect();
      m.style.setProperty('--mx', clamp((e.clientX - b.left) / b.width * 2 - 1, -1, 1).toFixed(3));
      m.style.setProperty('--my', clamp((e.clientY - b.top) / b.height * 2 - 1, -1, 1).toFixed(3));
    };
    const out = (e: PointerEvent) => { const m = (e.target as HTMLElement).closest<HTMLElement>('.member'); if (m && !m.contains(e.relatedTarget as Node | null)) { m.style.setProperty('--mx', '0'); m.style.setProperty('--my', '0'); } };
    const tap = (e: Event) => { const m = (e.target as HTMLElement).closest<HTMLElement>('.member'); if (!m || team.closest('.team-wrap')) return; const was = m.hasAttribute('data-open'); people.forEach((x) => x.removeAttribute('data-open')); if (!was) m.setAttribute('data-open', ''); };
    team.addEventListener('click', tap);
    off.push(() => team.removeEventListener('click', tap));
    team.addEventListener('pointermove', move);
    team.addEventListener('pointerout', out);
    off.push(() => { team.removeEventListener('pointermove', move); team.removeEventListener('pointerout', out); team.classList.remove('moving'); people.forEach((m) => m.classList.remove('lit')); });
  });

  /* the further reading: index cards rise out of the drawer, a little after one another across each row */
  calm('.refs-cards').forEach((list) => {
    const items = all(':scope > li', list);
    list.classList.add('drawer');
    items.forEach((li, i) => add(li, enter(0.7), (p) => li.style.setProperty('--rk', smooth(0.05 + (i % 3) * 0.12, 0.75 + (i % 3) * 0.12, p).toFixed(4))));
    off.push(() => { list.classList.remove('drawer'); items.forEach((li) => li.style.removeProperty('--rk')); });
  });

  /* the next-step band: the water behind drifts with the scroll, the copy and the glass rise into place */
  calm('.cta-full').forEach((b) => {
    b.classList.add('live');
    add(b, enter(0.35), (p) => b.style.setProperty('--cv', smooth(0, 1, p).toFixed(4)));
    off.push(() => { b.classList.remove('live'); b.style.removeProperty('--cv'); });
  });

  /* Partner with us: the portfolio cards tilt up out of the page one after another; the picker panel slides in */
  calm('.pf-grid').forEach((g) => {
    const cards = all('.pf-card', g);
    g.classList.add('live');
    cards.forEach((c, i) => add(c, enter(0.65), (p) => c.style.setProperty('--pv', smooth(0.05 + i * 0.12, 0.7 + i * 0.12, p).toFixed(4))));
    off.push(() => { g.classList.remove('live'); cards.forEach((c) => c.style.removeProperty('--pv')); });
  });
  calm('.pk').forEach((k) => {
    k.classList.add('live');
    add(k, enter(0.6), (p) => k.style.setProperty('--kv', smooth(0.05, 0.85, p).toFixed(4)));
    off.push(() => { k.classList.remove('live'); k.style.removeProperty('--kv'); });
  });
  calm('.hero-stats').forEach((h) => {
    add(h, (r, vh) => clamp(1 - r.top / vh, 0, 1), (p) => h.style.setProperty('--hs', p.toFixed(4)));
  });

  /* section arrivals, on every page: each section after the hero arrives once as it enters, in CSS (.sx-in): dark sections and
     bands open from an inset rounded panel to full width; light sections draw a rule along their top and their label,
     heading and text rise in turn. Triggered once, never tied to the scroll. */
  {
    const secs = all('main > section, main > div > section, main section.people, main section.ppl').filter((s) => !s.matches('.page-hero, .hero, [class*="hero"], :first-child') && !s.closest('.page-hero, .hero'));
    const sio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('sx-in'); sio.unobserve(e.target); } }), { rootMargin: '0px 0px -14% 0px', threshold: 0 });
    secs.forEach((s) => { s.classList.add('sx'); sio.observe(s); });
    off.push(() => { sio.disconnect(); secs.forEach((s) => s.classList.remove('sx', 'sx-in')); });
  }

  /* The opportunity, 01: the proof panel arrives once, in CSS, when it is well into view (.opr.go), not tied to the scroll */
  all('.opr').forEach((o) => {
    o.classList.add('opr-anim');
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { o.classList.add('go'); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(o);
    off.push(() => { io.disconnect(); o.classList.remove('opr-anim', 'go'); });
  });

  /* photographs that open from a seam as they are reached, the second a beat behind the first */
  calm('[data-imgs]').forEach((g) => {
    const figs = all('.ri', g);
    g.classList.add('live');
    figs.forEach((f, i) => add(f, enter(0.5), (p) => f.style.setProperty('--ri', smooth(0.02 + i * 0.1, 0.8 + i * 0.1, p).toFixed(4))));
    off.push(() => { g.classList.remove('live'); figs.forEach((f) => f.style.removeProperty('--ri')); });
  });

  /* the shelf: each bay's lights come on as it is reached */
  all('.coldshelf').forEach((shelf) => {
    const bays = all('.sh-bay', shelf);
    shelf.classList.add('wired');
    /* on a narrow screen, open on the first bay rather than the bare wall beside the cabinet */
    const sc = shelf.querySelector<HTMLElement>('.sh-scroll');
    if (sc && sc.scrollWidth > sc.clientWidth + 8 && sc.scrollLeft === 0) sc.scrollLeft = Math.min(sc.scrollWidth - sc.clientWidth, sc.scrollWidth * 0.17);
    add(shelf, enter(0.3), (p) => {
      shelf.style.setProperty('--sv', p.toFixed(3));
      bays.forEach((b, i) => b.classList.toggle('lit', p > 0.34 + i * 0.13));
    });
    off.push(() => { shelf.classList.remove('wired'); bays.forEach((b) => b.classList.remove('lit')); });
  });

  /* the footer mark is still: a quiet engraved finish, no water */

  /* steppers: a channel of water runs from step to step, and a leaf opens at each one it reaches */
  all('.stepper').forEach((st) => {
    const items = all(':scope > li', st);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'sp-flow');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<path class="sp-bed"/><path class="sp-water"/><path class="sp-glint"/><g class="sp-stops"></g><g class="sp-drop"><circle class="sp-glow" r="17"/><path d="M0-13C5-6 8.500-1.500 8.500 3.200A8.500 8.500 0 0 1-8.500 3.200C-8.500-1.500-5-6 0-13Z"/><path class="sp-shine" d="M-3.600 3.800A4.200 4.200 0 0 0-.4 7.400"/></g>';
    st.prepend(svg);
    const bed = svg.querySelector<SVGPathElement>('.sp-bed')!, water = svg.querySelector<SVGPathElement>('.sp-water')!, stops = svg.querySelector<SVGGElement>('.sp-stops')!, drop = svg.querySelector<SVGGElement>('.sp-drop')!;
    let len = 1, at: number[] = [];
    const leaf = 'M0 0C2-9 9-15 20-15C19-5 12 1 0 0Z';
    const layout = () => {
      const w = st.clientWidth, h = st.clientHeight;
      const vertical = window.innerWidth <= 1040;
      st.classList.toggle('vertical', vertical);
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const pts = items.map((li, i) => (vertical
        ? { x: 22 + (i % 2 ? 9 : -5), y: li.offsetTop + 40 }
        : { x: li.offsetLeft + li.offsetWidth / 2, y: i % 2 ? 78 : 34 }));
      const first = vertical ? { x: 20, y: 0 } : { x: 0, y: 56 };
      const end = vertical ? { x: 22, y: h } : { x: w, y: items.length % 2 ? 60 : 50 };
      const line = [first, ...pts, end];
      let d = `M${first.x} ${first.y}`;
      for (let i = 0; i < line.length - 1; i++) {
        const a = line[i], b = line[i + 1];
        d += vertical ? `C${a.x} ${(a.y + b.y) / 2} ${b.x} ${(a.y + b.y) / 2} ${b.x} ${b.y}` : `C${(a.x + b.x) / 2} ${a.y} ${(a.x + b.x) / 2} ${b.y} ${b.x} ${b.y}`;
      }
      bed.setAttribute('d', d); water.setAttribute('d', d); svg.querySelector('.sp-glint')!.setAttribute('d', d);
      len = water.getTotalLength();
      water.style.strokeDasharray = `${len}`;
      at = pts.map((q) => { let best = 0, bd = Infinity; for (let s = 0; s <= 240; s++) { const o = water.getPointAtLength((len * s) / 240); const dd = (o.x - q.x) ** 2 + (o.y - q.y) ** 2; if (dd < bd) { bd = dd; best = s / 240; } } return best; });
      const arts = items.map((li) => li.querySelector('.sp-art svg')?.innerHTML ?? '');
      stops.innerHTML = pts.map((q, i) => `<g class="sp-stop${arts[i] ? ' art' : ''}" transform="translate(${q.x} ${q.y})"><circle r="${arts[i] ? 22 : 13}"/>${arts[i] ? `<svg class="mi" x="-15" y="-15" width="30" height="30" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${arts[i]}</svg>` : `<text dy=".36em">${i + 1}</text>`}<g class="sp-leaf" transform="translate(9 -9)"><path d="${leaf}"/></g><g class="sp-leaf b" transform="translate(-9 -9) scale(-.8 .8)"><path d="${leaf}"/></g></g>`).join('');
    };
    layout();
    const ro = new ResizeObserver(() => { layout(); ask(); });
    ro.observe(st);
    add(st, (r, vh) => (st.classList.contains('vertical') ? clamp((vh * 0.6 - r.top) / Math.max(1, r.height), 0, 1) : clamp((vh * 0.86 - r.top) / (vh * 0.56), 0, 1)), (p) => {
      water.style.strokeDashoffset = `${len * (1 - p)}`;
      (svg.querySelector('.sp-glint') as SVGPathElement).style.strokeDasharray = `14 22 ${len * p} ${len * 2}`;
      const o = water.getPointAtLength(len * p), b = water.getPointAtLength(Math.min(len, len * p + 2)), a = water.getPointAtLength(Math.max(0, len * p - 2));
      const turn = st.classList.contains('vertical') ? (b.x - a.x) * -6 : (b.y - a.y) * 9;
      drop.setAttribute('transform', `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${clamp(turn, -32, 32).toFixed(1)})`);
      drop.style.opacity = p > 0.004 && p < 0.996 ? '1' : '0';
      let cur = -1;
      at.forEach((s, i) => { if (p >= s - 0.012) cur = i; });
      items.forEach((li, i) => {
        li.classList.toggle('on', i <= cur); li.classList.toggle('cur', i === cur);
        stops.children[i]?.classList.toggle('on', i <= cur);
        li.style.setProperty('--k', smooth(at[i] - 0.16, at[i] + 0.02, p).toFixed(3));
      });
    });
    st.classList.add('flow');
    off.push(() => { ro.disconnect(); svg.remove(); st.classList.remove('flow', 'vertical'); items.forEach((li) => { li.classList.remove('on', 'cur'); li.style.removeProperty('--k'); }); });
  });

  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  ask();
  return () => {
    window.removeEventListener('scroll', ask);
    window.removeEventListener('resize', ask);
    cancelAnimationFrame(raf);
    io.disconnect();
    off.forEach((f) => f());
  };
}
