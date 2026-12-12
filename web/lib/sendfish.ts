/**
 * A sent enquiry is carried off by a fish. Water wells up along the bottom of the section, drawn flat but lit and layered
 * so it reads as a deep tank; a tilapia swims in from the left, takes the letter, turns through the depth of the water and
 * leaves the frame with it. `carry: false` is used when the visitor still has to press send in their own email app: the
 * fish arrives with the letter and waits with it, so nothing claims the message has gone.
 */
import { asset } from './site';

let sheet: HTMLImageElement | null = null;
const sprite = () => { if (!sheet) { sheet = new Image(); sheet.src = asset('/assets/img/tilapia-swim.webp'); } return sheet; };
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function sendFish(form: HTMLElement, carry = true): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const section = form.closest<HTMLElement>('section');
  if (!section) return;
  sprite();
  section.querySelector('.sf')?.remove();
  const box = document.createElement('div');
  box.className = 'sf';
  box.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  box.appendChild(canvas);
  box.style.marginBottom = `-${getComputedStyle(section).paddingBottom}`;
  section.appendChild(box);
  const ctx = canvas.getContext('2d');
  if (!ctx) { box.remove(); return; }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = section.clientWidth, H = clamp(window.innerHeight * 0.4, 220, 340);
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
  ctx.scale(dpr, dpr);

  const END = carry ? 6.2 : 7.4;
  const bubbles = Array.from({ length: 34 }, (_, i) => ({ x: ((i * 0.618) % 1) * W, y: ((i * 0.377) % 1), r: 1 + (i % 5) * 0.7, s: 0.25 + (i % 7) * 0.07 }));
  const motes = Array.from({ length: 90 }, (_, i) => ({ x: ((i * 0.7548) % 1) * W, y: ((i * 0.5698) % 1), r: 0.8 + (i % 3) * 0.5, s: 0.4 + (i % 5) * 0.15 }));
  /* the caustic net, drawn once: bright where three crossing wave fronts focus the light */
  const caus = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); if (!x) return null;
    const im = x.createImageData(256, 256);
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
      const u = (i / 256) * Math.PI * 2, v = (j / 256) * Math.PI * 2;
      const f = Math.cos(u * 3 + Math.sin(v * 2) * 1.3) + Math.cos(v * 3 + Math.sin(u * 2) * 1.2) + Math.cos((u + v) * 2 + Math.sin(u - v) * 1.4);
      const k = Math.pow(Math.max(0, 1 - Math.abs(f) / 1.1), 6);
      const o = (j * 256 + i) * 4; im.data[o] = 190; im.data[o + 1] = 235; im.data[o + 2] = 255; im.data[o + 3] = Math.round(k * 255);
    }
    x.putImageData(im, 0, 0); return c;
  })();

  const surface = (x: number, t: number, layer: number) => Math.sin(x * 0.011 + t * (1.5 - layer * 0.3) + layer * 2) * (7 - layer * 1.4) + Math.sin(x * 0.027 - t * 1.9 + layer) * (3.4 - layer * 0.6);

  const water = (t: number, up: number) => {
    const top = H - up * H * 0.62;
    /* the surface seen slightly from above: back edges lighter, front edge a bright lip */
    for (let l = 2; l >= 0; l--) {
      const y0 = top - l * 15 * up;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 8) ctx.lineTo(x, y0 + surface(x, t, l));
      ctx.lineTo(W, H); ctx.closePath();
      const g = ctx.createLinearGradient(0, y0, 0, H);
      if (l === 0) { g.addColorStop(0, 'rgba(151, 151, 151,.78)'); g.addColorStop(0.18, 'rgba(66, 66, 66,.86)'); g.addColorStop(0.6, 'rgba(38, 38, 38,.93)'); g.addColorStop(1, 'rgba(16, 16, 16,.98)'); }
      else { g.addColorStop(0, `rgba(190,228,248,${0.55 - l * 0.12})`); g.addColorStop(0.3, `rgba(120,190,232,${0.34 - l * 0.08})`); g.addColorStop(1, 'rgba(67, 67, 67,.1)'); }
      ctx.fillStyle = g;
      ctx.fill();
      if (l === 0) { ctx.strokeStyle = 'rgba(246, 246, 246,.9)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 0; x <= W; x += 8) { const y = y0 + surface(x, t, 0); if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); }
    }
    /* shafts of light */
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.filter = 'blur(12px)';
    for (let i = 0; i < 7; i++) {
      const x = ((i + 0.5) / 7) * W + Math.sin(t * 0.5 + i) * 34, w = 40 + (i % 3) * 26;
      const g = ctx.createLinearGradient(0, top, 0, H);
      g.addColorStop(0, `rgba(170,225,255,${0.13 * up})`); g.addColorStop(1, 'rgba(215, 215, 215,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(x - w * 0.4, top + 6); ctx.lineTo(x + w * 0.4, top + 6); ctx.lineTo(x + w * 1.1 - 60, H); ctx.lineTo(x - w * 0.6 - 60, H); ctx.fill();
    }
    ctx.restore();
    /* caustics: two layers of the light net, drifting at different speeds, strongest just under the surface */
    if (caus) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 8) ctx.lineTo(x, top + surface(x, t, 0) + 4); ctx.lineTo(W, H); ctx.closePath(); ctx.clip();
      const fade = ctx.createLinearGradient(0, top, 0, H); fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,1)');
      for (const [sp, a, sc] of [[14, 0.16, 1], [-9, 0.11, 1.6]] as const) {
        ctx.globalAlpha = a * up; ctx.save(); ctx.translate((t * sp) % (256 * sc), top); ctx.scale(sc, sc);
        ctx.fillStyle = ctx.createPattern(caus, 'repeat')!; ctx.fillRect(-256, 0, W / sc + 512, (H - top) / sc); ctx.restore();
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = fade; ctx.globalAlpha = 0.0; ctx.restore();
    }
    /* fine particles suspended in the water */
    ctx.fillStyle = `rgba(210,235,250,${0.35 * up})`;
    motes.forEach((m) => { const py = top + 14 + (((m.y + t * m.s * 0.02) % 1) * (H - top - 14)); ctx.fillRect(m.x + Math.sin(t * 0.6 + m.x) * 6, py, m.r, m.r); });
    /* bubbles: a thin rim, a clear middle and a highlight */
    bubbles.forEach((b) => {
      const y = ((b.y - t * b.s * 0.22) % 1 + 1) % 1;
      const py = top + 22 + y * (H - top), px = b.x + Math.sin(t * 2 + b.x) * 5;
      ctx.beginPath(); ctx.arc(px, py, b.r + 0.6, 0, 7);
      ctx.strokeStyle = `rgba(225,246,255,${0.5 * up})`; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.fillStyle = `rgba(200,235,255,${0.12 * up})`; ctx.fill();
      ctx.beginPath(); ctx.arc(px - b.r * 0.35, py - b.r * 0.35, Math.max(0.6, b.r * 0.32), 0, 7); ctx.fillStyle = `rgba(255,255,255,${0.75 * up})`; ctx.fill();
    });
    return top;
  };

  /* the fish: the same rendered tilapia as the journey, in a 16-frame swim cycle; turning towards the viewer narrows it */
  const img = sprite();
  const fishSprite = (x: number, y: number, scale: number, turn: number, pitch: number, t: number, speed: number) => {
    const fw = 640, fh = 447, f = Math.floor(((t * speed) / 6.2832) * 16) % 16, w = 290 * scale, h = w * fh / fw, side = Math.max(0.22, Math.abs(Math.cos(turn)));
    ctx.save(); ctx.translate(x, y); ctx.rotate(pitch); ctx.scale(side, 1);
    ctx.shadowColor = 'rgba(12, 12, 12, 0.35)'; ctx.shadowBlur = 18 * scale; ctx.shadowOffsetY = 14 * scale;
    ctx.drawImage(img, (f % 4) * fw, Math.floor(f / 4) * fh, fw, fh, -w / 2, -h / 2, w, h); ctx.restore();
    const c = Math.cos(pitch), s = Math.sin(pitch), mx = w * 0.46 * side;
    return { x: x + mx * c, y: y + mx * s + h * 0.02 };
  };
  /* drawn fish, kept for the moment before the picture has loaded: a bending body built from a spine, shaded back to belly */
  const fish = (x: number, y: number, scale: number, turn: number, pitch: number, t: number, speed: number) => {
    const L = 150 * scale, n = 30, side = Math.cos(turn) || 0.001;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(pitch); ctx.scale(side, 1);
    const spine = (k: number) => Math.sin(t * speed - k * 3.6) * (0.012 + k * k * 0.16) * L;
    const half = (k: number) => (k < 0.36 ? 0.03 + 0.205 * Math.sin((Math.PI / 2) * (k / 0.36)) ** 0.75 : 0.235 - 0.185 * smooth(0.36, 0.9, k)) * L;
    const px = (k: number) => (0.5 - k) * L * 1.08;
    const topE: [number, number][] = [], botE: [number, number][] = [];
    for (let i = 0; i <= n; i++) { const k = (i / n) * 0.88, s = spine(k); topE.push([px(k), s * 0.35 - half(k)]); botE.push([px(k), s * 0.35 + half(k) * 0.92]); }
    const tail = spine(1);
    ctx.fillStyle = 'rgba(250,150,96,.88)';
    ctx.beginPath(); ctx.moveTo(px(0.85), spine(0.85) * 0.35 - half(0.85) * 0.8);
    ctx.quadraticCurveTo(px(0.96), tail * 0.3 - L * 0.06, px(1.1), tail * 0.6 - L * 0.17);
    ctx.quadraticCurveTo(px(1.02), tail * 0.5, px(1.1), tail * 0.6 + L * 0.17);
    ctx.quadraticCurveTo(px(0.96), tail * 0.3 + L * 0.06, px(0.85), spine(0.85) * 0.35 + half(0.85) * 0.8); ctx.fill();
    ctx.fillStyle = 'rgba(246,138,84,.86)';
    ctx.beginPath(); ctx.moveTo(px(0.2), topE[7][1] + 4);
    for (let i = 7; i <= 24; i++) { const f = (i - 7) / 17; ctx.lineTo(topE[i][0] - L * 0.03, topE[i][1] - L * 0.075 * Math.sin(Math.PI * (0.2 + f * 0.75)) * (1 + 0.1 * (i % 2))); }
    ctx.lineTo(topE[24][0], topE[24][1] + 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(px(0.56), botE[19][1] - 3); ctx.quadraticCurveTo(px(0.7), botE[22][1] + L * 0.14, px(0.8), botE[25][1] + L * 0.03); ctx.lineTo(px(0.78), botE[25][1] - 3); ctx.fill();
    ctx.beginPath();
    topE.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
    botE.slice().reverse().forEach(([a, b]) => ctx.lineTo(a, b));
    ctx.closePath();
    const g = ctx.createLinearGradient(0, -L * 0.24, 0, L * 0.22);
    g.addColorStop(0, '#c8502a'); g.addColorStop(0.3, '#ee7a45'); g.addColorStop(0.62, '#f8b48c'); g.addColorStop(1, '#f2f2f2');
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.strokeStyle = 'rgba(160,52,20,.20)'; ctx.lineWidth = 1;
    for (let r = -5; r <= 5; r++) for (let c = 5; c < 22; c++) { const k = (c / n) * 0.88 + (r & 1 ? 0.014 : 0); ctx.beginPath(); ctx.arc(px(k), spine(k) * 0.35 + r * L * 0.034, L * 0.022, 1.9, 4.4); ctx.stroke(); }
    const hl = ctx.createLinearGradient(0, -L * 0.2, 0, -L * 0.02);
    hl.addColorStop(0, 'rgba(255,255,255,0)'); hl.addColorStop(0.5, 'rgba(255,255,255,.34)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hl; ctx.fillRect(-L, -L * 0.2, L * 2, L * 0.18);
    ctx.restore();
    ctx.strokeStyle = 'rgba(140,46,18,.5)'; ctx.lineWidth = 1.6 * scale;
    ctx.beginPath(); ctx.arc(px(0.1), spine(0.1) * 0.35 + L * 0.01, L * 0.115, 2.2, 4.1); ctx.stroke();
    ctx.fillStyle = 'rgba(250,164,112,.95)';
    const fl = Math.sin(t * speed * 0.8) * 0.35;
    ctx.save(); ctx.translate(px(0.31), L * 0.05); ctx.rotate(0.5 + fl); ctx.beginPath(); ctx.ellipse(-L * 0.07, 0, L * 0.085, L * 0.036, 0, 0, 7); ctx.fill(); ctx.restore();
    const ex = px(0.115), ey = spine(0.1) * 0.35 - L * 0.035;
    ctx.fillStyle = '#f3f3f3'; ctx.beginPath(); ctx.arc(ex, ey, L * 0.03, 0, 7); ctx.fill();
    ctx.fillStyle = '#15161a'; ctx.beginPath(); ctx.arc(ex + L * 0.004, ey, L * 0.018, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + L * 0.011, ey - L * 0.009, L * 0.006, 0, 7); ctx.fill();
    ctx.restore();
    const c = Math.cos(pitch), s = Math.sin(pitch), mx = px(0) * side;
    return { x: x + mx * c, y: y + mx * s };
  };

  const letter = (x: number, y: number, s: number, r: number, a: number) => {
    if (a <= 0) return;
    const w = 64 * s, h = 42 * s;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(r);
    /* an envelope: cream paper, folded flaps with their own shading, an Oribi wax seal, a stamp and a postmark */
    const L = -w / 2, T = -h / 2, R = w / 2, B = h / 2, rr = 2 * s;
    const body = () => { ctx.beginPath(); ctx.moveTo(L + rr, T); ctx.lineTo(R - rr, T); ctx.quadraticCurveTo(R, T, R, T + rr); ctx.lineTo(R, B - rr); ctx.quadraticCurveTo(R, B, R - rr, B); ctx.lineTo(L + rr, B); ctx.quadraticCurveTo(L, B, L, B - rr); ctx.lineTo(L, T + rr); ctx.quadraticCurveTo(L, T, L + rr, T); ctx.closePath(); };
    ctx.shadowColor = 'rgba(11, 11, 11,.45)'; ctx.shadowBlur = 16 * s; ctx.shadowOffsetY = 7 * s;
    const paper = ctx.createLinearGradient(0, T, 0, B); paper.addColorStop(0, '#f6f6f6'); paper.addColorStop(1, '#e6e6e6');
    body(); ctx.fillStyle = paper; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.save(); body(); ctx.clip();
    /* side flaps, then the bottom flap over them */
    ctx.fillStyle = 'rgba(99, 99, 99,.10)'; ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(-w * 0.04, h * 0.06); ctx.lineTo(L, B); ctx.fill();
    ctx.beginPath(); ctx.moveTo(R, T); ctx.lineTo(w * 0.04, h * 0.06); ctx.lineTo(R, B); ctx.fill();
    const bf = ctx.createLinearGradient(0, 0, 0, B); bf.addColorStop(0, '#eaeaea'); bf.addColorStop(1, '#dcdcdc');
    ctx.fillStyle = bf; ctx.beginPath(); ctx.moveTo(L, B); ctx.lineTo(0, -h * 0.02); ctx.lineTo(R, B); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(110,88,52,.22)'; ctx.lineWidth = 0.8 * s; ctx.stroke();
    /* the top flap, closed, casting a soft shadow */
    ctx.shadowColor = 'rgba(70,52,24,.28)'; ctx.shadowBlur = 4 * s; ctx.shadowOffsetY = 1.5 * s;
    const tf = ctx.createLinearGradient(0, T, 0, h * 0.14); tf.addColorStop(0, '#f9f9f9'); tf.addColorStop(1, '#e8e8e8');
    ctx.fillStyle = tf; ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(0, h * 0.14); ctx.lineTo(R, T); ctx.closePath(); ctx.fill();
    ctx.shadowColor = 'transparent';
    /* a stamp with perforated edges and the drop, and a wavy postmark */
    const sx = R - 13 * s, sy = T + 4 * s, sw = 9 * s, shh = 11 * s;
    ctx.fillStyle = '#fff'; ctx.fillRect(sx - 1 * s, sy - 1 * s, sw + 2 * s, shh + 2 * s);
    ctx.fillStyle = '#7f7f7f'; ctx.fillRect(sx, sy, sw, shh);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(sx + sw / 2, sy + 2 * s); ctx.quadraticCurveTo(sx + sw * 0.85, sy + shh * 0.6, sx + sw / 2, sy + shh - 2 * s); ctx.quadraticCurveTo(sx + sw * 0.15, sy + shh * 0.6, sx + sw / 2, sy + 2 * s); ctx.fill();
    ctx.strokeStyle = 'rgba(38, 38, 38,.35)'; ctx.lineWidth = 0.7 * s;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let q = 0; q <= 10; q++) { const xx = sx - 10 * s + q * 1.6 * s, yy = sy + 3 * s + k * 2.6 * s + Math.sin(q * 1.3) * 0.7 * s; if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); }
    /* underwater, the paper takes a little of the blue */
    ctx.fillStyle = 'rgba(67, 67, 67,.07)'; ctx.fillRect(L, T, w, h);
    ctx.restore();
    /* the wax seal */
    const cx0 = 0, cy0 = h * 0.12, sr = 5.6 * s;
    ctx.shadowColor = 'rgba(20,40,10,.4)'; ctx.shadowBlur = 3 * s; ctx.shadowOffsetY = 1 * s;
    const wax = ctx.createRadialGradient(cx0 - sr * 0.35, cy0 - sr * 0.4, sr * 0.1, cx0, cy0, sr * 1.1); wax.addColorStop(0, '#9bd65a'); wax.addColorStop(0.55, '#5fa52a'); wax.addColorStop(1, '#3d7a18');
    ctx.fillStyle = wax; ctx.beginPath(); for (let q = 0; q < 14; q++) { const an = (q / 14) * Math.PI * 2, rad = sr * (1 + 0.08 * Math.sin(q * 2.7)); ctx.lineTo(cx0 + Math.cos(an) * rad, cy0 + Math.sin(an) * rad); } ctx.closePath(); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 0.9 * s; ctx.beginPath(); ctx.moveTo(cx0, cy0 - sr * 0.55); ctx.quadraticCurveTo(cx0 + sr * 0.5, cy0 + sr * 0.15, cx0, cy0 + sr * 0.5); ctx.quadraticCurveTo(cx0 - sr * 0.5, cy0 + sr * 0.15, cx0, cy0 - sr * 0.55); ctx.stroke();
    ctx.strokeStyle = 'rgba(110,88,52,.25)'; ctx.lineWidth = 0.8 * s; body(); ctx.stroke();
    ctx.restore();
  };

  let t0 = 0;
  const from = form.getBoundingClientRect(), sec = section.getBoundingClientRect();
  const lx = clamp(from.left - sec.left + from.width / 2, 60, W - 60);
  const frame = (now: number) => {
    if (!box.isConnected) return;
    if (!t0) t0 = now;
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    const up = smooth(0, 1.0, t) * (1 - smooth(END - 1.1, END - 0.1, t));
    const top = water(t, up);
    const deep = top + (H - top) * 0.52;
    const k1 = smooth(0.7, 2.3, t), k2 = smooth(carry ? 2.7 : END - 2.3, carry ? 5.0 : END - 0.5, t);
    const s = clamp(W / 1200, 0.62, 1.12);
    const meet = lx - 70 * s;
    let x: number, y: number, turn = 0, size = s, pitch = 0;
    if (k2 <= 0) {
      x = lerp(-180, meet, k1); y = deep + Math.sin(t * 2.1) * 9 + (1 - k1) * 34;
      size = s * lerp(0.6, 1, k1); pitch = Math.cos(t * 2.1) * 0.06 - (1 - k1) * 0.12; turn = (1 - k1) * 0.5;
      if (!carry) x += Math.sin(t * 0.9) * 16 * k1;
    } else {
      /* a wide turn towards the viewer, then away and out */
      const a = smooth(0, 0.42, k2);
      x = lerp(meet, W + 260, k2 * k2 * 0.65 + k2 * 0.35);
      y = deep + Math.sin(k2 * Math.PI) * (carry ? -H * 0.2 : 8) + Math.sin(t * 3) * 5;
      size = s * (1 + Math.sin(k2 * Math.PI) * 0.62); turn = Math.sin(a * Math.PI) * 0.75; pitch = -Math.cos(k2 * Math.PI) * 0.26;
    }
    const held = t > 2.25;
    if (!held || (!carry && k2 > 0)) {
      const drop = carry || !held ? smooth(0.5, 1.9, t) : 1;
      const ly = held ? deep : lerp(-40, deep, drop);
      letter(held ? meet + 86 * s : lx + Math.sin(t * 3) * 12 * (1 - drop), ly + Math.sin(t * 2.4) * 4, s * 1.06, Math.sin(t * 2.2) * 0.22, smooth(0.3, 0.6, t) * (held ? 1 - k2 : 1));
    }
    const mouth = img.complete && img.naturalWidth ? fishSprite(x, y, size, turn, pitch, t, k2 > 0 ? 14 : 8) : fish(x, y, size, turn, pitch, t, k2 > 0 ? 12 : 7.5);
    if (held && (carry || k2 <= 0)) letter(mouth.x + 18 * size, mouth.y + 5, size * 1.06, pitch + Math.sin(t * 6) * 0.07, 1);
    /* a veil of water in front, so the fish sits inside it */
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let px = 0; px <= W; px += 10) ctx.lineTo(px, top + (H - top) * 0.6 + Math.sin(px * 0.014 - t * 1.3) * 9);
    ctx.lineTo(W, H); ctx.closePath();
    const v = ctx.createLinearGradient(0, top + (H - top) * 0.5, 0, H);
    v.addColorStop(0, 'rgba(60, 60, 60,.10)'); v.addColorStop(1, 'rgba(21, 21, 21,.66)');
    ctx.fillStyle = v; ctx.globalAlpha = up; ctx.fill(); ctx.globalAlpha = 1;
    if (t < END) requestAnimationFrame(frame); else box.remove();
  };
  requestAnimationFrame(frame);
}
