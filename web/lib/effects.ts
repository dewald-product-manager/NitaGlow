/**
 * Scroll, reveal and hover behaviour for the whole site.
 * Plain DOM code with no dependencies; returns a cleanup function so it can re-run on navigation.
 */
import { basePath } from './site';
import { initEnquiryForm } from './enquiry';
import { mailHref, type Inbox } from './mail';
import { Soundtrack, BAR } from './sound';
import { initNextUp, initMagnetic } from './nextup';
import { initSheets, initTilt } from './polish';
/** the hero film is cut on a 97.5 bpm bar grid; the song runs at 98 bpm, so the film plays about 0.5% faster while the music is on */
const FILM_BAR = (4 * 60) / 97.5;

type Cleanup = () => void;

const ITEMS = '.card, .step, .numbered li, .unlock li, .route, .thesis > div, .press-card, .market, .ally';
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
  const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
  const floatCta = document.querySelector<HTMLElement>('.float-cta');
  const page = document.querySelector('main .page') ?? document.querySelector('main');
  const first = page?.firstElementChild;
  const darkTop = !!first && (first.classList.contains('hero') || first.matches('.page-hero.has-img'));
  header?.classList.toggle('on-light', !darkTop);
  /* header colours settle before any transition is allowed, so the logo never flashes between pages */
  window.requestAnimationFrame(() => window.requestAnimationFrame(() => header?.classList.add('ready')));

  /* current page in the main navigation */
  const here = currentPath();
  all<HTMLAnchorElement>('[data-nav]').forEach((a) => {
    const target = a.dataset.nav ?? '';
    const active = 'exact' in a.dataset ? here === target : here === target || here.startsWith(target + '/');
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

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
    if (reduce) all('.w', el).forEach((w) => w.classList.add('on'));
  });

  const heroes = all('.hero, .page-hero.has-img');
  const parallax = all('[data-parallax]');
  const framed = all('.photo.px');
  const bigs = all('.bigtext');
  const galleries = all<HTMLElement & { _dist?: number }>('.hscroll');
  const clashers = all('.cta-band, .next-up, .site-footer');
  const hasEnquiry = !!document.getElementById('enquiry');
  /* one form for the whole site: ?as=investor (or operator, off-taker...) preselects "I am" */
  {
    const as = new URLSearchParams(location.search).get('as');
    const sel = document.getElementById('f-type') as HTMLSelectElement | null;
    if (as && sel) {
      const want = as.replace(/-/g, ' ').toLowerCase();
      const opt = [...sel.options].find((o) => o.value.toLowerCase().replace(/-/g, ' ').startsWith(want));
      if (opt) sel.value = opt.value;
    }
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
    writes.push(() => {
      bar.style.setProperty('--p', progress);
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
          if (media) media.style.transform = `translate3d(0,${(y * 0.28).toFixed(1)}px,0) scale(${(1 + p * 0.12).toFixed(4)})`;
        });
      });

      parallax.forEach((el) => {
        if (el.closest('.hero, .page-hero')) return;
        const box = parallaxBox(el);
        if (!near.has(box)) return;
        const r = box.getBoundingClientRect();
        const speed = parseFloat(el.dataset.parallax ?? '') || 0.15;
        writes.push(() => (el.style.transform = `translate3d(0,${(r.top * -speed).toFixed(1)}px,0)`));
      });

      framed.forEach((f) => {
        if (!near.has(f)) return;
        const r = f.getBoundingClientRect();
        const c = (r.top + r.height / 2 - vh / 2) / vh;
        writes.push(() => f.style.setProperty('--py', `${(c * -r.height * 0.12).toFixed(1)}px`));
      });

      words.forEach((el) => {
        if (!near.has(el)) return;
        const r = el.getBoundingClientRect();
        const list = wordLists.get(el) ?? [];
        const p = clamp((vh * 0.88 - r.top) / (vh * 0.55 + r.height * 0.4), 0, 1);
        const n = Math.round(p * list.length);
        writes.push(() => list.forEach((w, i) => w.classList.toggle('on', i < n)));
      });

      bigs.forEach((b) => {
        if (!near.has(b)) return;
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

    writes.forEach((w) => w());
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      frame();
    });
  };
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
    /* the illustration is only the fallback: it is shown when the film cannot play, never first */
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
         load), the illustration appears after a few seconds and the film simply fades in over it if it starts later. */
      let startTimer = 0;
      const show = () => { window.clearTimeout(startTimer); film.classList.add('playing'); };
      const onPlaying = () => {
        if (film.readyState >= 3) show();
        else film.addEventListener('canplaythrough', show, { once: true });
      };
      const onFail = () => { window.clearTimeout(startTimer); film.classList.remove('playing'); film.removeAttribute('src'); film.load(); showFallback(); };
      startTimer = window.setTimeout(() => { if (!film.classList.contains('playing')) showFallback(); }, 5000);
      film.addEventListener('playing', onPlaying);
      film.addEventListener('error', onFail, { once: true });
      const filmWatch = new IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
        if (inView) play();
        else film.pause();
      });
      filmWatch.observe(film.closest('.hero') ?? film);
      const onVisibility = () => (document.hidden ? film.pause() : play());
      document.addEventListener('visibilitychange', onVisibility);
      disposers.push(() => {
        filmWatch.disconnect();
        film.removeEventListener('playing', onPlaying);
        window.clearTimeout(startTimer);
        document.removeEventListener('visibilitychange', onVisibility);
        film.pause();
      });
    }
  }

  /* soundtrack: plays once when someone lands on or reloads the home page, never on a return
     visit from another page of the site. Browsers may hold sound until the first tap or key. */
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
    disposers.push(audio.onChange(show) as () => void);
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

    const navType = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;
    let fromSite = false;
    try {
      fromSite = !!document.referrer && new URL(document.referrer).origin === window.location.origin;
    } catch {
      fromSite = false;
    }
    type Conn = { saveData?: boolean };
    const saveData = !!(navigator as Navigator & { connection?: Conn }).connection?.saveData;
    const landing = !w.__oribiSoundTried && !saveData && (navType === 'reload' || !fromSite);
    w.__oribiSoundTried = true;
    if (landing) {
      start().catch(() => {
        /* held by the browser: start on the first tap or key press on this page, unless it opens a link */
        toggle.classList.add('waiting');
        if (label) label.textContent = 'Tap for sound';
        const kick = (e: Event) => {
          off();
          const t = e.target as Element | null;
          if (t?.closest('a, .sound-toggle')) return;
          start().catch(() => undefined);
        };
        const opts = { capture: true } as AddEventListenerOptions;
        const off = () => {
          window.removeEventListener('pointerdown', kick, opts);
          window.removeEventListener('keydown', kick, opts);
        };
        window.addEventListener('pointerdown', kick, opts);
        window.addEventListener('keydown', kick, opts);
        disposers.push(off);
      });
    }
    show();
    if (toggle.classList.contains('waiting') && label) label.textContent = 'Tap for sound';
    disposers.push(() => {
      if (audio.playing) audio.stop(600);
    });
  }

  /* steppers: the line follows the reader. A faint track is always there; the coloured line fills as
     the section is scrolled through, and each step lights up as the line reaches its dot. */
  all('.stepper').forEach((st) => {
    const items = all('li', st);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vertical = window.innerWidth <= 1040;
      st.classList.toggle('vertical', vertical);
      const r = st.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduce ? 1 : vertical
        ? Math.min(1, Math.max(0, (vh * 0.62 - r.top) / Math.max(1, r.height - 40)))
        : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.45)));
      st.style.setProperty('--p', p.toFixed(4));
      items.forEach((li) => {
        const at = vertical ? (li.offsetTop + 30) / st.offsetHeight : (li.offsetLeft + 30) / st.offsetWidth;
        li.classList.toggle('on', p >= at - 0.005);
      });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    disposers.push(() => { window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(raf); });
  });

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

  /* Farm strip carousel above the footer. It glides on its own, the page scroll pushes it along (and
     leans the tiles a little at speed), the tiles nearest the middle come forward like a lens, and it
     can be dragged or swiped with momentum. The loop only runs while the strip is on screen. */
  all<HTMLElement>('.farm-strips').forEach((band) => {
    const track = band.querySelector<HTMLElement>('.fs-track');
    const viewport = band.querySelector<HTMLElement>('.fs-viewport');
    if (!track || !viewport) return;
    const tiles = all<HTMLElement>('.fs', track);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const BASE = reduceMotion ? 0 : 0.42;
    const phone = window.matchMedia('(max-width: 860px)');
    band.classList.add('live');
    // x: reel position. speed: the gentle glide, eased in and out rather than switched. push: extra
    // velocity from scrolling or a fling, which decays smoothly. lean: a softened copy for the tilt.
    let x = 0, speed = 0, push = 0, pool = 0, lean = 0, lastY = window.scrollY, last = performance.now();   // the glide eases up from standstill
    let raf = 0, visible = false, hover = false, period = 0;
    let drag = false, dragFrom = 0, dragAt = 0, pointerX = 0, samples: { t: number; x: number }[] = [];
    let centres: number[] = [], left = 0, settleTimer = 0;
    const fs = tiles.map(() => -1);
    const measure = () => {
      period = track.scrollWidth / 3;
      centres = tiles.map((t) => t.offsetLeft + t.offsetWidth / 2);
      left = viewport.getBoundingClientRect().left;
    };
    measure();
    /* Images: fetched shortly before the strip is near, decoded off-screen, then faded in over a soft
       placeholder, so nothing pops in or hitches while the reel is moving. */
    const imgs = all<HTMLImageElement>('img', track);
    const shown = (img: HTMLImageElement) => img.closest('.fs')?.classList.add('ld');
    const settle = (img: HTMLImageElement) => { if (img.decode) img.decode().then(() => shown(img), () => shown(img)); else shown(img); };
    const preload = () => imgs.forEach((img) => {
      img.loading = 'eager';
      if (img.complete && img.naturalWidth) settle(img);
      else { img.addEventListener('load', () => settle(img), { once: true }); img.addEventListener('error', () => shown(img), { once: true }); }
    });
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { preload(); near.disconnect(); } }, { rootMargin: '1400px 0px' });
    near.observe(band);
    const failsafe = window.setTimeout(() => tiles.forEach((t) => t.classList.add('ld')), 6000);   // never leave a tile blank
    const wrap = (n: number) => { if (period <= 0) return n; n %= period; return n > 0 ? n - period : n; };
    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(50, now - last) / 16.667;
      last = now;
      const y = window.scrollY;
      const dy = Math.max(-120, Math.min(120, y - lastY));
      lastY = y;
      let vel: number;
      if (drag) {
        x = wrap(dragAt + (pointerX - dragFrom));
        const s = samples;
        vel = s.length > 1 ? -((s[s.length - 1].x - s[0].x) / Math.max(1, s[s.length - 1].t - s[0].t)) * 16.667 : 0;
      } else {
        const target = hover || pinned ? 0 : BASE;
        speed += (target - speed) * (1 - Math.pow(0.94, dt));           // glide eases to a stop on hover, and back
        if (!reduceMotion) pool += dy * 0.035;                           // scroll nudges the reel along,
        const take = pool * (1 - Math.pow(0.8, dt));                     // fed in over a few frames so it
        pool -= take; push += take;                                      // builds up rather than kicks
        push = Math.max(-26, Math.min(26, push)) * Math.pow(0.95, dt);   // and the nudge fades out softly
        if (Math.abs(push) < 0.01) push = 0;
        vel = speed + push;
        x = wrap(x - vel * dt);
      }
      lean += (Math.max(-4, Math.min(4, vel * 0.4)) - lean) * (1 - Math.pow(0.88, dt));
      if (!settleTimer && band.classList.contains('in')) settleTimer = window.setTimeout(() => band.classList.add('settled'), 1700);
      // One composited transform moves the whole reel (and leans it); only the tiles in view get the lens.
      const mid = window.innerWidth / 2;
      const narrow = phone.matches;                                      // phone: a tighter carousel, the middle circle clearly in front
      const reach = narrow ? window.innerWidth * 0.55 : Math.max(320, window.innerWidth * 0.42);
      const lo = narrow ? 0.8 : 0.88, gain = narrow ? 0.3 : 0.13;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${(-lean).toFixed(2)}deg)`;
      for (let i = 0; i < tiles.length; i++) {
        const c = left + x + centres[i];
        const d = Math.min(1, Math.abs(c - mid) / reach);
        const f = d >= 1 ? 0 : Math.round((1 - d * d) * 400) / 400;
        if (f !== fs[i]) { fs[i] = f; tiles[i].style.transform = `scale(${(lo + gain * f).toFixed(4)})`; }
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible) { last = performance.now(); lastY = window.scrollY; raf = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { measure(); start(); } }, { rootMargin: '80px 0px' });
    io.observe(band);
    /* The circle under the pointer (or the one last tapped) grows; nothing else changes. */
    let over: HTMLElement | null = null, pinned: HTMLElement | null = null, downTile: HTMLElement | null = null, pinTimer = 0;
    const tileOf = (el: EventTarget | null) => (el as Element | null)?.closest?.('.fs') as HTMLElement | null;
    const paint = () => {
      const a = over || pinned;
      band.classList.toggle('has-active', !!a);
      tiles.forEach((t) => t.classList.toggle('is-active', t === a));
    };
    const over_ = (e: PointerEvent) => { if (e.pointerType === 'mouse' && !drag) { over = tileOf(e.target); paint(); } };
    const outside = (e: PointerEvent) => { if (pinned && !band.contains(e.target as Node)) { pinned = null; paint(); } };
    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = true; };
    const leave = (e: PointerEvent) => {
      hover = false; over = null;
      if (e.pointerType === 'mouse') pinned = null;
      paint();
    };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      downTile = tileOf(e.target);
      drag = true; dragFrom = pointerX = e.clientX; dragAt = x; push = 0; pool = 0;
      samples = [{ t: e.timeStamp, x: e.clientX }];
      band.classList.add('dragging');
      band.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      pointerX = e.clientX;
      if ((over || pinned) && Math.abs(e.clientX - dragFrom) > 6) { over = null; pinned = null; paint(); }
      samples.push({ t: e.timeStamp, x: e.clientX });
      while (samples.length > 2 && e.timeStamp - samples[0].t > 90) samples.shift();
    };
    const up = (e: PointerEvent) => {
      if (!drag) return;
      drag = false;
      band.classList.remove('dragging');
      if (e.type === 'pointerup' && downTile && Math.abs(e.clientX - dragFrom) <= 6) {   // a tap or click, not a drag
        pinned = pinned === downTile ? null : downTile;
        over = e.pointerType === 'mouse' ? downTile : null;
        clearTimeout(pinTimer);
        if (pinned && e.pointerType !== 'mouse') pinTimer = window.setTimeout(() => { pinned = null; paint(); }, 6000);
        paint();
      }
      downTile = null;
      const s = samples;
      const idle = e.timeStamp - s[s.length - 1].t > 90;               // a pause before letting go means no fling
      const fling = s.length > 1 && !idle ? -((s[s.length - 1].x - s[0].x) / Math.max(1, s[s.length - 1].t - s[0].t)) * 16.667 : 0;
      speed = 0;                                                         // the glide picks up again gradually
      push = Math.max(-26, Math.min(26, fling));
    };
    band.addEventListener('pointerenter', enter);
    band.addEventListener('pointerleave', leave);
    band.addEventListener('pointerdown', down);
    band.addEventListener('pointerover', over_);
    window.addEventListener('pointerdown', outside);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('resize', measure);
    disposers.push(() => {
      io.disconnect(); near.disconnect(); cancelAnimationFrame(raf); clearTimeout(settleTimer); clearTimeout(failsafe);
      band.removeEventListener('pointerenter', enter); band.removeEventListener('pointerleave', leave); band.removeEventListener('pointerdown', down); band.removeEventListener('pointerover', over_); window.removeEventListener('pointerdown', outside); clearTimeout(pinTimer);
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('resize', measure);
    });
  });

  /* "Email us" buttons carry no address; it is assembled here, when one is pressed. */
  listen(document, 'click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-mail]');
    if (b) window.location.href = mailHref(b.dataset.mail as Inbox);
  });

  /* Project selector: the bar picks a project, its panel (feature card and milestone line) is shown,
     the green ink slides under the chosen tab and the line draws in. ?p=farm opens a project directly. */
  all<HTMLElement>('[data-ptrack]').forEach((box) => {
    const tabs = all<HTMLButtonElement>('[role="tab"]', box);
    const strip = box.querySelector<HTMLElement>('.pt-tabs');
    const ink = box.querySelector<HTMLElement>('.pt-ink');
    if (!tabs.length || !strip) return;
    let seen = false;
    /* one soft highlight sits behind the current step and glides to whichever step is pointed at */
    const focusOn = (pane: HTMLElement, li: HTMLElement | null, glide = true) => {
      const line = pane.querySelector<HTMLElement>('.pt-line');
      const now = line?.querySelector<HTMLElement>('li.now');
      const at = li || now;
      if (!line || !at) return;
      line.style.setProperty('--fx', `${at.offsetLeft}px`);
      line.style.setProperty('--fw', `${at.offsetWidth}px`);
      line.classList.toggle('fx-alt', at !== now);
      if (glide) line.classList.add('fx');
    };
    const panelOf = (t: HTMLElement) => document.getElementById(t.getAttribute('aria-controls') || '');
    const place = () => {
      const t = tabs.find((b) => b.getAttribute('aria-selected') === 'true');
      if (!t || !ink) return;
      ink.style.setProperty('--x', `${t.offsetLeft}px`);
      ink.style.setProperty('--w', `${t.offsetWidth}px`);
      strip.style.setProperty('--x', `${t.offsetLeft}px`);
      strip.style.setProperty('--w', `${t.offsetWidth}px`);
      strip.classList.add('ready');
      box.querySelectorAll<HTMLElement>('.pt-panel').forEach((pane) => {
        const f = pane.querySelector<HTMLElement>('.pt-line li.focused');
        focusOn(pane, f, false);
      });
    };
    const draw = (panel: HTMLElement | null) => {
      if (!panel || !seen) return;
      panel.classList.remove('drawn');
      void panel.offsetWidth;
      requestAnimationFrame(() => panel.classList.add('drawn'));
      const rail = panel.querySelector<HTMLElement>('.pt-rail');
      const now = panel.querySelector<HTMLElement>('li.now');
      if (rail && now && rail.scrollWidth > rail.clientWidth + 4) {
        const target = now.offsetLeft + now.offsetWidth / 2 - rail.clientWidth / 2;
        rail.scrollTo({ left: Math.max(0, target), behavior: seen && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
      }
    };
    const select = (t: HTMLButtonElement, focus = false) => {
      const at = tabs.indexOf(t);
      tabs.forEach((b, k) => {
        const on = b === t;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        const pane = panelOf(b);
        pane?.classList.toggle('on', on);
        pane?.classList.toggle('before', k < at);         // panels to the left slide out left, the rest right
        pane?.toggleAttribute('inert', !on);
      });
      const panel = panelOf(t);
      panel?.dispatchEvent(new Event('pt-reset'));
      if (focus) t.focus();
      place();
      draw(panel);
    };
    tabs.forEach((t, i) => {
      listen(t, 'click', () => select(t));
      listen(t, 'keydown', (e) => {
        const k = (e as KeyboardEvent).key;
        const j = k === 'ArrowRight' ? (i + 1) % tabs.length : k === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : -1;
        if (j < 0) return;
        e.preventDefault();
        select(tabs[j], true);
      });
    });
    /* phones: a slim bar under each line shows where the swipe is; tapping a step centres it */
    box.querySelectorAll<HTMLElement>('.pt-panel').forEach((pane) => {
      const rail = pane.querySelector<HTMLElement>('.pt-rail');
      const bar = pane.querySelector<HTMLElement>('.pt-scroll');
      if (!rail || !bar) return;
      let ticking = false;
      const sync = () => {
        ticking = false;
        const max = rail.scrollWidth - rail.clientWidth;
        bar.classList.toggle('show', max > 4);
        if (max <= 4) return;
        const w = rail.clientWidth / rail.scrollWidth;
        bar.style.setProperty('--w', String(w));
        bar.style.setProperty('--x', String((rail.scrollLeft / max) * (1 - w) / w));
      };
      listen(rail, 'scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
      listen(window, 'resize', sync);
      const line = rail.querySelector<HTMLElement>('.pt-line');
      const steps = all<HTMLElement>('li:not(.pt-focus):not(.pt-band)', rail);
      let held: HTMLElement | null = null;
      const hold = (li: HTMLElement | null) => {
        held = li;
        steps.forEach((x) => x.classList.toggle('focused', x === li));
        focusOn(pane, li);
      };
      steps.forEach((li) => {
        listen(li, 'pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') hold(li); });
        listen(li, 'click', () => {
          /* touch: tapping a step lights it; tapping it again returns to the current step */
          if (matchMedia('(hover: none)').matches) hold(held === li ? null : li);
          if (rail.scrollWidth <= rail.clientWidth + 4) return;
          rail.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - rail.clientWidth / 2, behavior: 'smooth' });
        });
      });
      if (line) listen(line, 'pointerleave', (e) => { if ((e as PointerEvent).pointerType === 'mouse') hold(null); });
      listen(pane, 'pt-reset', () => hold(null));
      sync();
      new ResizeObserver(() => { sync(); focusOn(pane, held, false); }).observe(rail);
    });
    const want = new URLSearchParams(location.search).get('p');
    select(tabs.find((t) => t.dataset.pt === want) || tabs[0]);
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      seen = true;
      io.disconnect();
      draw(panelOf(tabs.find((b) => b.getAttribute('aria-selected') === 'true') || tabs[0]));
    }, { threshold: 0 });
    io.observe(box);
    listen(window, 'resize', place);
    document.fonts?.ready.then(place);
    disposers.push(() => io.disconnect());
  });

  /* Phone tab bar steps aside while the reader scrolls down, and comes back on any scroll up or near
     the end of the page. */
  {
    const bar = document.querySelector<HTMLElement>('.tabbar');
    if (bar) {
      let lastY = window.scrollY, raf = 0;
      const check = () => {
        raf = 0;
        const y = window.scrollY;
        const dy = y - lastY;
        const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 140;
        if (y < 160 || nearEnd || dy < -6) bar.classList.remove('tb-hide');
        else if (dy > 10) bar.classList.add('tb-hide');
        if (Math.abs(dy) > 6) lastY = y;
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
      window.addEventListener('scroll', onScroll, { passive: true });
      disposers.push(() => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); bar.classList.remove('tb-hide'); });
    }
  }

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
      links.forEach((a) => a.classList.toggle('on', a === cur));
      if (cur && strip && strip.scrollWidth > strip.clientWidth) {
        const el = cur as HTMLElement;
        strip.scrollTo({ left: el.offsetLeft - (strip.clientWidth - el.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      }
    };
    listen(window, 'scroll', spy, { passive: true });
    spy();
  });

  /* The compact navigation uses the same sheet on phones and tablets. */
  const menuBtns = all<HTMLButtonElement>('.menu-btn, .tab-menu');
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
      if (nav.classList.contains('open') && !t.closest('.nav, .menu-btn, .tab-menu')) setOpen(false);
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
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          groups.get(en.target)?.forEach((el) => el.classList.add('in'));
          io.unobserve(en.target);
        }),
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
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
  const counters = all('[data-count]');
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
  disposers.push(initMagnetic(reduce, finePointer));
  disposers.push(initSheets(reduce));
  disposers.push(initTilt(reduce, finePointer));
  disposers.push(initEnquiryForm());

  const year = document.getElementById('yr');
  if (year) year.textContent = String(new Date().getFullYear());

  return () => disposers.splice(0).reverse().forEach((d) => d());
}
