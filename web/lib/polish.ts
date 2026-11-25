/**
 * Scroll polish: dark sections rise in as stacked sheets with soft corners, and cards tilt in 3D
 * toward the pointer. Plain DOM code; both are skipped for reduced motion, and the tilt for touch.
 */
type Cleanup = () => void;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** A dark section slides up over the one before it, its top corners rounded until it fills the screen. */
export function initSheets(reduce: boolean): Cleanup {
  if (reduce) return () => {};
  const sheets = Array.from(document.querySelectorAll<HTMLElement>('.section.navy')).filter((el) => {
    const prev = el.previousElementSibling;
    return !!prev && prev.matches('.section:not(.navy), .section.tint');
  });
  if (!sheets.length) return () => {};

  const near = new Set<HTMLElement>();
  let ticking = false;
  const paint = () => {
    ticking = false;
    const vh = window.innerHeight;
    near.forEach((el) => {
      const t = clamp(el.getBoundingClientRect().top / (vh * 0.85), 0, 1);
      el.style.setProperty('--cr', `${(t * t * (3 - 2 * t)).toFixed(3)}`);
    });
  };
  const request = () => { if (near.size && !ticking) { ticking = true; requestAnimationFrame(paint); } };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? near.add(e.target as HTMLElement) : near.delete(e.target as HTMLElement)));
    request();
  }, { rootMargin: '10% 0px 0px 0px' });
  sheets.forEach((el) => { el.classList.add('sheet'); io.observe(el); });
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  return () => {
    io.disconnect();
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
    sheets.forEach((el) => { el.classList.remove('sheet'); el.style.removeProperty('--cr'); });
  };
}

/** Cards lean toward the pointer in 3D and settle flat when it leaves. */
export function initTilt(reduce: boolean, finePointer: boolean): Cleanup {
  if (reduce || !finePointer) return () => {};
  const off: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>('.pcard, .fig-card, .ally, .who-card, .press-card').forEach((el) => {
    el.classList.add('tilt');
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width, 0, 1) - 0.5;
      const y = clamp((e.clientY - r.top) / r.height, 0, 1) - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
    };
    const leave = () => { el.style.transform = ''; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    off.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.classList.remove('tilt');
      el.style.transform = '';
    });
  });
  return () => off.forEach((f) => f());
}

/**
 * The farm accordion: one photograph opens at a time, on hover, focus, tap, or by itself every few
 * seconds while nobody is interacting. Images are decoded before they fade in, and only opacity and
 * the grid sizes animate, so nothing blurs or re-renders while it moves.
 */
export function initReel(reduce: boolean): Cleanup {
  const reel = document.querySelector<HTMLElement>('[data-reel]');
  if (!reel) return () => {};
  const row = reel.querySelector<HTMLElement>('.fx-row');
  const panels = Array.from(reel.querySelectorAll<HTMLButtonElement>('.fx-p'));
  const counter = reel.querySelector<HTMLElement>('[data-fx-count]');
  const bar = reel.querySelector<HTMLElement>('.fx-bar i');
  if (!row || !panels.length) return () => {};
  const off: Cleanup[] = [];

  /* images: decoded first, then faded in over a flat colour, never a blurred placeholder */
  const show = (p: HTMLElement) => p.classList.add('ld');
  const load = (p: HTMLButtonElement) => {
    const img = p.querySelector<HTMLImageElement>('img');
    if (!img) return show(p);
    img.loading = 'eager';
    const done = () => (img.decode ? img.decode().then(() => show(p), () => show(p)) : show(p));
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', () => show(p), { once: true }); }
  };
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { panels.forEach(load); near.disconnect(); } }, { rootMargin: '1200px 0px' });
  near.observe(reel);
  const failsafe = window.setTimeout(() => panels.forEach(show), 6000);
  off.push(() => { near.disconnect(); clearTimeout(failsafe); });

  let active = 0;
  const set = (i: number) => {
    active = (i + panels.length) % panels.length;
    const sizes = panels.map((_, k) => (k === active ? '5fr' : '1fr')).join(' ');
    row.style.setProperty('--fx-cols', sizes);
    row.style.setProperty('--fx-rows', sizes);
    panels.forEach((p, k) => p.setAttribute('aria-expanded', String(k === active)));
    if (counter) counter.textContent = String(active + 1).padStart(2, '0');
    if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
  };
  reel.classList.add('live');
  set(0);

  panels.forEach((p, i) => {
    const hover = (e: PointerEvent) => { if (e.pointerType === 'mouse') set(i); };
    const focus = () => set(i);
    const click = () => set(i);
    p.addEventListener('pointerenter', hover);
    p.addEventListener('focus', focus);
    p.addEventListener('click', click);
    off.push(() => { p.removeEventListener('pointerenter', hover); p.removeEventListener('focus', focus); p.removeEventListener('click', click); });
  });

  /* the reel turns by itself while it is in view and untouched */
  if (!reduce) {
    let visible = false, held = false, timer = 0;
    const tick = () => { if (visible && !held && !document.hidden) set(active + 1); };
    const run = () => { clearInterval(timer); timer = window.setInterval(tick, 4600); reel.classList.add('auto'); };
    const hold = () => { held = true; reel.classList.remove('auto'); };
    const release = () => { held = false; run(); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.35 });
    io.observe(reel);
    row.addEventListener('pointerenter', hold);
    row.addEventListener('pointerleave', release);
    row.addEventListener('focusin', hold);
    row.addEventListener('focusout', release);
    run();
    off.push(() => {
      clearInterval(timer); io.disconnect();
      row.removeEventListener('pointerenter', hold); row.removeEventListener('pointerleave', release);
      row.removeEventListener('focusin', hold); row.removeEventListener('focusout', release);
    });
  }
  return () => { off.forEach((f) => f()); reel.classList.remove('live', 'auto'); row.style.removeProperty('--fx-cols'); row.style.removeProperty('--fx-rows'); };
}

/** A soft light moves across the large footer wordmark with the pointer. */
export function initFooterLight(reduce: boolean, finePointer: boolean): Cleanup {
  const footer = document.querySelector<HTMLElement>('.site-footer.ft');
  const giant = footer?.querySelector<HTMLElement>('.ft-giant');
  if (!footer || !giant || reduce || !finePointer) return () => {};
  const move = (e: PointerEvent) => {
    const r = giant.getBoundingClientRect();
    giant.style.setProperty('--lx', `${e.clientX - r.left}px`);
    giant.style.setProperty('--ly', `${e.clientY - r.top}px`);
  };
  footer.addEventListener('pointermove', move);
  return () => footer.removeEventListener('pointermove', move);
}
