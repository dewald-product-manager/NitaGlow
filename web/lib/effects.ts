/**
 * Scroll, reveal and hover behaviour for the whole site.
 * Plain DOM code with no dependencies; returns a cleanup function so it can re-run on navigation.
 */
import { offFrame, onFrame, write } from './frame';
import { glideTo } from './glide';
import { basePath } from './site';
import { initEnquiryForm } from './enquiry';
import { mailHref, type Inbox } from './mail';
import { Soundtrack, BAR } from './sound';
import { initNextUp } from './nextup';
import { initSheets, initTilt, initReel, initFooterLight } from './polish';
import { initHeadings, initSectionIndex, initAmbient } from './lux';
import { initJourney, initProofCarousel, initProofStage, initRoadmap, initStackCards, initFillText } from './journey';
import { initMotion } from './motion';
import { initDecks } from './deck';
import { initMobile } from './mobile';
import { initGlobe } from './globe';
import { initMascot } from './mascot';
/** the hero film is cut on a 97.5 bpm bar grid; the song runs at 98 bpm, so the film plays about 0.5% faster while the music is on */
const FILM_BAR = (4 * 60) / 97.5;

type Cleanup = () => void;

const ITEMS = '.card, .step, .numbered li, .unlock li, .route, .thesis > div, .press-card, .market, .ally';
/* calm motion: no parallax, no scroll-tied word lighting or sliding rows; content reveals once, as it enters */
const CALM = true;
const REVEAL = '.reveal, .reveal-img, .bars, .dots, .distance, .stepper, .viz';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const all = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));
const pad = (n: number) => String(n).padStart(2, '0');

function currentPath(): string {
  let p = window.location.pathname;
  if (basePath && p.startsWith(basePath)) p = p.slice(basePath.length);
  p = p.replace(/\.html$/, '').replace(/\/index$/, '/');
  if (p.length > 1) p = p.replace(/\/$/, '');
  return p || '/';
}

export function initEffects(): Cleanup {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const disposers: Cleanup[] = [];
  const listen = (target: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) => {
    target.addEventListener(type, fn, opts);
    disposers.push(() => target.removeEventListener(type, fn, opts));
  };

  const header = document.querySelector<HTMLElement>('.site-header');
  const nav = document.getElementById('nav');
  const floatCta = document.querySelector<HTMLElement>('.float-cta');
  const page = document.querySelector('main .page') ?? document.querySelector('main');
  /* the header is white on every page, over every section (its classes are set in Header.tsx) */
  /* header colours settle before any transition is allowed, so the logo never flashes between pages */
  window.requestAnimationFrame(() => window.requestAnimationFrame(() => header?.classList.add('ready')));

  /* current page in the main navigation */
  const here = currentPath();
  all<HTMLAnchorElement>('[data-nav]').forEach((a) => {
    const target = a.dataset.nav ?? '';
    const also = (a.dataset.navAlso ?? '').split(' ').filter(Boolean);
    const within = (t: string) => here === t || here.startsWith(t + '/');
    const active = 'exact' in a.dataset ? here === target : within(target) || also.some(within);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

  /* the logo stays in the header at all times: it no longer steps aside on scroll */
  header?.classList.remove('brand-off');

  /* About 01: the step line fills as the section scrolls through the screen; the drop rides at the tip, and each step
     comes into full focus as the line reaches its medallion */
  document.querySelectorAll<HTMLElement>('.how-steps').forEach((steps) => {
    const lis = Array.from(steps.querySelectorAll<HTMLElement>('ol > li'));
    let cur = -1;
    /* the line eases towards where the scroll says it should be, so a coarse wheel step glides instead of jumping;
       the fill is scaled and the drop translated (no layout per frame) */
    const tick = () => {
      const r = steps.getBoundingClientRect(), vh = window.innerHeight;
      const target = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.86 - r.top) / (vh * 0.62)));
      /* nothing to do while the line is empty above or full below */
      if (target === cur) return;
      cur = target;
      const w = r.width;
      const xs = lis.map((li) => {
        const ico = li.querySelector<HTMLElement>('.how-ico');
        return ico ? ico.getBoundingClientRect().left + ico.offsetWidth / 2 - r.left : 0;
      });
      write(() => {
        steps.style.setProperty('--hp', target.toFixed(4));
        steps.style.setProperty('--hx', `${(target * w).toFixed(1)}px`);
        lis.forEach((li, i) => li.classList.toggle('on', target * w >= xs[i] - 2));
      });
    };
    const onScroll = () => onFrame(tick);
    const onResize = () => { cur = -1; onFrame(tick); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    tick();
    disposers.push(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); offFrame(tick); });
  });

  /* Home: every section slides up over the one before it, as the proof does over the hero. Each section scrolls through
     as usual until its foot meets the bottom of the screen; there it holds (sticky, its top set to screen height minus
     its own height) while the next section, one layer higher on its own ground, comes up over it. Wide screens only. */
  if (document.querySelector('.hero.hero-ed') && !reduce) {
    const stackQ = window.matchMedia('(min-width: 861px) and (min-height: 640px)');
    const secs = Array.from(document.querySelectorAll<HTMLElement>('#main > .page > section, #main > .page > .section, #main > section'));
    const layout = () => {
      const on = stackQ.matches;
      secs.forEach((sec, i) => {
        if (i === 0) return; /* the hero has its own hold */
        if (!on) { sec.classList.remove('stack'); sec.style.removeProperty('--stack-top'); sec.style.removeProperty('z-index'); return; }
        sec.classList.add('stack');
        sec.style.zIndex = String(i + 1);
        sec.style.setProperty('--stack-top', `${Math.min(0, window.innerHeight - sec.offsetHeight)}px`);
      });
    };
    layout();
    const ro = new ResizeObserver(() => layout());
    secs.forEach((sec) => ro.observe(sec));
    window.addEventListener('resize', layout);
    disposers.push(() => { ro.disconnect(); window.removeEventListener('resize', layout); secs.forEach((sec) => { sec.classList.remove('stack'); sec.style.removeProperty('--stack-top'); sec.style.removeProperty('z-index'); }); });
  }

  /* scroll progress line */
  const bar = document.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  disposers.push(() => bar.remove());

  /* statement text: split into words that light up as you read */
  const words = all('.words');
  words.forEach((el) => {
    if (el.dataset.split) return;
    const out: string[] = [];
    const walk = (node: Node, italic: boolean) => {
      node.childNodes.forEach((n) => {
        if (n.nodeType === Node.TEXT_NODE) {
          (n.textContent ?? '').split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) out.push(' ');
            else out.push(`<span class="w" aria-hidden="true">${italic ? `<em>${t}</em>` : t}</span>`);
          });
        } else if (n.nodeName === 'EM') walk(n, true);
      });
    };
    walk(el, false);
    el.setAttribute('aria-label', (el.textContent ?? '').replace(/\s+/g, ' ').trim());
    el.innerHTML = out.join('');
    el.dataset.split = '1';
    /* statement text is shown whole; it reveals with its block rather than word by word as you scroll */
    if (reduce || CALM) all('.w', el).forEach((w) => w.classList.add('on'));
  });

  const heroes = all('.hero, .page-hero.has-img');
  const parallax = all('[data-parallax]');
  const framed = all('.photo.px');
  const bigs = all('.bigtext');
  const galleries = all<HTMLElement & { _dist?: number }>('.hscroll');
  const clashers = all('.cta-band, .next-up, .site-footer');
  const hasEnquiry = !!document.getElementById('enquiry');
  /* one form for the whole site: ?as=investor (or operator, off-taker...) preselects "I am",
     ?interest=equity or ?interest=project preselects "Interested in" */
  {
    const as = new URLSearchParams(location.search).get('as');
    const sel = document.getElementById('f-type') as HTMLSelectElement | null;
    if (as && sel) {
      const want = as.replace(/-/g, ' ').toLowerCase();
      const opt = [...sel.options].find((o) => o.value.toLowerCase().replace(/-/g, ' ').startsWith(want));
      if (opt) sel.value = opt.value;
    }
    const interest = new URLSearchParams(location.search).get('interest');
    const isel = document.getElementById('f-region') as HTMLSelectElement | null;
    const pick = interest === 'equity' ? 'Equity in Oribi' : interest === 'project' ? 'Investing in a future project' : '';
    if (pick && isel) isel.value = pick;
  }

  const sizeGalleries = () => {
    galleries.forEach((sec) => {
      const track = sec.querySelector<HTMLElement>('.hs-track');
      if (!track) return;
      const fits = reduce || window.innerWidth <= 860;
      sec.classList.toggle('hs-static', fits);
      if (fits) {
        sec.style.height = '';
        return;
      }
      const dist = Math.max(0, track.scrollWidth - window.innerWidth);
      sec._dist = dist;
      sec.style.height = `${dist * 0.7 + window.innerHeight * 1.05}px`;
    });
  };

  /* Only elements near the viewport are measured on scroll, and every frame reads first and
     writes after, so the browser never has to recalculate layout mid-frame. */
  const near = new Set<Element>();
  const watch = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
      onScroll();
    },
    { rootMargin: '160px 0px' },
  );
  const parallaxBox = (el: HTMLElement) => el.parentElement ?? el;
  [...heroes, ...framed, ...words, ...bigs, ...galleries, ...clashers, ...parallax.map(parallaxBox), ...all('[data-land]')].forEach((el) =>
    watch.observe(el),
  );
  disposers.push(() => watch.disconnect());

  const wordLists = new Map(words.map((el) => [el, all('.w', el)]));
  const bigRows = new Map(bigs.map((b) => [b, all('.row', b).map((row) => ({ row, over: 0 }))]));
  const galleryParts = new Map(
    galleries.map((sec) => [
      sec,
      {
        track: sec.querySelector<HTMLElement>('.hs-track'),
        counter: sec.querySelector('.hs-count b'),
        cards: sec.querySelectorAll('.hs-card').length,
        last: '',
        target: 0,
        cur: 0,
      },
    ]),
  );
  const lands = all('[data-land]');

  /* the gallery glides toward the scroll position instead of jumping to it, so it stays smooth
     even when the wheel or trackpad sends uneven steps */
  let glide = 0;
  let lastT = 0;
  const glideStep = (now: number) => {
    const dt = lastT ? Math.min(64, now - lastT) : 16;
    lastT = now;
    const k = 1 - Math.exp(-dt / 110);
    let moving = false;
    galleryParts.forEach((parts, sec) => {
      if (sec.classList.contains('hs-static') || sec._dist === undefined) return;
      const diff = parts.target - parts.cur;
      parts.cur = Math.abs(diff) < 0.0004 ? parts.target : parts.cur + diff * k;
      if (parts.cur !== parts.target) moving = true;
      if (parts.track) parts.track.style.transform = `translate3d(${(-parts.cur * sec._dist).toFixed(2)}px,0,0)`;
      sec.style.setProperty('--hp', parts.cur.toFixed(4));
      const label = pad(Math.min(parts.cards, Math.floor(parts.cur * (parts.cards - 0.001)) + 1));
      if (parts.counter && label !== parts.last) {
        parts.counter.textContent = label;
        parts.last = label;
      }
    });
    if (moving) glide = window.requestAnimationFrame(glideStep);
    else {
      glide = 0;
      lastT = 0;
    }
  };
  disposers.push(() => window.cancelAnimationFrame(glide));
  let docH = 0;
  let vw = window.innerWidth;
  const measure = () => {
    vw = window.innerWidth;
    docH = document.documentElement.scrollHeight - window.innerHeight;
    bigRows.forEach((rows) => rows.forEach((r) => (r.over = Math.max(0, r.row.scrollWidth - vw))));
  };

  /* what lies under the floating button is looked up a few times a second, not every frame (the lookup is costly), and
     not at all on phones, which do not show the button */
  const barWide = window.matchMedia('(min-width: 1041px)');
  let floatDark = false, lookedAt = 0;

  const frame = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const writes: Array<() => void> = [];

    const progress = docH > 0 ? (y / docH).toFixed(4) : '0';
    const solid = y > 24;
    let clash = false;
    if (floatCta) {
      clash = clashers.some((el) => {
        if (!near.has(el)) return false;
        const r = el.getBoundingClientRect();
        return r.top < vh && r.bottom > 0;
      });
    }
    /* the floating button turns white wherever it passes over a photograph or a dark ground */
    if (floatCta && barWide.matches && y > vh * 0.9 && performance.now() - lookedAt > 180) {
      lookedAt = performance.now();
      const fr = floatCta.getBoundingClientRect();
      const under = document.elementsFromPoint(fr.left + fr.width / 2, fr.top + fr.height / 2).find((e) => !floatCta.contains(e));
      floatDark = !!under && darkGround(under);
    }
    writes.push(() => {
      bar.style.setProperty('--p', progress);
      floatCta?.classList.toggle('on-dark', floatDark);
      header?.classList.toggle('is-solid', solid);
      floatCta?.classList.toggle('show', !hasEnquiry && y > vh * 0.9 && !clash);
    });

    if (!reduce) {
      heroes.forEach((h) => {
        if (!near.has(h)) return;
        const r = h.getBoundingClientRect();
        const p = clamp(-r.top / (r.height * 0.9), 0, 1);
        const media = h.querySelector<HTMLElement>('.hero-media, .bg');
        writes.push(() => {
          h.style.setProperty('--hp', p.toFixed(3));
          h.style.setProperty('--hd', (p * 0.55).toFixed(3));
          /* the hero photograph stays still under calm motion: no drift or zoom with the scroll */
          if (media) media.style.transform = CALM ? '' : `translate3d(0,${(y * 0.28).toFixed(1)}px,0) scale(${(1 + p * 0.12).toFixed(4)})`;
        });
      });

      parallax.forEach((el) => {
        if (CALM || el.closest('.hero, .page-hero')) return;
        const box = parallaxBox(el);
        if (!near.has(box)) return;
        const r = box.getBoundingClientRect();
        const speed = parseFloat(el.dataset.parallax ?? '') || 0.15;
        writes.push(() => (el.style.transform = `translate3d(0,${(r.top * -speed).toFixed(1)}px,0)`));
      });

      framed.forEach((f) => {
        if (CALM || !near.has(f)) return;
        const r = f.getBoundingClientRect();
        const c = (r.top + r.height / 2 - vh / 2) / vh;
        writes.push(() => f.style.setProperty('--py', `${(c * -r.height * 0.12).toFixed(1)}px`));
      });

      words.forEach((el) => {
        if (CALM || !near.has(el)) return;
        const r = el.getBoundingClientRect();
        const list = wordLists.get(el) ?? [];
        const p = clamp((vh * 0.88 - r.top) / (vh * 0.55 + r.height * 0.4), 0, 1);
        const n = Math.round(p * list.length);
        writes.push(() => list.forEach((w, i) => w.classList.toggle('on', i < n)));
      });

      bigs.forEach((b) => {
        if (CALM || !near.has(b)) return;
        const r = b.getBoundingClientRect();
        const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
        const rows = bigRows.get(b) ?? [];
        writes.push(() =>
          rows.forEach(({ row, over }, i) => {
            const x = i % 2 === 0 ? -p * over : -(1 - p) * over;
            row.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
          }),
        );
      });

      galleries.forEach((sec) => {
        if (!near.has(sec) || sec.classList.contains('hs-static') || sec._dist === undefined) return;
        const parts = galleryParts.get(sec);
        if (!parts) return;
        const r = sec.getBoundingClientRect();
        const p = clamp(-r.top / (r.height - vh), 0, 1);
        parts.target = clamp(p / 0.92, 0, 1);
        /* once the last photo is in place and the page carries on down, the progress line fades out */
        const out = clamp((p - 0.9) / 0.1, 0, 1);
        writes.push(() => sec.style.setProperty('--hx', out.toFixed(3)));
        if (!glide) glide = window.requestAnimationFrame(glideStep);
      });

      lands.forEach((el) => {
        if (!near.has(el)) return;
        const r = el.getBoundingClientRect();
        const p = clamp((vh - r.top) / (vh * 0.9), 0, 1);
        writes.push(() => {
          el.style.setProperty('--ly', ((1 - p) * 70).toFixed(1));
          el.style.setProperty('--ls', ((1 - p) * 0.05).toFixed(4));
        });
      });
    }

    write(() => writes.forEach((w) => w()));
  };

  let restTimer = 0;
  const onScroll = () => {
    onFrame(frame);
    /* one last look once the page has come to rest */
    window.clearTimeout(restTimer);
    restTimer = window.setTimeout(() => { lookedAt = 0; onFrame(frame); }, 200);
  };
  disposers.push(() => { window.clearTimeout(restTimer); offFrame(frame); });
  listen(window, 'scroll', onScroll, { passive: true });
  let resizeTimer = 0;
  listen(window, 'resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      sizeGalleries();
      measure();
      onScroll();
    }, 120);
  });
  disposers.push(() => window.clearTimeout(resizeTimer));
  listen(window, 'load', () => {
    sizeGalleries();
    measure();
    frame();
  });
  const pageSize = new ResizeObserver(() => {
    measure();
    onScroll();
  });
  pageSize.observe(document.body);
  disposers.push(() => pageSize.disconnect());
  sizeGalleries();
  measure();
  frame();

  /* while the mouse button is held, the leaf pointer takes the logo's colours */
  const press = (on: boolean) => () => document.documentElement.classList.toggle('pressing', on);
  listen(window, 'pointerdown', (e) => {
    if ((e as PointerEvent).pointerType === 'mouse') press(true)();
  });
  listen(window, 'pointerup', press(false));
  listen(window, 'blur', press(false));

  /* home film: sized to the screen, playing only while the hero is in view and the tab is visible */
  const film = document.querySelector<HTMLVideoElement>('.hero-film');
  if (film) {
    type Conn = { saveData?: boolean; effectiveType?: string };
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    const skip = reduce || !!conn?.saveData || /2g$/.test(conn?.effectiveType ?? '');
    /* the mascot is only the fallback: it is shown when the film cannot play, never first */
    const media = film.closest('.hero-media');
    const showFallback = () => media?.classList.add('film-off');
    if (skip) showFallback();
    if (!skip) {
      film.muted = true;
      /* 1080p only for large, sharp screens on a fast connection; everything else gets the lighter 720p file */
      const px = window.innerWidth * Math.min(2, window.devicePixelRatio || 1);
      const fast = !conn?.effectiveType || conn.effectiveType === '4g';
      const size = px >= 1800 && window.innerWidth >= 1100 && fast ? '1080' : '720';
      /* MP4 (H.264) is decoded by the graphics chip on almost every device, which keeps scrolling smooth */
      const mp4 = film.canPlayType('video/mp4; codecs="avc1.640029"') !== '';
      film.preload = 'auto';
      /* start one beat in, on the first clean frame of the aerial shot */
      film.addEventListener('loadedmetadata', () => { if (film.currentTime < 0.1) film.currentTime = (60 / 97.5); }, { once: true });
      film.src = `${film.dataset.src ?? ''}-${size}.${mp4 ? 'mp4' : 'webm'}`;
      let inView = true;
      const play = () => {
        if (inView && !document.hidden) film.play().catch(() => undefined);
      };
      /* The film fades in once it is actually moving. If it cannot start (blocked autoplay, slow or failed
         load), the mascot appears after a few seconds and the film simply fades in over it if it starts later. */
      let startTimer = 0;
      let userOff = false;
      const hero = film.closest<HTMLElement>('.hero');
      /* switching between the film and the editorial hero: the copy fades out, the layout changes, then it fades back in */
      let swapT = 0;
      const swap = (change: () => void) => {
        if (!hero || reduce) { change(); return; }
        window.clearTimeout(swapT);
        hero.classList.add('hero-swap');
        swapT = window.setTimeout(() => { change(); requestAnimationFrame(() => hero.classList.remove('hero-swap')); }, 320);
      };
      /* once the film is really moving it takes over from the fallback, unless the visitor switched it off */
      const show = () => {
        window.clearTimeout(startTimer);
        film.classList.add('playing');
        if (!userOff && media?.classList.contains('film-off')) swap(() => media.classList.remove('film-off'));
      };
      const onPlaying = () => {
        if (film.readyState >= 3) show();
        else film.addEventListener('canplaythrough', show, { once: true });
      };
      const onFail = () => { window.clearTimeout(startTimer); film.classList.remove('playing'); film.removeAttribute('src'); film.load(); showFallback(); };
      startTimer = window.setTimeout(() => { if (!film.classList.contains('playing')) showFallback(); }, 5000);
      film.addEventListener('playing', onPlaying);
      /* a film that was paused and plays again (switched back on) takes over at once */
      film.addEventListener('play', () => { if (film.classList.contains('playing') && !userOff && media?.classList.contains('film-off')) swap(() => media.classList.remove('film-off')); });
      film.addEventListener('error', onFail, { once: true });
      const filmWatch = new IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
        if (inView) play();
        else film.pause();
      });
      filmWatch.observe(film.closest('.hero') ?? film);
      const onVisibility = () => (document.hidden ? film.pause() : play());
      document.addEventListener('visibilitychange', onVisibility);
      /* the film switch: off pauses the film and lets the mascot stand in the hero; remembered for the visit */
      const ftg = document.querySelector<HTMLButtonElement>('.film-toggle');
      if (ftg) {
        const label = ftg.querySelector('.ft-label');
        const setFilm = (on: boolean, remember = true) => {
          userOff = !on;
          ftg.setAttribute('aria-pressed', String(on));
          if (label) label.textContent = on ? 'Film on' : 'Film off';
          media?.classList.toggle('user-off', !on);
          /* on: the editorial hero stays until the film is actually moving (show() swaps it out), so it never sits over the video */
          if (on) { if (film.classList.contains('playing') && !film.paused) swap(() => media?.classList.remove('film-off')); play(); }
          else { swap(() => { film.pause(); media?.classList.add('film-off'); }); }
          if (remember) { try { sessionStorage.setItem('oribi-film', on ? '1' : '0'); } catch { /* private mode */ } }
        };
        ftg.hidden = false;
        const onToggle = () => setFilm(userOff);
        ftg.addEventListener('click', onToggle);
        /* the film is always where a visit starts; switching it off holds only for the page it was switched on */
        const keep = () => { if (userOff) film.pause(); };
        film.addEventListener('play', keep);
        disposers.push(() => { ftg.removeEventListener('click', onToggle); film.removeEventListener('play', keep); ftg.hidden = true; });
      }
      /* as the reader scrolls on, the film gives way to the engraving: over the first half screen of scroll the film
         dims out while the oribi and "Inside the project" come in over the same ground (--hs, 0 to 1,
         eased towards the scroll so a wheel step glides) */
      const heroEl = film.closest<HTMLElement>('.hero');
      let hs = -1;
      const hsTick = () => {
        if (!heroEl) return;
        const r = heroEl.getBoundingClientRect();
        /* on wide screens the hero holds in place (sticky) while the change plays over the first half screen of scroll,
           then the proof slides up over it; elsewhere it plays as the hero scrolls away */
        const pinned = getComputedStyle(heroEl).position === 'sticky';
        const target = Math.min(1, Math.max(0, pinned ? window.scrollY / (window.innerHeight * 0.5) : -r.top / (r.height * 0.45)));
        if (target === hs) return;
        hs = target;
        write(() => {
          heroEl.style.setProperty('--hs', target.toFixed(4));
          heroEl.classList.toggle('hs-on', target > 0.5);
        });
        /* the film rests once it has given way entirely, and picks up again on the way back up */
        if (hs > 0.98) { if (!film.paused) film.pause(); } else if (film.paused && !userOff && film.classList.contains('playing')) play();
      };
      const hsAsk = () => onFrame(hsTick);
      if (!reduce) { window.addEventListener('scroll', hsAsk, { passive: true }); hsTick(); }
      disposers.push(() => {
        window.removeEventListener('scroll', hsAsk);
        offFrame(hsTick);
        heroEl?.style.removeProperty('--hs');
        filmWatch.disconnect();
        film.removeEventListener('playing', onPlaying);
        window.clearTimeout(startTimer);
        window.clearTimeout(swapT);
        document.removeEventListener('visibilitychange', onVisibility);
        film.pause();
      });
    }
  }

  /* soundtrack: off by default; the sound button invites a tap and starts it */
  const toggle = document.querySelector<HTMLButtonElement>('.sound-toggle');
  if (toggle) {
    type SoundWindow = Window & { __oribiSound?: Soundtrack; __oribiSoundTried?: boolean };
    const w = window as SoundWindow;
    if (!w.__oribiSound) {
      const probe = document.createElement('audio');
      const opus = probe.canPlayType('audio/webm; codecs="opus"') === 'probably';
      w.__oribiSound = new Soundtrack(`${toggle.dataset.src ?? ''}.${opus ? 'webm' : 'm4a'}`);
    }
    const audio = w.__oribiSound;
    audio.load().catch(() => undefined);
    toggle.hidden = false;
    const label = toggle.querySelector('.st-label');
    const show = () => {
      const on = audio.playing;
      toggle.setAttribute('aria-pressed', String(on));
      toggle.classList.toggle('on', on);
      toggle.classList.remove('waiting');
      if (label) label.textContent = on ? 'Sound on' : 'Sound off';
      toggle.setAttribute('aria-label', on ? 'Turn the soundtrack off' : 'Play the soundtrack');
    };
    /* Below the hero the toggle is out of sight, so while the music plays a small switch-off button
       sits at the left edge. It appears only when sound is playing and the hero is off screen. */
    const dock = document.createElement('button');
    dock.type = 'button';
    dock.className = 'sound-dock';
    dock.setAttribute('aria-label', 'Turn the soundtrack off');
    dock.innerHTML = '<span class="st-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/><path class="w1" d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path class="w2" d="M17.8 6.6a7.7 7.7 0 0 1 0 10.8"/></svg></span><span class="st-label">Sound off</span>';
    document.body.appendChild(dock);
    let heroSeen = true;
    const syncDock = () => dock.classList.toggle('show', audio.playing && !heroSeen);
    const heroEl = toggle.closest('.hero') ?? document.querySelector('.hero');
    if (heroEl) {
      const heroIo = new IntersectionObserver(([e]) => { heroSeen = e.isIntersecting; syncDock(); }, { threshold: 0.15 });
      heroIo.observe(heroEl);
      disposers.push(() => heroIo.disconnect());
    }
    listen(dock, 'click', () => { audio.stop(500); });
    disposers.push(() => dock.remove());
    disposers.push(audio.onChange(() => { show(); syncDock(); }) as () => void);
    /* The film's dissolves sit on bar lines. While the music plays, the film runs at the song's tempo
       (about 0.5% faster than it was cut, which nobody can see) and a gentle playback-rate nudge keeps
       each film bar starting with a bar of the music. The music starts in step with the film's bar
       phase instead of jumping the film. */
    const BASE = FILM_BAR / BAR;
    let lock = 0;
    const keepInStep = () => {
      window.clearInterval(lock);
      if (!film) return;
      lock = window.setInterval(() => {
        if (!audio.playing || film.paused) {
          film.playbackRate = 1;
          return;
        }
        let d = (film.currentTime / FILM_BAR - audio.time / BAR) % 1;
        if (d < -0.5) d += 1;
        if (d >= 0.5) d -= 1;
        const sec = d * FILM_BAR;
        film.playbackRate = Math.abs(sec) < 0.03 ? BASE : BASE * (1 - Math.max(-0.06, Math.min(0.06, sec * 0.6)));
      }, 400);
    };
    const start = () => {
      keepInStep();
      return audio.start(() => (film && !film.paused ? ((film.currentTime % FILM_BAR) / FILM_BAR) * BAR : 0), 0.6, 1400);
    };
    disposers.push(() => window.clearInterval(lock));
    listen(toggle, 'click', () => {
      if (audio.playing) audio.stop(500);
      else start().catch(() => undefined);
    });

    /* sound is off by default: the button pulses gently to invite a tap, until it has been used once */
    toggle.classList.add('invite');
    listen(toggle, 'click', () => toggle.classList.remove('invite'));
    show();
    disposers.push(() => {
      if (audio.playing) audio.stop(600);
    });
  }

  /* scrollytelling: the step in view drives the sticky photo */
  all('.story').forEach((story) => {
    const steps = all('.story-step', story);
    const figures = all('.story-media figure', story);
    const count = story.querySelector('.story-media .count');
    const bars = all('.st-bars i', story);
    const set = (i: number) => {
      steps.forEach((s, k) => s.classList.toggle('on', k === i));
      figures.forEach((f, k) => f.classList.toggle('on', k === i));
      bars.forEach((b, k) => { b.classList.toggle('done', k < i); b.classList.toggle('on', k === i); });
      if (count) count.textContent = `${pad(i + 1)} / ${pad(steps.length)}`;
    };
    set(0);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && set(steps.indexOf(en.target as HTMLElement))),
      { rootMargin: '-42% 0px -42% 0px' },
    );
    steps.forEach((s) => io.observe(s));
    disposers.push(() => io.disconnect());
  });

  /* "Email us" buttons carry no address; it is assembled here, when one is pressed. */
  listen(document, 'click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-mail]');
    if (b) window.location.href = mailHref(b.dataset.mail as Inbox);
  });

  /* The phone tab bar is always there: it never steps aside, so it never moves under a thumb. A page that has no tab of
     its own is reached through the menu, so there the menu tab is the one lit. */
  {
    const bar = document.querySelector<HTMLElement>('.tabbar');
    if (bar) {
      bar.querySelector('.tab-menu')?.classList.toggle('on', !bar.querySelector('a[aria-current="page"]'));
      /* the tab you are already in takes you back to the top, as it does in an app */
      bar.querySelectorAll<HTMLAnchorElement>('a[data-nav]').forEach((a) => listen(a, 'click', (e) => {
        const ev = e as MouseEvent;
        if (a.dataset.nav !== here || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
        ev.preventDefault();
        glideTo(0);
      }));
      document.documentElement.classList.add('tb-on');
      disposers.push(() => document.documentElement.classList.remove('tb-on'));
    }
  }

  /* rows of cards to swipe on phones */
  disposers.push(initDecks(reduce));
  disposers.push(initMobile(reduce));

  /* chapter navigation follows the reader */
  /* Swipe rails on phones: a slim progress bar under each row, soft edge fades while there is more
     to see, and the gallery counter kept in step with the swipe. One passive listener per rail,
     updated at most once a frame. */
  all<HTMLElement>('.rail, .hs-track, .rg-tiles').forEach((rail) => {
    const bar = document.createElement('div');
    bar.className = 'rail-bar';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<i></i>';
    rail.insertAdjacentElement('afterend', bar);
    const gallery = rail.closest<HTMLElement>('.hscroll');
    const counter = gallery?.querySelector('.hs-count b');
    const galleryBar = gallery?.querySelector<HTMLElement>('.hs-bar');
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = rail.scrollWidth - rail.clientWidth;
      const active = max > 4 && getComputedStyle(rail).overflowX !== 'visible';
      bar.classList.toggle('on', active);
      rail.classList.toggle('swipe', active);
      if (!active) return;
      const x = Math.min(1, Math.max(0, rail.scrollLeft / max));
      const w = Math.max(0.12, rail.clientWidth / rail.scrollWidth);
      bar.style.setProperty('--rw', w.toFixed(4));
      bar.style.setProperty('--rx', (x * (1 - w)).toFixed(4));
      rail.style.setProperty('--fl', rail.scrollLeft > 6 ? '1' : '0');
      rail.style.setProperty('--fr', rail.scrollLeft < max - 6 ? '1' : '0');
      if (gallery && gallery.classList.contains('hs-static')) {
        galleryBar?.style.setProperty('--hp', x.toFixed(4));
        const cards = rail.children.length;
        if (counter) counter.textContent = String(Math.min(cards, Math.round(x * (cards - 1)) + 1)).padStart(2, '0');
      }
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    rail.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    paint();
    disposers.push(() => { rail.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(raf); bar.remove(); });
  });

  all('.subnav').forEach((sub) => {
    const links = all<HTMLAnchorElement>('a[href^="#"]:not(.cta)', sub);
    const pairs = links
      .map((a) => [a, document.getElementById(a.getAttribute('href')!.slice(1))] as const)
      .filter((p): p is readonly [HTMLAnchorElement, HTMLElement] => !!p[1]);
    const strip = sub.firstElementChild as HTMLElement | null;
    let last: HTMLAnchorElement | null | undefined;
    const spy = () => {
      let cur: HTMLAnchorElement | null = null;
      const line = window.innerHeight * 0.38;
      pairs.forEach(([a, s]) => {
        if (s.getBoundingClientRect().top <= line) cur = a;
      });
      if (cur === last) return;
      last = cur;
      const el = cur as HTMLElement | null;
      const left = el && strip && strip.scrollWidth > strip.clientWidth ? el.offsetLeft - (strip.clientWidth - el.offsetWidth) / 2 : null;
      write(() => {
        links.forEach((a) => a.classList.toggle('on', a === el));
        if (left !== null) strip?.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
      });
    };
    listen(window, 'scroll', () => onFrame(spy), { passive: true });
    disposers.push(() => offFrame(spy));
    spy();
  });

  /* The compact navigation uses the same sheet on phones and tablets. */
  const menuBtns = all<HTMLButtonElement>('.tab-menu');
  if (menuBtns.length && nav && header) {
    const closeBtn = nav.querySelector<HTMLButtonElement>('.nav-close');
    let opener: HTMLButtonElement | null = null;
    const setOpen = (open: boolean, restoreFocus = true) => {
      const wasOpen = nav.classList.contains('open');
      nav.classList.toggle('open', open);
      header.classList.toggle('menu-open', open);
      document.documentElement.classList.toggle('menu-lock', open);
      if (open) {
        nav.setAttribute('role', 'dialog');
        nav.setAttribute('aria-modal', 'true');
        nav.setAttribute('aria-label', 'Explore Oribi');
      } else {
        nav.removeAttribute('role');
        nav.removeAttribute('aria-modal');
        nav.setAttribute('aria-label', 'Main');
      }
      menuBtns.forEach((b) => {
        b.setAttribute('aria-expanded', String(open));
        b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      });
      if (open && !wasOpen) closeBtn?.focus();
      if (!open && wasOpen && restoreFocus && opener?.isConnected) opener.focus();
    };
    menuBtns.forEach((b) => listen(b, 'click', () => {
      if (!nav.classList.contains('open')) opener = b;
      setOpen(!nav.classList.contains('open'));
    }));
    if (closeBtn) listen(closeBtn, 'click', () => setOpen(false));
    listen(nav, 'click', (e) => {
      if ((e.target as Element).closest('a')) setOpen(false, false);
    });
    listen(document, 'click', (e) => {
      const t = e.target as Element;
      if (nav.classList.contains('open') && !t.closest('.nav, .tab-menu')) setOpen(false);
    });
    listen(document, 'keydown', (e) => {
      if (!nav.classList.contains('open')) return;
      const key = e as KeyboardEvent;
      if (key.key === 'Escape') { setOpen(false); return; }
      if (key.key !== 'Tab') return;
      const focusable = all<HTMLElement>('a[href], button:not([disabled])', nav);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (key.shiftKey && document.activeElement === first) { key.preventDefault(); last?.focus(); }
      else if (!key.shiftKey && document.activeElement === last) { key.preventDefault(); first?.focus(); }
    });
    /* drag the sheet down from its top to close it, like a native sheet */
    let startY = 0, lastY = 0, lastT = 0, vel = 0, d = 0, tracking = false, dragging = false;
    const sheetMode = () => window.matchMedia('(max-width: 1040px)').matches;
    listen(window, 'resize', () => { if (!sheetMode() && nav.classList.contains('open')) setOpen(false, false); });
    const release = (close: boolean) => {
      nav.classList.remove('dragging');
      nav.style.transform = '';
      document.documentElement.style.removeProperty('--sheet-drag');
      if (close) setOpen(false);
    };
    listen(nav, 'touchstart', (e) => {
      if (!nav.classList.contains('open') || !sheetMode() || nav.scrollTop > 0) { tracking = false; return; }
      const t = (e as TouchEvent).touches[0];
      startY = lastY = t.clientY; lastT = e.timeStamp; vel = 0; d = 0; tracking = true; dragging = false;
    }, { passive: true });
    listen(nav, 'touchmove', (e) => {
      if (!tracking) return;
      const t = (e as TouchEvent).touches[0];
      const dy = t.clientY - startY;
      if (!dragging) {
        if (dy < -4 || nav.scrollTop > 0) { tracking = false; return; }   // an upward swipe scrolls the list
        if (dy < 6) return;
        dragging = true; startY = t.clientY; nav.classList.add('dragging');
      }
      e.preventDefault();
      const dt = Math.max(1, e.timeStamp - lastT);
      vel = vel * 0.6 + ((t.clientY - lastY) / dt) * 0.4;
      lastY = t.clientY; lastT = e.timeStamp;
      const raw = t.clientY - startY;
      d = raw > 0 ? raw : raw / 4;                                          // a little give above the resting point
      nav.style.transform = `translate3d(0,${d.toFixed(1)}px,0)`;
      document.documentElement.style.setProperty('--sheet-drag', String(Math.min(1, Math.max(0, d) / nav.offsetHeight)));
    }, { passive: false });
    const end = () => {
      if (!tracking) return;
      tracking = false;
      if (!dragging) return;
      dragging = false;
      release(d > nav.offsetHeight * 0.28 || (vel > 0.45 && d > 24));
    };
    listen(nav, 'touchend', end);
    listen(nav, 'touchcancel', end);
    disposers.push(() => setOpen(false, false));
  }

  /* dot matrix: built here so the markup stays short */
  all('[data-dots]').forEach((el) => {
    const on = parseInt(el.dataset.dots ?? '0', 10);
    const total = parseInt(el.dataset.dotsTotal ?? '100', 10);
    let html = '';
    for (let i = 0; i < total; i++) html += `<i${i < on ? ' class="on"' : ''} style="--i:${i}"></i>`;
    el.innerHTML = html;
    el.setAttribute('aria-hidden', 'true');
  });

  /* reveal on scroll. Masked headings are fully clipped before they reveal, which the observer
     treats as invisible, so they are watched through their parent element instead. */
  /* section edges: where a section sits on the same ground as the one before it, mark it so CSS can draw a hairline */
  all('main .page > section').forEach((s) => {
    const prev = s.previousElementSibling;
    if (!prev || prev.tagName !== 'SECTION') return;
    const bg = getComputedStyle(s).backgroundColor;
    if (bg === 'rgba(0, 0, 0, 0)' || bg !== getComputedStyle(prev).backgroundColor) return;
    s.classList.add('same-bg');
    const [r, g, b] = (bg.match(/\d+/g) ?? ['255', '255', '255']).map(Number);
    if (r * 0.299 + g * 0.587 + b * 0.114 < 128) s.classList.add('on-dark');
  });

  /* call-to-action buttons on a dark ground or a photograph are white */
  all('.btn-primary, .rb-btn').forEach((b) => b.classList.toggle('on-dark', b.parentElement ? darkGround(b.parentElement) : false));

  const revealEls = all(REVEAL);
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'));
  } else {
    const groups = new Map<Element, Element[]>();
    revealEls.forEach((el) => {
      /* cards in a swipe rail reveal together, since most of them start off screen to the side */
      const target = el.closest('.rail') ?? (el.matches('h1, h2') ? (el.parentElement ?? el) : el);
      groups.set(target, [...(groups.get(target) ?? []), el]);
    });
    /* everything that comes into view in the same moment reveals in reading order, 80ms apart (at most 0.4s),
       so the rhythm is the same everywhere instead of depending on hand-set delays */
    const io = new IntersectionObserver(
      (entries) => {
        const batch: HTMLElement[] = [];
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          groups.get(en.target)?.forEach((el) => batch.push(el as HTMLElement));
          io.unobserve(en.target);
        });
        if (batch.length > 1) {
          batch.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
          batch.forEach((el, i) => el.style.setProperty('--d', `${Math.min(i, 5) * 0.08}s`));
        }
        batch.forEach((el) => el.classList.add('in'));
      },
      /* a finger moves the page faster than a wheel: on phones the fade starts as the block enters, not after a gap */
      { threshold: 0, rootMargin: window.matchMedia('(max-width: 860px)').matches ? '0px 0px -2% 0px' : '0px 0px -10% 0px' },
    );
    groups.forEach((_, target) => io.observe(target));
    disposers.push(() => io.disconnect());
  }

  /* numbers count up when they come into view */
  const format = (n: number, group: boolean, decimals: number) => {
    if (decimals) return n.toFixed(decimals);
    const r = Math.round(n);
    return group ? r.toLocaleString('en-GB') : String(r);
  };
  const runCount = (el: HTMLElement) => {
    const end = parseFloat(el.dataset.count ?? '0');
    const group = el.dataset.format === 'group';
    const decimals = parseInt(el.dataset.decimals ?? '0', 10);
    if (reduce) {
      el.textContent = format(end, group, decimals);
      return;
    }
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min((t - t0) / 1900, 1);
      el.textContent = format(end * (1 - Math.pow(1 - p, 4)), group, decimals);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  /* in a swipe row on a phone the figures are simply there: the next card must not read 0 at the edge */
  const swiped = window.matchMedia('(max-width: 860px)').matches;
  const counters = all('[data-count]').filter((el) => !(swiped && el.closest('[data-deck]')));
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          runCount(en.target as HTMLElement);
          io.unobserve(en.target);
        }),
      { threshold: 0.6 },
    );
    counters.forEach((el) => {
      el.textContent = format(0, false, parseInt(el.dataset.decimals ?? '0', 10));
      io.observe(el);
    });
    disposers.push(() => io.disconnect());
  } else counters.forEach(runCount);

  /* one hover language for every card, step and list row: a soft light that follows the pointer */
  if (finePointer && !reduce) {
    all(ITEMS).forEach((el) => {
      if (!el.querySelector(':scope > .spot')) {
        const s = document.createElement('span');
        s.className = 'spot';
        s.setAttribute('aria-hidden', 'true');
        el.appendChild(s);
      }
      listen(el, 'pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const p = e as PointerEvent;
        el.style.setProperty('--mx', `${p.clientX - r.left}px`);
        el.style.setProperty('--my', `${p.clientY - r.top}px`);
      });
    });
  }

  disposers.push(initNextUp(reduce, finePointer));
  disposers.push(initSheets(true));
  disposers.push(initTilt(true, false));
  disposers.push(initHeadings(true));
  disposers.push(initSectionIndex());
  disposers.push(initAmbient(true, false));
  disposers.push(initJourney(reduce));
  disposers.push(initProofStage(reduce));
  disposers.push(initProofCarousel(reduce));
  disposers.push(initStackCards(reduce));
  disposers.push(initFillText(reduce));
  disposers.push(initRoadmap(reduce));
  disposers.push(initMotion(reduce));
  disposers.push(initGlobe(reduce));
  disposers.push(initMascot(true));
  disposers.push(initReel(reduce));
  disposers.push(initFooterLight(true, false));
  disposers.push(initEnquiryForm());

  const year = document.getElementById('yr');
  if (year) year.textContent = String(new Date().getFullYear());

  return () => disposers.splice(0).reverse().forEach((d) => d());
}

/* whether an element sits on a dark ground: the nearest opaque background, or a photograph, decides */
function darkGround(start: Element): boolean {
  for (let el: Element | null = start; el && el !== document.documentElement; el = el.parentElement) {
    if (el.matches('img, video, picture, canvas, .hero, .page-hero.has-img, .cta-end, .navy, .gx-band')) return true;
    const cs = getComputedStyle(el);
    if (cs.backgroundImage.includes('url(')) return true;
    /* a gradient ground: judged by its first colour */
    const gm = cs.backgroundImage.match(/rgba?\(([^)]+)\)/);
    if (gm) {
      const [gr, gg, gb, ga = 1] = gm[1].split(',').map((v) => parseFloat(v));
      if (ga >= 0.5) return gr * 0.299 + gg * 0.587 + gb * 0.114 < 128;
    }
    const m = cs.backgroundColor.match(/[\d.]+/g);
    if (!m) continue;
    const [r, g, b, a = 1] = m.map(Number);
    if (a < 0.5) continue;
    return r * 0.299 + g * 0.587 + b * 0.114 < 128;
  }
  return false;
}
