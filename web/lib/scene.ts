/**
 * The living landscape behind "What is next". The rendered stages of the pan are blended on the graphics card as the
 * reader scrolls, with moving water, drifting cloud and changing weather, an oribi that walks down to drink, gemsbok
 * drinking on the far bank, and two tilapia that jump one after the other.
 * Where the graphics card is not available the still pictures underneath simply cross-fade instead.
 */
import { asset } from './site';
import meta from './scene-meta.json';

export type SceneHandle = { set: (p: number) => void; destroy: () => void };

const VS = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}`;
const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D A,B,M,O,F,G,Q;uniform float k,t,p,fa,oa,ga,ea;uniform vec4 cov,fr,fs,or,os,gr,gs,er,es;
vec3 st(vec2 u){return mix(texture(A,u).rgb,texture(B,u).rgb,k);}
vec4 spr(sampler2D s,vec2 u,vec4 r,vec4 q){vec2 a=(u-r.xy)/r.zw;if(a.x<=0.||a.y<=0.||a.x>=1.||a.y>=1.)return vec4(0);return texture(s,(q.xy+a)*q.zw);}
void main(){
  vec2 u=v*cov.xy+cov.zw;vec4 m=texture(M,u);
  float w=smoothstep(m.r-.02,m.r+.02,p)*(1.-smoothstep(m.g-.02,m.g+.02,p));
  float d=clamp((u.y-.605)/.395,0.,1.);
  vec2 q=vec2((u.x-.5)/(d+.05),1.35/(d+.05));
  float a=sin(q.x*13.+q.y*6.+t*1.5)+.7*sin(q.x*-21.+q.y*11.-t*1.9)+.5*sin(q.x*37.+q.y*19.+t*2.7);
  float c=cos(q.x*17.-q.y*9.+t*1.2)+.6*cos(q.x*29.+q.y*23.-t*2.3);
  vec2 off=vec2(c*.0011,a*.0021)*(.16+d)*w;
  off.x+=sin(u.y*420.+t*5.)*.00035*(1.-p)*smoothstep(.53,.57,u.y)*(1.-smoothstep(.60,.66,u.y));
  off.x+=sin(t*1.25+u.x*31.+u.y*14.)*.0011*smoothstep(.86,1.,u.y)*smoothstep(.35,.75,p)*(1.-w);
  vec3 col=st(u+off);
  if(m.b>.01){float f0=fract(t*.012),f1=fract(t*.012+.5);vec3 s=mix(st(u+vec2((f0-.5)*.05,0.)),st(u+vec2((f1-.5)*.05,0.)),abs(1.-2.*f0));col=mix(col,s,m.b);}
  col+=w*pow(max(a*.45,0.),7.)*.035*vec3(1.,.94,.82)*d;
  if(ea>0.){vec4 s=spr(Q,u,er,es)*ea;col=s.rgb+col*(1.-s.a);}
  if(ga>0.){vec4 s=spr(G,u,gr,gs)*ga;col=s.rgb+col*(1.-s.a);}
  if(oa>0.){vec4 s=spr(O,u,or,os)*oa;col=s.rgb+col*(1.-s.a);}
  if(fa>0.){vec4 s=spr(F,u,fr,fs)*fa;col=s.rgb+col*(1.-s.a);}
  o=vec4(col,1.);
}`;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export function initScene(host: HTMLElement): SceneHandle | null {
  const canvas = document.createElement('canvas');
  canvas.className = 'rm-canvas';
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { k: U('k'), t: U('t'), p: U('p'), fa: U('fa'), oa: U('oa'), ga: U('ga'), ea: U('ea'), cov: U('cov'), fr: U('fr'), fs: U('fs'), or: U('or'), os: U('os'), gr: U('gr'), gs: U('gs'), er: U('er'), es: U('es') };
  (['A', 'B', 'M', 'O', 'F', 'G', 'Q'] as const).forEach((n, i) => gl.uniform1i(U(n), i));
  gl.bindVertexArray(gl.createVertexArray());

  let dead = false, ready = false, seen = false, raf = 0, p = 0;
  const textures: (WebGLTexture | null)[] = [];
  const load = async (src: string, premultiply: boolean) => {
    const r = await fetch(src);
    if (!r.ok) throw new Error(src);
    const bmp = await createImageBitmap(await r.blob(), { premultiplyAlpha: premultiply ? 'premultiply' : 'none', colorSpaceConversion: 'none' });
    if (dead) return null;
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    bmp.close();
    textures.push(t);
    return t;
  };

  const N = meta.stages;
  let stages: (WebGLTexture | null)[] = [], mask: WebGLTexture | null = null, oribi: WebGLTexture | null = null, fish: WebGLTexture | null = null, gems: WebGLTexture | null = null, eagle: WebGLTexture | null = null;
  const loadAll = async () => {
    const small = host.clientWidth * Math.min(window.devicePixelRatio || 1, 1.5) <= 1000;
    const sfx = small ? '-900' : '';
    const img = (n: string) => asset(`/assets/img/scene/${n}.webp`);
    [mask, ...stages] = await Promise.all([load(img('mask'), false), ...Array.from({ length: N }, (_, i) => load(img(`pan-${i}${sfx}`), false))]);
    if (dead) return;
    ready = true;
    size();
    host.appendChild(canvas);
    requestAnimationFrame(() => host.classList.add('on'));
    wake();
    [oribi, fish, gems, eagle] = await Promise.all([load(img('oribi'), true), load(img('fish'), true), load(img('gems'), true), load(img('eagle'), true)]);
  };

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(2, Math.round(host.clientWidth * dpr));
    canvas.height = Math.max(2, Math.round(host.clientHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    /* cover: the picture fills the window and is cropped towards the water */
    const ra = canvas.width / canvas.height, ia = meta.w / meta.h;
    const sx = Math.min(1, ra / ia), sy = Math.min(1, ia / ra);
    gl.uniform4f(u.cov, sx, sy, (1 - sx) * 0.5, (1 - sy) * 0.82);
  };
  const bind = (unit: number, t: WebGLTexture | null) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); };

  /* the animals: the walk follows the scroll; lowering the head, drinking and the jump run on the clock */
  let head = 0, drink = 0, leap = -1.2, last = 0, gHead = 0, gDrink = 0;
  const O = meta.oribi, F = meta.fish, Gm = meta.gems, Eg = meta.eagle;
  const draw = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    const at = p * (N - 1), i = Math.min(N - 2, Math.floor(at));
    bind(0, stages[i]); bind(1, stages[i + 1]); bind(2, mask);
    gl.uniform1f(u.k, smooth(0, 1, at - i)); gl.uniform1f(u.t, now / 1000); gl.uniform1f(u.p, p);

    const walk = clamp((p - 0.74) / 0.17, 0, 1);
    const want = p > 0.925 ? 1 : 0;
    head = clamp(head + (want ? dt : -dt * 1.5) * 1.15, 0, 1);
    drink = head >= 1 ? drink + dt : 0;
    let f = Math.round(walk * (O.walk - 1));
    if (head > 0) f = head < 1 ? O.walk + Math.min(O.lower - 1, Math.floor(head * O.lower)) : O.walk + O.lower + (Math.floor(drink * 7) % O.drink);
    const oa = oribi ? smooth(0.74, 0.765, p) * smooth(0, 0.06, walk + 0.001) : 0;
    gl.uniform1f(u.oa, oa);
    if (oa > 0) {
      bind(3, oribi);
      const [x, y] = O.at[f];
      gl.uniform4f(u.or, x, y, O.cw, O.ch);
      gl.uniform4f(u.os, f % O.cols, Math.floor(f / O.cols), 1 / O.cols, 1 / O.rows);
    }
    /* the gemsbok come down the far bank a little ahead of the oribi, then lower their heads and drink */
    const gWalk = clamp((p - 0.66) / 0.2, 0, 1);
    gHead = clamp(gHead + (p > 0.87 ? dt : -dt * 1.5) * 0.9, 0, 1);
    gDrink = gHead >= 1 ? gDrink + dt : 0;
    let gf = Math.round(gWalk * (Gm.walk - 1));
    if (gHead > 0) gf = gHead < 1 ? Gm.walk + Math.min(Gm.lower - 1, Math.floor(gHead * Gm.lower)) : Gm.walk + Gm.lower + (Math.floor(gDrink * 4) % Gm.drink);
    const ga = gems ? smooth(0.64, 0.68, p) : 0;
    gl.uniform1f(u.ga, ga);
    if (ga > 0) {
      bind(5, gems);
      gl.uniform4f(u.gr, Gm.x, Gm.y, Gm.w, Gm.h);
      gl.uniform4f(u.gs, gf % Gm.cols, Math.floor(gf / Gm.cols), 1 / Gm.cols, 1 / Gm.rows);
    }
    /* an African fish eagle, small and high: it glides across the sky with a few wingbeats now and then, banking
       gently, once the oasis has formed. The flight takes 28 seconds and starts again from the other side. */
    const ea = eagle ? smooth(0.5, 0.58, p) : 0;
    gl.uniform1f(u.ea, ea);
    if (ea > 0) {
      const ft = (now / 1000) % 28, q = ft / 28;
      const cyc = ft % 7, flap = cyc < 2.2;
      const e = flap ? Math.floor((cyc / 0.75) * Eg.n) % Eg.n : 0;
      const dx = (q - 0.35) * 1.15, dy = -0.05 * Math.sin(q * Math.PI * 2.2) - 0.03 * Math.sin(q * 9.1), sc = 0.9 + 0.16 * Math.sin(q * Math.PI);
      bind(6, eagle);
      gl.uniform4f(u.er, Eg.x + dx - (sc - 1) * Eg.w * 0.5, Eg.y + dy - (sc - 1) * Eg.h * 0.5, Eg.w * sc, Eg.h * sc);
      gl.uniform4f(u.es, e % Eg.cols, Math.floor(e / Eg.cols), 1 / Eg.cols, 1 / Eg.rows);
      gl.uniform1f(u.ea, ea * smooth(0, 0.05, q) * (1 - smooth(0.93, 1, q)));
    }
    const fa = fish ? smooth(0.885, 0.9, p) : 0;
    let shown = 0;
    if (fa > 0) {
      leap += dt;
      if (leap > 7.2) leap = 0;
      const g = Math.floor(leap * F.fps);
      if (g >= 0 && g < F.n) {
        shown = fa;
        bind(4, fish);
        gl.uniform4f(u.fr, F.x, F.y, F.w, F.h);
        gl.uniform4f(u.fs, g % F.cols, Math.floor(g / F.cols), 1 / F.cols, 1 / F.rows);
        shown *= 1 - smooth(F.n - 8, F.n - 1, leap * F.fps);
      }
    } else leap = -0.9;
    gl.uniform1f(u.fa, shown);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = (now: number) => {
    raf = 0;
    if (dead || !ready || !seen || document.hidden) { last = 0; return; }
    draw(now);
    raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf && ready && seen && !dead) raf = requestAnimationFrame(loop); };

  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    loadAll().catch(() => { /* the still pictures stay */ });
  }, { rootMargin: '1400px 0px' });
  near.observe(host);
  const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); });
  view.observe(host);
  const ro = new ResizeObserver(() => { if (ready) size(); });
  ro.observe(host);
  const vis = () => wake();
  document.addEventListener('visibilitychange', vis);
  const lost = (e: Event) => { e.preventDefault(); dead = true; host.classList.remove('on'); };
  canvas.addEventListener('webglcontextlost', lost);

  return {
    set: (v) => { p = v; },
    destroy: () => {
      dead = true;
      cancelAnimationFrame(raf);
      near.disconnect(); view.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', vis);
      canvas.removeEventListener('webglcontextlost', lost);
      textures.forEach((t) => gl.deleteTexture(t));
      host.classList.remove('on');
      canvas.remove();
    },
  };
}
