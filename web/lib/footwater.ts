/**
 * The footer mark under live water. A small wave simulation runs on the graphics card; the lettering and the drop-and-
 * leaves icon are seen through it, bent by the ripples, with light dancing on the surface. A drop falls in when the
 * mark comes into view, the pointer stirs the water, and now and then a drop lands on its own. Without the graphics
 * card, or for reduced motion, the drawn mark underneath stays as it is.
 */
import { asset } from './site';

const VQ = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const SIM = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D s;uniform vec2 px;uniform vec4 drop;
void main(){vec4 c=texture(s,v);float n=(texture(s,v+vec2(px.x,0)).r+texture(s,v-vec2(px.x,0)).r+texture(s,v+vec2(0,px.y)).r+texture(s,v-vec2(0,px.y)).r)*.5-c.g;n*=.986;
 vec2 d=(v-drop.xy)*vec2(px.y/px.x,1.);float r=length(d);n+=drop.w*exp(-r*r/(drop.z*drop.z));o=vec4(n,c.r,0,1);}`;
const SHOW = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D s,L;uniform vec2 px;uniform float t,rev;uniform vec2 asp;
void main(){float h=texture(s,v).r;vec2 g=vec2(texture(s,v+vec2(px.x,0)).r-texture(s,v-vec2(px.x,0)).r,texture(s,v+vec2(0,px.y)).r-texture(s,v-vec2(0,px.y)).r);
 vec3 N=normalize(vec3(-g*7.,1.));vec2 uv=v+N.xy*.022;vec4 l=texture(L,vec2(uv.x,1.-uv.y));float icon=step(.012,l.r+l.g+l.b);
 float lap=-(texture(s,v+vec2(px.x,0)).r+texture(s,v-vec2(px.x,0)).r+texture(s,v+vec2(0,px.y)).r+texture(s,v-vec2(0,px.y)).r-4.*h);float c=clamp(lap*9.,0.,1.);
 vec3 ink=mix(vec3(.24,.56,.93),vec3(.84,.94,1.),smoothstep(.12,.95,v.y+N.y*.5));ink*=.84+.55*c;
 vec3 Ld=normalize(vec3(-.4,.6,.7));float sp=pow(max(dot(reflect(-Ld,N),vec3(0,0,1)),0.),70.);
 vec3 col=mix(ink,l.rgb,icon)+vec3(.85,.95,1.)*sp*(.6+.6*icon);float a=l.a;
 float halo=clamp(sp*.7+c*.12,0.,.35)*(1.-l.a)*smoothstep(.15,.6,abs(h)*3.);col=col*a+vec3(.45,.75,1.)*halo;a=max(a,halo*.8);
 float e=smoothstep(0.,.04,v.x)*smoothstep(1.,.96,v.x)*smoothstep(0.,.08,v.y)*smoothstep(1.,.92,v.y);a*=e;col*=e;
 o=vec4(col*clamp(rev*1.3,0.,1.),a*clamp(rev*1.3,0.,1.));}`;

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
  const SW = 360, SH = 100;
  const tex = () => { const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, SW, SH, 0, gl.RGBA, gl.HALF_FLOAT, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer()!; gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f }; };
  let A = tex(), B = tex();
  const logo = gl.createTexture()!;
  const drops: number[][] = [];
  let ready = false, dead = false, raf = 0, seen = false, rev = 0, t0 = 0, nextDrop = 2.5, introDone = false;

  /* the mark drawn once to a texture: lettering in alpha, the icon in colour (blue channel flags colour) */
  const draw = async () => {
    const [type, icon] = await Promise.all(['/assets/img/oribi-type.png', '/assets/img/oribi-icon.png'].map((u) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = asset(u); })));
    const c = document.createElement('canvas'); c.width = 2180; c.height = 600; const x = c.getContext('2d')!;
    x.drawImage(type, 0, 40, 1584, 478);
    const flag = document.createElement('canvas'); flag.width = c.width; flag.height = c.height; const y = flag.getContext('2d')!;
    y.fillStyle = '#fff'; y.beginPath(); y.arc(1904, 280, 236, 0, 7); y.fill(); y.globalCompositeOperation = 'source-atop'; y.drawImage(icon, 1904 - 236, 280 - 236, 472, 472);
    const a = x.getImageData(0, 0, c.width, c.height), b = y.getImageData(0, 0, c.width, c.height);
    for (let i = 0; i < a.data.length; i += 4) { const ia = b.data[i + 3]; if (ia > 0) { a.data[i] = b.data[i]; a.data[i + 1] = b.data[i + 1]; a.data[i + 2] = b.data[i + 2]; a.data[i + 3] = 255; } else { a.data[i] = 0; a.data[i + 1] = 0; a.data[i + 2] = 0; } }
    /* rgb carries the icon's colours; the blue channel of the letters is left at 0 so the shader can tell them apart */
    for (let i = 0; i < a.data.length; i += 4) if (b.data[i + 3] > 0 && a.data[i] + a.data[i + 1] + a.data[i + 2] < 8) a.data[i + 2] = 8;
    const z = new ImageData(a.data, c.width, c.height);
    gl.bindTexture(gl.TEXTURE_2D, logo); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, z); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    ready = true; host.classList.add('wet'); size(); wake();
  };
  const size = () => { const r = host.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.width * d * 600 / 2180); };
  const U = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
  const step = (d: number[] | null) => {
    gl.useProgram(ps); gl.bindFramebuffer(gl.FRAMEBUFFER, B.f); gl.viewport(0, 0, SW, SH); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t); gl.uniform1i(U(ps, 's'), 0); gl.uniform2f(U(ps, 'px'), 1 / SW, 1 / SH); gl.uniform4f(U(ps, 'drop'), d ? d[0] : -9, d ? d[1] : -9, d ? d[2] : .01, d ? d[3] : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); [A, B] = [B, A];
  };
  const frame = (now: number) => {
    raf = 0; if (dead || !ready || !seen) return;
    if (!t0) t0 = now; const t = (now - t0) / 1000;
    rev = Math.min(1, rev + 0.02);
    if (!introDone && t > 0.25) { introDone = true; drops.push([.873, .47, .06, .9], [.873, .47, .02, -.6]); }
    if (t > nextDrop) { nextDrop = t + 2.4 + Math.random() * 3; drops.push([.06 + Math.random() * .7, .25 + Math.random() * .5, .012 + Math.random() * .01, .35 + Math.random() * .25]); }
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
    if (x < 0 || x > 1 || y < 0 || y > 1 || n - lastP < 40) return; lastP = n; drops.push([x, y, .014, .22]);
  };
  const tap = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); drops.push([(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height, .03, .8]); };
  canvas.className = 'fw-canvas'; canvas.setAttribute('aria-hidden', 'true'); host.appendChild(canvas);
  host.addEventListener('pointermove', move); host.addEventListener('pointerdown', tap);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !ready) draw().catch(() => {}); wake(); }, { rootMargin: '200px 0px' });
  io.observe(host);
  const ro = new ResizeObserver(() => { if (ready) size(); }); ro.observe(host);
  return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerdown', tap); canvas.remove(); host.classList.remove('wet'); };
}
