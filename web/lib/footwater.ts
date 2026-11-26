/**
 * The footer mark, filled with water. When the mark scrolls into view the water rises slowly inside the lettering and the
 * buck, its surface moving in a gentle swell; beneath the surface, light from above plays through it as caustics, deep
 * blue below and paler near the top. Nothing happens outside the mark: no drops, no ripples across the band. It runs
 * only while the mark is on screen. Without WebGL2, or for reduced motion, the drawn mark underneath stays as it is.
 */
import { asset } from './site';
import { BUCK_EYE, BUCK_PATH } from '@/components/Symbol';

const TW = 2400, TH = 720; /* the texture: the mark with room around it, so no edge ever touches it */
const VQ = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const SHOW = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D L;uniform float t,lvl,asp;
const float TAU=6.2831853;
/* caustic light, after Dave Hoskins' tileable water caustic */
float caustic(vec2 uv,float tm){vec2 p=mod(uv*TAU,TAU)-250.;vec2 i=p;float c=1.,inten=.005;
  for(int n=0;n<5;n++){float k=tm*(1.-(3.5/float(n+1)));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/inten),p.y/(cos(i.y+k)/inten)));}
  c/=5.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
void main(){
  /* the surface: a slow swell along the band, rising with lvl */
  float x=v.x*asp;
  float sw=sin(x*2.1-t*.9)*.010+sin(x*4.7+t*1.3)*.005+sin(x*9.3-t*2.1)*.0022;
  float surf=mix(-.06,.66,lvl)+sw;
  /* bend the lettering a touch where the water is, as if seen through it */
  float under=smoothstep(surf+.004,surf-.004,v.y);
  vec2 q=v+vec2(sin(v.y*90.+t*1.6)*.00018,0.)*under;
  float a=texture(L,vec2(q.x,1.-q.y)).a;
  /* inside the water: deep below, paler towards the surface, light moving through it */
  float d=clamp((surf-v.y)/max(surf+.08,.2),0.,1.);
  vec3 deep=vec3(.03,.20,.52),shallow=vec3(.30,.66,.98);
  vec3 w=mix(shallow,deep,smoothstep(0.,1.,d));
  float cs=caustic(vec2(x*.9,v.y*.9)+vec2(t*.012,0.),t*.45+23.);
  w+=vec3(.62,.88,1.)*cs*(1.-d*.7)*.55;
  /* the surface line: a thin bright meniscus, and a soft glow just under it */
  float line=exp(-pow((v.y-surf)/.0045,2.))*.9+exp(-pow((v.y-surf)/.03,2.))*.18*under;
  vec3 dry=vec3(.85,.92,1.);
  vec3 col=mix(dry,w,under)+vec3(.85,.95,1.)*line;
  float al=a*mix(.13,1.,under)+a*line*.6;
  al=clamp(al,0.,1.);
  o=vec4(col*al,al);
}`;

export function initFootWater(reduce: boolean): () => void {
  const host = document.querySelector<HTMLElement>('.ft-giant');
  if (!host || reduce) return () => {};
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return () => {};
  const sh = (ty: number, src: string) => { const x = gl.createShader(ty)!; gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error('footwater', gl.getShaderInfoLog(x)); return x; };
  const pv = gl.createProgram()!; gl.attachShader(pv, sh(gl.VERTEX_SHADER, VQ)); gl.attachShader(pv, sh(gl.FRAGMENT_SHADER, SHOW)); gl.linkProgram(pv);
  if (!gl.getProgramParameter(pv, gl.LINK_STATUS)) return () => {};
  gl.useProgram(pv); gl.bindVertexArray(gl.createVertexArray());
  const logo = gl.createTexture()!;
  let ready = false, dead = false, raf = 0, seen = false, lvl = 0, goal = 0, t0 = 0;
  /* the mark drawn once to a texture, all in alpha so the lettering and the buck fill with the same water */
  const draw = async () => {
    const type = await new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = asset('/assets/img/oribi-type.png'); });
    const c = document.createElement('canvas'); c.width = TW; c.height = TH; const x = c.getContext('2d')!;
    x.drawImage(type, 100, 190, 1584, 478);
    x.save(); x.translate(1716, -5.8); x.scale(6.79, 6.79); x.fillStyle = '#fff'; x.fill(new Path2D(BUCK_PATH)); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(BUCK_EYE.cx, BUCK_EYE.cy, BUCK_EYE.r, 0, Math.PI * 2); x.fill(); x.restore();
    const a = x.getImageData(0, 0, TW, TH);
    for (let i = 0; i < a.data.length; i += 4) { a.data[i] = 0; a.data[i + 1] = 0; a.data[i + 2] = 0; }
    gl.bindTexture(gl.TEXTURE_2D, logo); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, new ImageData(a.data, TW, TH)); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    ready = true; size(); wake();
  };
  /* the canvas is wider than the drawn mark by the texture's margins, so the mark lands where the drawn one was */
  const size = () => { const r = host.getBoundingClientRect(); const d = Math.min(1.75, window.devicePixelRatio || 1); const w = r.width * 2400 / 2180; canvas.width = Math.round(w * d); canvas.height = Math.round(w * d * TH / TW); };
  const U = (n: string) => gl.getUniformLocation(pv, n);
  const frame = (now: number) => {
    raf = 0; if (dead || !ready || !seen) return;
    if (!t0) t0 = now; const t = (now - t0) / 1000;
    /* the water rises slowly to its level, easing in */
    lvl += (goal - lvl) * 0.012;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, logo); gl.uniform1i(U('L'), 0);
    gl.uniform1f(U('t'), t); gl.uniform1f(U('lvl'), lvl); gl.uniform1f(U('asp'), TW / TH);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (lvl > 0.002) host.classList.add('wet');
    raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && ready && seen && !dead) raf = requestAnimationFrame(frame); };
  canvas.className = 'fw-canvas'; canvas.setAttribute('aria-hidden', 'true'); host.appendChild(canvas);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { goal = 1; if (!ready) draw().catch(() => {}); } wake(); }, { threshold: 0.3 });
  io.observe(host);
  const ro = new ResizeObserver(() => { if (ready) size(); }); ro.observe(host);
  return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); canvas.remove(); host.classList.remove('wet'); };
}
