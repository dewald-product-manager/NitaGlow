/**
 * The globe in "The proof": the Earth from NASA Blue Marble imagery, lit by the sun, with a thin atmosphere. As the
 * reader scrolls it turns from the Atlantic towards Africa, comes closer, and settles on Namibia, with the sixteen SADC
 * member states drawn in and Namibia marked. Without WebGL2 the still picture underneath stays.
 */
import { asset } from './site';

const VS = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p*2.-1.;gl_Position=vec4(v,0,1);}`;
const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D E,M;uniform vec2 res;uniform vec3 view;uniform float hi,t,dist;
const float PI=3.14159265;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
void main(){
  vec2 q=v*vec2(res.x/res.y,1.);vec3 ro=vec3(0,0,dist),rd=normalize(vec3(q*view.z,-1.));
  float b=dot(ro,rd),c=dot(ro,ro)-1.,h=b*b-c;
  vec3 L=normalize(vec3(-.55,.45,.75));
  /* the atmosphere: a soft blue rim, brighter on the lit side */
  float near=length(ro-rd*b);float glow=near>1.?exp(-(near-1.)*20.):0.;
  vec3 col=vec3(0);float a=0.;
  if(h>0.){
    vec3 p=ro+rd*(-b-sqrt(h)),n=p;
    vec3 e=ry(view.x)*rx(-view.y)*n;float lon=atan(e.x,e.z),lat=asin(clamp(e.y,-1.,1.));
    vec2 uv=vec2(lon/(2.*PI)+.5,.5-lat/PI);
    vec3 alb=texture(E,uv).rgb;vec3 m=texture(M,uv).rgb;
    float d=dot(n,L),day=smoothstep(-.12,.35,d);
    float water=smoothstep(.02,.10,alb.b-max(alb.r,alb.g)*.92);
    vec3 H=normalize(L-rd);float sp=pow(max(dot(n,H),0.),60.)*water*.55*day;
    /* the SADC states come forward; the rest of the world steps back a little */
    float sadc=m.r*hi,nam=m.g*hi;
    vec3 base=mix(alb,mix(vec3(dot(alb,vec3(.3,.59,.11))),alb,.55)*.78,hi*(1.-m.r)*.8);
    base=mix(base,base*vec3(.94,1.08,.86)+vec3(.02,.04,.01),sadc*.5);
    base=mix(base,base*vec3(1.02,1.12,.80)+vec3(.05,.08,.0),nam*(.30+.08*sin(t*2.2)));
    vec3 lit=base*(.06+1.05*day)+vec3(.85,.9,1.)*sp;
    float ed=clamp(length(vec2(dFdx(m.g),dFdy(m.g)))*5.,0.,1.)*hi;
    lit+=vec3(1.,1.,.94)*m.b*(.08+.30*m.r)*hi*day+vec3(.78,.95,.5)*ed*(.7+.3*sin(t*2.2));
    float fr=pow(1.-max(dot(n,-rd),0.),3.);lit=mix(lit,vec3(.45,.68,1.)*(.2+.9*day),fr*.55);
    col=lit;a=1.;
  }
  vec3 atm=vec3(.38,.62,1.)*glow*(.35+.65*max(dot(normalize(q+1e-4),normalize(L.xy)),0.));
  col+=atm*(1.-a*.6);a=max(a,clamp(glow*.9,0.,1.));
  o=vec4(col,a);
}`;

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const R = Math.PI / 180;

export function initGlobe(reduce: boolean): () => void {
  const host = document.querySelector<HTMLElement>('[data-globe]');
  if (!host) return () => {};
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: false, alpha: true, antialias: true });
  if (!gl) return () => {};
  const sh = (ty: number, src: string) => { const x = gl.createShader(ty)!; gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error('globe', gl.getShaderInfoLog(x)); return x; };
  const p = gl.createProgram()!; gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error('globe', gl.getProgramInfoLog(p)); return () => {}; }
  gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray()); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const U = (n: string) => gl.getUniformLocation(p, n);
  gl.uniform1i(U('E'), 0); gl.uniform1i(U('M'), 1);
  const pin = host.querySelector<HTMLElement>('.gb-pin');
  let dead = false, ready = false, seen = false, raf = 0, want = 0, cur = 0, t0 = 0;
  const tex = (unit: number, src: string) => new Promise<void>((res, rej) => {
    const i = new Image(); i.crossOrigin = 'anonymous'; i.decoding = 'async';
    i.onload = () => { if (dead) return res(); const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); res(); };
    i.onerror = rej; i.src = src;
  });
  const size = () => { const r = host.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); canvas.width = Math.max(2, Math.round(r.width * d)); canvas.height = Math.max(2, Math.round(r.height * d)); gl.viewport(0, 0, canvas.width, canvas.height); };
  const load = async () => {
    const small = host.clientWidth * Math.min(2, window.devicePixelRatio || 1) < 900;
    await Promise.all([tex(0, asset(`/assets/img/${small ? 'globe-earth-1k' : 'globe-earth'}.webp`)), tex(1, asset('/assets/img/globe-sadc.webp'))]);
    if (dead) return; ready = true; size(); canvas.className = 'gb-canvas'; canvas.setAttribute('aria-hidden', 'true'); host.prepend(canvas); host.classList.add('on'); wake();
  };
  /* progress: 0 as the globe enters the bottom of the screen, 1 once its middle is a little above the middle */
  const progress = () => { const r = host.getBoundingClientRect(), vh = window.innerHeight; return clamp((vh - r.top) / (vh * 0.62 + r.height * 0.5), 0, 1); };
  const frame = (now: number) => {
    raf = 0; if (dead || !ready || !seen) return;
    if (!t0) t0 = now; const t = (now - t0) / 1000;
    want = reduce ? 1 : progress(); cur += (want - cur) * 0.08; if (Math.abs(want - cur) < 1e-4) cur = want;
    const k = ease(cur);
    /* from the mid-Atlantic, spinning slowly, to Namibia: 17.5 E, 22.5 S */
    const spin = (1 - k) * (t * 4);
    const lon = (-38 + spin) * (1 - k) + 17.5 * k, lat = 8 * (1 - k) + -22.5 * k;
    const dist = 3.7 - 1.55 * ease((cur - 0.25) / 0.75);
    gl.uniform2f(U('res'), canvas.width, canvas.height); gl.uniform3f(U('view'), lon * R, lat * R, 0.42); gl.uniform1f(U('dist'), dist); gl.uniform1f(U('t'), t); gl.uniform1f(U('hi'), ease((cur - 0.55) / 0.35));
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    host.style.setProperty('--gk', ease((cur - 0.8) / 0.2).toFixed(3));
    if (pin) {
      /* Namibia sits in the middle of the view once the globe has settled; the pin follows it there */
      const off = (1 - k) * 0.4;
      pin.style.setProperty('--px', `${50 + off * 30}%`); pin.style.setProperty('--py', `${50 + off * 20}%`);
    }
    raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && ready && seen && !dead) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !ready) load().catch(() => {}); wake(); }, { rootMargin: '300px 0px' });
  io.observe(host);
  const ro = new ResizeObserver(() => { if (ready) size(); }); ro.observe(host);
  return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); canvas.remove(); host.classList.remove('on'); };
}
