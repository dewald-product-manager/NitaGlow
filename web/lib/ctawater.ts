/**
 * "Start here": the band at the end of each page sits over water. A light WebGL layer lays a moving surface across it:
 * swells travelling in several directions, the sky's sheen sliding over them, and
 * points of sun that glimmer on the crests. It redraws the band's photograph beneath the surface, bent by it, with the
 * band's own grade, and runs only while the band is on screen. Without WebGL2, or with reduced motion, the band keeps its still photograph.
 */
const VS = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform float t,ia;uniform vec2 res;uniform sampler2D I;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
/* a sum of travelling swells in several directions, with a little noise to break their regularity */
float wave(vec2 p){
  float h=0.;
  h+=sin(dot(p,vec2(.9,.42))*1.7-t*.9)*.5;
  h+=sin(dot(p,vec2(-.55,.83))*2.6-t*1.2)*.28;
  h+=sin(dot(p,vec2(.2,-.98))*4.3-t*1.7)*.14;
  h+=sin(dot(p,vec2(.97,-.24))*7.1-t*2.3)*.07;
  h+=(n2(p*3.+vec2(t*.3,-t*.18))-.5)*.24+(n2(p*7.-vec2(t*.5,t*.35))-.5)*.09;
  return h;
}
void main(){
  float ca=res.x/res.y;
  vec2 p=vec2(v.x*ca,v.y)*2.4;float e=.012;
  float h=wave(p),hx=wave(p+vec2(e,0.)),hy=wave(p+vec2(0.,e));
  vec2 g=vec2(h-hx,h-hy)/e;vec3 n=normalize(vec3(g*.12,1.));
  /* the photograph beneath, cover-fitted, bent by the surface */
  vec2 uv=v;if(ca>ia)uv.y=.5+(v.y-.5)*ia/ca;else uv.x=.5+(v.x-.5)*ca/ia;
  uv+=n.xy*.010;
  vec3 img=texture(I,uv).rgb;
  /* the band's own grade: deep navy on the left, opening to the water on the right */
  float x=v.x+(v.y-.5)*.18;
  vec3 sh=mix(vec3(3.,22.,44.),vec3(3.,26.,51.),smoothstep(0.,.42,x));sh=mix(sh,vec3(4.,40.,78.),smoothstep(.42,1.,x))/255.;
  float a=mix(.96,.86,smoothstep(0.,.42,x));a=mix(a,.55,smoothstep(.42,1.,x));
  vec3 col=mix(img*vec3(.92,.98,1.04),sh,a);
  /* light on the surface: the sky's sheen on the slopes, the sun caught on the crests, tiny glimmering points */
  vec3 L=normalize(vec3(.4,.55,1.));float spec=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),160.);
  float sheen=smoothstep(.2,1.,length(g)*.35)*.05;
  vec2 sp=p*34.,ce=floor(sp);vec2 fo=fract(sp)-.5-(vec2(h21(ce+3.1),h21(ce+7.7))-.5)*.7;float ph=h21(ce+11.3);float blink=max(0.,sin(t*(2.+ph*3.)+ph*40.));float tw=smoothstep(.16,0.,length(fo))*step(.9,h21(ce))*pow(blink,8.)*smoothstep(.45,1.,h*.5+.5);
  float lane=.35+.65*smoothstep(.25,1.,x);
  col+=vec3(.62,.84,1.)*sheen*lane+vec3(1.,.96,.86)*(spec*.55+tw*1.3)*lane;
  o=vec4(col,1.);
}`;

export function initCtaWater(reduce: boolean): () => void {
  if (reduce) return () => {};
  const bands = Array.from(document.querySelectorAll<HTMLElement>('.cta-full'));
  const offs: (() => void)[] = [];
  bands.forEach((band) => {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2', { alpha: false, antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const sh = (ty: number, src: string) => { const x = gl.createShader(ty)!; gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error('ctawater', gl.getShaderInfoLog(x)); return x; };
    const p = gl.createProgram()!; gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
    gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray());
    const uT = gl.getUniformLocation(p, 't'), uR = gl.getUniformLocation(p, 'res'), uA = gl.getUniformLocation(p, 'ia');
    const url = /url\(["']?([^"')]+)/.exec(band.style.getPropertyValue('--cb'))?.[1];
    if (!url) return;
    let ready = false;
    const im = new Image(); im.decoding = 'async';
    im.onload = () => {
      const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      gl.uniform1f(uA, im.naturalWidth / im.naturalHeight); ready = true; if (seen && !raf) raf = requestAnimationFrame(frame);
    };
    im.src = url;
    c.className = 'cb-water'; c.setAttribute('aria-hidden', 'true');
    band.insertBefore(c, band.querySelector('.cb-light'));
    let raf = 0, seen = false, t0 = performance.now();
    const size = () => { const r = band.getBoundingClientRect(); const k = Math.min(1.5, window.devicePixelRatio || 1) * 0.75; c.width = Math.max(2, Math.round(r.width * k)); c.height = Math.max(2, Math.round(r.height * k)); gl.viewport(0, 0, c.width, c.height); };
    const frame = (now: number) => {
      raf = 0; if (!seen || !ready) return;
      gl.uniform1f(uT, (now - t0) / 1000); gl.uniform2f(uR, c.width, c.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3); band.classList.add('wet');
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && ready) { band.classList.add('wet'); if (!raf) raf = requestAnimationFrame(frame); } }, { rootMargin: '100px 0px' });
    io.observe(band);
    const ro = new ResizeObserver(size); ro.observe(band); size();
    offs.push(() => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); c.remove(); band.classList.remove('wet'); });
  });
  return () => offs.forEach((f) => f());
}
