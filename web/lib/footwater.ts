/**
 * The footer mark under live water. A wave simulation runs on the graphics card across the whole band: the lettering
 * fills with deep blue water lit by moving caustics, the drop-and-leaves icon sits crisp in its white disc, and light
 * plays on the surface around them. The mark is always shown whole; only the surrounding water fades at the edges.
 * A drop falls in when the mark comes into view, the pointer stirs the water, and soft drops keep it alive. Without
 * the graphics card, or for reduced motion, the drawn mark underneath stays as it is.
 */
import { asset } from './site';

const TW = 2400, TH = 720; /* the texture: the mark with room around it, so no edge ever touches it */
const VQ = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const SIM = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D s;uniform vec2 px;uniform vec4 drop;
void main(){vec4 c=texture(s,v);float n=(texture(s,v+vec2(px.x,0)).r+texture(s,v-vec2(px.x,0)).r+texture(s,v+vec2(0,px.y)).r+texture(s,v-vec2(0,px.y)).r)*.5-c.g;n*=.991;
 vec2 d=(v-drop.xy)*vec2(px.y/px.x,1.);float r=length(d);n+=drop.w*exp(-r*r/(drop.z*drop.z));o=vec4(n,c.r,0,1);}`;
const SHOW = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D s,L;uniform vec2 px;uniform float t,rev;
float H(vec2 p){return texture(s,p).r;}
void main(){float h=H(v);vec2 g=vec2(H(v+vec2(px.x,0))-H(v-vec2(px.x,0)),H(v+vec2(0,px.y))-H(v-vec2(0,px.y)));
 vec3 N=normalize(vec3(-g*6.,1.));
 vec4 l0=texture(L,vec2(v.x,1.-v.y));float icon=step(.012,l0.r+l0.g+l0.b)*step(.5,l0.a);
 vec2 uv=v+N.xy*mix(.016,.0035,icon);vec4 l=texture(L,vec2(uv.x,1.-uv.y));float ic=step(.012,l.r+l.g+l.b);
 float lap=-(H(v+vec2(px.x,0))+H(v-vec2(px.x,0))+H(v+vec2(0,px.y))+H(v-vec2(0,px.y))-4.*h);float c=clamp(lap*11.,0.,1.);
 vec3 Ld=normalize(vec3(-.35,.55,.76));float sp=pow(max(dot(reflect(-Ld,N),vec3(0,0,1)),0.),80.);
 /* the lettering: deep water, brighter towards the surface, with caustic light moving through it */
 float y=smoothstep(.12,.92,v.y+N.y*.45);vec3 ink=mix(vec3(.06,.30,.70),vec3(.42,.78,1.),y);
 ink+=vec3(.55,.85,1.)*c*.55+vec3(.9,.97,1.)*sp*.8;
 /* the icon: its own colours, only a glint of the water on top */
 vec3 icc=l.rgb+vec3(1.)*sp*.35;
 vec3 logo=mix(ink,icc,ic);float la=l.a;
 /* the water across the band: caustics and glints, fading out towards the edges of the band */
 float e=smoothstep(0.,.10,v.x)*smoothstep(1.,.90,v.x)*smoothstep(0.,.18,v.y)*smoothstep(1.,.82,v.y);
 float wa=clamp(c*.30+sp*.45+abs(h)*.6,0.,.55)*e;vec3 wc=vec3(.50,.78,1.);
 vec3 col=logo*la+wc*wa*(1.-la);float a=max(la,wa);
 float k=clamp(rev*1.2,0.,1.);o=vec4(col*k,a*k);}`;

export function initFootWater(reduce: boolean): () => void {
  const host = document.querySelector<HTMLElement>('.ft-giant');
  if (!host || reduce) return () => {};
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return () => {};
  const sh = (ty: number, src: string) => { const x = gl.createShader(ty)!; gl.shaderSource(x, src); gl.compileShader(x); return x; };
  const prog = (f: string) => { const p = gl.createProgram()!; gl.attachShader(p, sh(gl.VERTEX_SHADER, VQ)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null; };
  const ps = prog(SIM), pv = prog(SHOW);
  if (!ps || !pv) return () => {};
  gl.bindVertexArray(gl.createVertexArray());
  const SW = 480, SH = 144;
  const tex = () => { const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, SW, SH, 0, gl.RGBA, gl.HALF_FLOAT, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer()!; gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f }; };
  let A = tex(), B = tex();
  const logo = gl.createTexture()!;
  const drops: number[][] = [];
  let ready = false, dead = false, raf = 0, seen = false, rev = 0, t0 = 0, introDone = false, lastPoke = 0;
  const poke = (t: number) => { lastPoke = t; };
  /* where the icon's centre falls in the texture, for the first drop */
  const IX = (120 + 1584 + 84 + 236) / TW, IY = 1 - 360 / TH;

  /* the mark drawn once to a texture: lettering in alpha, the icon in colour (a flag in blue marks dark icon pixels) */
  const draw = async () => {
    const [type, icon] = await Promise.all(['/assets/img/oribi-type.png', '/assets/img/oribi-icon.png'].map((u) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = asset(u); })));
    const c = document.createElement('canvas'); c.width = TW; c.height = TH; const x = c.getContext('2d')!;
    x.drawImage(type, 120, 120, 1584, 478);
    const flag = document.createElement('canvas'); flag.width = TW; flag.height = TH; const y = flag.getContext('2d')!;
    const cx = 120 + 1584 + 84 + 236, cy = 360;
    y.fillStyle = '#fff'; y.beginPath(); y.arc(cx, cy, 236, 0, Math.PI * 2); y.fill(); y.globalCompositeOperation = 'source-atop'; y.drawImage(icon, cx - 236, cy - 236, 472, 472);
    const a = x.getImageData(0, 0, TW, TH), b = y.getImageData(0, 0, TW, TH);
    for (let i = 0; i < a.data.length; i += 4) {
      const ia = b.data[i + 3];
      if (ia > 0) { a.data[i] = b.data[i]; a.data[i + 1] = b.data[i + 1]; a.data[i + 2] = Math.max(b.data[i + 2], b.data[i] + b.data[i + 1] + b.data[i + 2] < 8 ? 8 : 0); a.data[i + 3] = ia; }
      else { a.data[i] = 0; a.data[i + 1] = 0; a.data[i + 2] = 0; }
    }
    gl.bindTexture(gl.TEXTURE_2D, logo); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, new ImageData(a.data, TW, TH)); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    ready = true; host.classList.add('wet'); size(); wake();
  };
  /* the canvas is wider than the drawn mark by the texture's margins, so the mark lands where the drawn one was */
  const size = () => { const r = host.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); const w = r.width * 2400 / 2180; canvas.width = Math.round(w * d); canvas.height = Math.round(w * d * TH / TW); };
  const U = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
  const step = (d: number[] | null) => {
    gl.useProgram(ps); gl.bindFramebuffer(gl.FRAMEBUFFER, B.f); gl.viewport(0, 0, SW, SH); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t); gl.uniform1i(U(ps, 's'), 0); gl.uniform2f(U(ps, 'px'), 1 / SW, 1 / SH); gl.uniform4f(U(ps, 'drop'), d ? d[0] : -9, d ? d[1] : -9, d ? d[2] : .01, d ? d[3] : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); [A, B] = [B, A];
  };
  const frame = (now: number) => {
    raf = 0; if (dead || !ready || !seen) return;
    if (!t0) t0 = now; const t = (now - t0) / 1000;
    rev = Math.min(1, rev + 0.015);
    if (!introDone && t > 0.3) { introDone = true; poke(t); drops.push([IX, IY, .06, .38], [IX, IY, .024, -.22]); }
    if (drops.length) lastPoke = t;
    /* nothing moves by default: once the water has settled, drawing stops until the next scroll-in or touch */
    if (introDone && t - lastPoke > 6) { raf = 0; t0 = 0; lastPoke = -1; return; }
    for (let k = 0; k < 2; k++) step(drops.shift() ?? null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(pv); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t); gl.uniform1i(U(pv, 's'), 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, logo); gl.uniform1i(U(pv, 'L'), 1); gl.uniform2f(U(pv, 'px'), 1 / SW, 1 / SH); gl.uniform1f(U(pv, 't'), t); gl.uniform1f(U(pv, 'rev'), rev);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && ready && seen && !dead) raf = requestAnimationFrame(frame); };
  let lastP = 0;
  const move = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height; const n = performance.now();
    if (x < 0 || x > 1 || y < 0 || y > 1 || n - lastP < 40) return; lastP = n; drops.push([x, y, .02, .07]); wake();
  };
  const tap = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); drops.push([(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height, .035, .3]); wake(); };
  canvas.className = 'fw-canvas'; canvas.setAttribute('aria-hidden', 'true'); host.appendChild(canvas);
  host.addEventListener('pointermove', move); host.addEventListener('pointerdown', tap);
  /* each time the mark scrolls into view, one soft drop falls on the icon */
  const io = new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !ready) draw().catch(() => {}); if (seen && !was && ready && introDone) { drops.push([IX, IY, .06, .3]); } wake(); }, { threshold: 0.35 });
  io.observe(host);
  const ro = new ResizeObserver(() => { if (ready) size(); }); ro.observe(host);
  return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerdown', tap); canvas.remove(); host.classList.remove('wet'); };
}
