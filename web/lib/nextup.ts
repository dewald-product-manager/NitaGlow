/**
 * The closing "Next" chapter strip, and magnetic buttons.
 * Progressive enhancement: without script, or with reduced motion, the strip is simply visible and static.
 */
type Cleanup = () => void;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Eases toward a target offset each frame, and stops the loop once it has settled. */
function spring(apply: (x: number, y: number) => void) {
  let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  const tick = () => {
    x += (tx - x) * 0.16;
    y += (ty - y) * 0.16;
    apply(x, y);
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.05) raf = requestAnimationFrame(tick);
    else { raf = 0; x = tx; y = ty; apply(tx, ty); }
  };
  return {
    to(nx: number, ny: number) { tx = nx; ty = ny; if (!raf) raf = requestAnimationFrame(tick); },
    stop() { cancelAnimationFrame(raf); raf = 0; },
  };
}

/** Buttons lean a little toward the pointer when it is over them, then settle back. */
export function initMagnetic(reduce: boolean, finePointer: boolean): Cleanup {
  if (reduce || !finePointer) return () => {};
  const off: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>('.btn').forEach((el) => {
    const s = spring((x, y) => { el.style.translate = x || y ? `${x.toFixed(2)}px ${y.toFixed(2)}px` : ''; });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      s.to(clamp((e.clientX - (r.left + r.width / 2)) * 0.2, -10, 10), clamp((e.clientY - (r.top + r.height / 2)) * 0.28, -8, 8));
    };
    const leave = () => s.to(0, 0);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    off.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      s.stop();
      el.style.translate = '';
    });
  });
  return () => off.forEach((f) => f());
}

export function initNextUp(reduce: boolean, finePointer: boolean): Cleanup {
  const section = document.querySelector<HTMLElement>('[data-nextup]');
  if (!section) return () => {};
  const off: Cleanup[] = [];
  const link = section.querySelector<HTMLElement>('a');
  const title = section.querySelector<HTMLElement>('.nu-title');
  const go = section.querySelector<HTMLElement>('.go');

  /* the title is split into words that rise one after another; the plain text stays for screen readers */
  if (title && !title.dataset.split) {
    title.dataset.split = '1';
    const text = title.textContent ?? '';
    title.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'nu-sr';
    sr.textContent = text;
    const vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    text.split(/\s+/).filter(Boolean).forEach((w, i) => {
      const mask = document.createElement('span');
      mask.className = 'nu-w';
      const inner = document.createElement('span');
      inner.textContent = w;
      inner.style.setProperty('--d', String(i));
      mask.appendChild(inner);
      vis.appendChild(mask);
      vis.appendChild(document.createTextNode(' '));
    });
    title.append(sr, vis);
  }

  if (reduce || !('IntersectionObserver' in window)) {
    section.classList.add('nu-in');
    return () => {};
  }

  const seen = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { section.classList.add('nu-in'); seen.disconnect(); }
  }, { threshold: 0.25 });
  seen.observe(section);
  off.push(() => seen.disconnect());

  /* scroll drives the ring around the arrow and the drift of the big chapter number */
  let visible = false, ticking = false;
  const update = () => {
    ticking = false;
    const r = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh - r.top) / (r.height + vh * 0.35), 0, 1);
    section.style.setProperty('--p', p.toFixed(3));
    section.style.setProperty('--drift', `${((0.5 - p) * 60).toFixed(1)}px`);
  };
  const onScroll = () => { if (visible && !ticking) { ticking = true; requestAnimationFrame(update); } };
  const vis = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) update(); }, { rootMargin: '120px 0px' });
  vis.observe(section);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  off.push(() => {
    vis.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  });

  if (finePointer && link && go) {
    /* the arrow is drawn toward the pointer once it comes near */
    const pull = spring((x, y) => {
      section.style.setProperty('--gx', `${x.toFixed(2)}px`);
      section.style.setProperty('--gy', `${y.toFixed(2)}px`);
    });
    /* the photo follows the pointer with a little lag, and leans into the direction of travel */
    let px = 0, py = 0, tx = 0, ty = 0, rot = 0, raf = 0, active = false;
    const glide = () => {
      const nx = px + (tx - px) * 0.14, ny = py + (ty - py) * 0.14;
      rot += (clamp((nx - px) * 1.4, -12, 12) - rot) * 0.2;
      px = nx; py = ny;
      section.style.setProperty('--px', `${px.toFixed(1)}px`);
      section.style.setProperty('--py', `${py.toFixed(1)}px`);
      section.style.setProperty('--rot', `${rot.toFixed(2)}deg`);
      raf = active || Math.abs(tx - px) + Math.abs(ty - py) > 0.3 ? requestAnimationFrame(glide) : 0;
    };
    const move = (e: PointerEvent) => {
      const sr = section.getBoundingClientRect();
      tx = e.clientX - sr.left + 40;
      ty = e.clientY - sr.top - 30;
      if (!active) { active = true; px = tx; py = ty; section.classList.add('is-peek'); }
      if (!raf) raf = requestAnimationFrame(glide);
      const g = go.getBoundingClientRect();
      const dx = e.clientX - (g.left + g.width / 2), dy = e.clientY - (g.top + g.height / 2);
      if (Math.hypot(dx, dy) < 220) pull.to(dx * 0.22, dy * 0.22);
      else pull.to(0, 0);
    };
    const leave = () => { active = false; section.classList.remove('is-peek'); pull.to(0, 0); };
    link.addEventListener('pointermove', move);
    link.addEventListener('pointerleave', leave);
    off.push(() => {
      link.removeEventListener('pointermove', move);
      link.removeEventListener('pointerleave', leave);
      pull.stop();
      cancelAnimationFrame(raf);
      ['--gx', '--gy', '--px', '--py', '--rot'].forEach((k) => section.style.removeProperty(k));
    });
  }
  return () => off.forEach((f) => f());
}
