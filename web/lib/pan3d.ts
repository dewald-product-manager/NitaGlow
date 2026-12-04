/**
 * The pan behind "What is next", in depth. The four stills are drawn on the graphics card with a depth model of the
 * view (sky and dunes far, the pan floor coming towards you), so the scene moves like a real camera: scrolling dollies
 * in, nearer ground growing faster than the dunes; the pointer turns the camera a little, foreground sliding against
 * the far dunes. On top: heat shimmer over the dry pan, ripples in the water once it returns, cloud shadows drifting
 * across sand and floor, grass stirring in the foreground, aerial haze on the far dunes, a fine sharpen and film
 * grain. Without WebGL2, or with reduced motion, the stills underneath cross-fade as before.
 */
import { asset } from './site';

export type PanHandle = { set: (p: number) => void; destroy: () => void };

const STILLS = [0, 6, 13, 19];
const IW = 1600, IH = 1088;

const VS = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}`;

const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D A,B;uniform float k,t,pp,wet;uniform vec2 m,px;uniform vec4 cov;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.03+7.1)*.3+n(p*4.07+3.3)*.2;}
vec3 S(vec2 u){u=clamp(u,px,1.-px);return mix(texture(A,u).rgb,texture(B,u).rgb,k);}
/* depth: 0 at the horizon and above, rising to 1 at the bottom edge; the dunes sit a touch nearer than the sky */
float dep(float y){return y<.56?smoothstep(.18,.56,y)*.1:.1+.9*pow((y-.56)/.44,1.35);}
void main(){
  vec2 u0=v*cov.xy+cov.zw;
  float z=dep(u0.y);
  /* camera: a dolly with the scroll (near ground grows faster than the dunes) and a small turn with the pointer */
  vec2 c=vec2(.6,.6);
  float dol=1.+pp*.05+z*pp*.09;
  vec2 u=c+(u0-c)/dol;
  u+=m*vec2(.014,.007)*(z-.12);
  u.x+=sin(t*.09)*.003*(z-.12);
  /* heat shimmer over the dry floor at the horizon */
  float hb=smoothstep(.5,.56,u0.y)*(1.-smoothstep(.6,.68,u0.y));
  u.x+=sin(u0.y*520.+t*5.)*.00055*hb*(1.-wet*.8);
  /* water: the band where it lies once it returns, rippling more towards you */
  float wb=wet*smoothstep(.645,.68,u0.y)*(1.-smoothstep(.83,.86,u0.y));
  float d=(u0.y-.64)/.22;
  vec2 q=vec2((u0.x-.5)/(d+.15),1./(d+.15));
  float a=sin(q.x*14.+q.y*7.+t*1.4)+.6*sin(q.x*-23.+q.y*12.-t*1.8)+.4*sin(q.x*39.+q.y*21.+t*2.6);
  u+=vec2(cos(q.x*17.-q.y*9.+t*1.1)*.0008,a*.0016)*(.3+d)*wb;
  /* grass in the foreground stirs */
  u.x+=sin(t*1.3+u0.x*38.+u0.y*9.)*.0012*smoothstep(.86,1.,u0.y);
  /* a real lens: a touch of colour fringing towards the corners */
  vec2 cd=v-.5;vec2 ca=cd*dot(cd,cd)*.007;
  vec3 col=vec3(S(u+ca).r,S(u).g,S(u-ca).b);
  /* sharpen: lift the fine detail the renders lost */
  vec3 bl=(S(u+vec2(px.x,0.))+S(u-vec2(px.x,0.))+S(u+vec2(0.,px.y))+S(u-vec2(0.,px.y)))*.25;
  /* deband: the stills' smooth skies are stepped every few rows; where there is no detail, soften the steps */
  vec2 dy=vec2(0.,px.y);
  vec3 db=col;
  for(int i=1;i<=6;i++){float o=float(i)*2.5;db+=S(u+dy*o)+S(u-dy*o);}
  db/=13.;
  float fl=1.-smoothstep(.018,.06,length(col-db));
  col=mix(col,db,fl);
  vec3 dd=col-bl;col+=dd*.9*smoothstep(.008,.025,length(dd))*(1.-fl);
  /* clarity: wider local contrast in the midtones, the bite a photograph has and a render lacks */
  vec2 R=px*7.;
  vec3 bw=(S(u+vec2(R.x,0.))+S(u-vec2(R.x,0.))+S(u+vec2(0.,R.y))+S(u-vec2(0.,R.y)))*.25;
  float lm=dot(col,vec3(.299,.587,.114));
  col+=(col-bw)*.4*(1.-fl)*clamp(1.-abs(lm-.5)*1.5,0.,1.);
  /* grain of sand and cracked mud, fixed to the ground so it travels with the camera, coarser nearer to you */
  float gnd=smoothstep(.55,.63,u0.y)*(1.-wb*.85);
  float tx=n(u*vec2(820.,1300.))*.55+n(u*vec2(2100.,3300.))*.45;
  col*=1.+(tx-.5)*.09*gnd*(.35+z);
  /* bloom: sunlit cloud tops and glints bleed a little warm light, as they do on a sensor */
  vec3 bh=vec3(0.);
  for(int i=0;i<8;i++){float a=float(i)*.7854;bh+=max(S(u+vec2(cos(a),sin(a))*px*16.)-.8,0.);}
  col+=bh*.11*vec3(1.,.94,.82);
  /* glints on the water */
  col+=wb*pow(max(a*.42,0.),7.)*.05*vec3(1.,.95,.85)*(.4+d);
  /* cloud shadows drift over the dunes and the floor */
  float cs=smoothstep(.48,.72,fb(u0*vec2(2.4,5.)+vec2(t*.018,t*.004)));
  col*=1.-.16*cs*smoothstep(.24,.4,u0.y)*(.35+.65*wet);
  /* aerial haze on the far dunes, warm light from the low sun on the right */
  col=mix(col,vec3(.78,.83,.9),(1.-smoothstep(.2,.7,u0.y))*smoothstep(.18,.4,u0.y)*.07);
  col*=1.+vec3(.07,.04,0.)*smoothstep(.35,1.,u0.x)*(1.-z*.5);
  /* towards the top of the frame the sky deepens, as it does looking up towards the zenith, cooler and darker */
  float zen=pow(1.-smoothstep(0.,.42,v.y),1.6);
  col=mix(col,col*vec3(.5,.6,.78)+vec3(.01,.02,.05),zen*.75);
  /* a gentle S-curve for depth in the tones, then fine grain */
  col=clamp(col,0.,1.);col=mix(col,col*col*(3.-2.*col),.3);
  uvec2 gq=uvec2(gl_FragCoord.xy)+uvec2(uint(t*24.)*7919u,uint(t*24.)*104729u);gq*=uvec2(1597334673u,3812015801u);uint gn=(gq.x^gq.y)*1597334673u;col+=(float(gn)*(1./4294967295.)-.5)*.022;
  o=vec4(col,1.);
}`;

export function initPan(view: HTMLElement): PanHandle | null {
  const canvas = document.createElement('canvas');
  canvas.className = 'rm-pan3d';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn('pan3d shader:', gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const L = { k: U('k'), t: U('t'), pp: U('pp'), wet: U('wet'), m: U('m'), px: U('px'), cov: U('cov') };
  gl.uniform1i(U('A'), 0);
  gl.uniform1i(U('B'), 1);

  const big = Math.max(window.innerWidth, window.innerHeight) * Math.min(2, window.devicePixelRatio || 1) > 1400;
  const tex: (WebGLTexture | null)[] = STILLS.map(() => null);
  let loaded = 0;
  STILLS.forEach((n, i) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = asset(`/assets/img/scene/pan-${n}${big ? '' : '-900'}.webp`);
    img.onload = () => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      tex[i] = t;
      if (++loaded === STILLS.length) { view.appendChild(canvas); requestAnimationFrame(() => view.classList.add('gl')); start(); }
    };
  });
  const tw = big ? IW : 900, th = big ? IH : 612;

  let pp = 0, mx = 0, my = 0, tx = 0, ty = 0, W = 0, H = 0, raf = 0, visible = false, running = false;
  const t0 = performance.now();

  const size = () => {
    const r = view.getBoundingClientRect();
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
    canvas.width = W; canvas.height = H;
    gl.viewport(0, 0, W, H);
    /* cover the view as object-fit: cover with object-position 60% 80% would, with a little overscan for the camera */
    const ca = r.width / Math.max(1, r.height), ia = IW / IH;
    let sx = 1, sy = 1;
    if (ca > ia) sy = ia / ca; else sx = ca / ia;
    sx *= 0.95; sy *= 0.95;
    gl.uniform4f(L.cov, sx, sy, (1 - sx) * 0.6, (1 - sy) * 0.8);
    gl.uniform2f(L.px, 1 / tw, 1 / th);
  };
  const ro = new ResizeObserver(size);
  ro.observe(view);
  size();

  const onMove = (e: PointerEvent) => { tx = (e.clientX / window.innerWidth) * 2 - 1; ty = (e.clientY / window.innerHeight) * 2 - 1; };
  window.addEventListener('pointermove', onMove, { passive: true });
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
  io.observe(view);

  const frame = (now: number) => {
    if (!visible) { running = false; return; }
    raf = requestAnimationFrame(frame);
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    /* which two stills: each holds, then dissolves into the next over a short window of the scroll */
    let j = 0, kk = 0;
    for (let i = 1; i < STILLS.length; i++) {
      const w = Math.min(1, Math.max(0, (pp * 3 - i + 1 - 0.3) / 0.4));
      if (w > 0) { j = i; kk = w; }
    }
    const a = j === 0 ? 0 : j - 1, b = j;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[a]);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[b]);
    gl.uniform1f(L.k, j === 0 ? 0 : kk);
    gl.uniform1f(L.wet, Math.min(1, Math.max(0, (pp * 3 - 0.3) / 0.4)));
    gl.uniform1f(L.pp, pp);
    gl.uniform1f(L.t, (now - t0) / 1000);
    gl.uniform2f(L.m, mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  function start() {
    if (running || loaded < STILLS.length || !visible) return;
    running = true;
    raf = requestAnimationFrame(frame);
  }

  return {
    set: (p: number) => { pp = p; },
    destroy: () => {
      cancelAnimationFrame(raf); running = false;
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onMove);
      view.classList.remove('gl');
      canvas.remove();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
