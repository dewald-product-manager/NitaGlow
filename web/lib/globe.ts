/**
 * The globe in "The proof": the Earth from NASA Blue Marble imagery, lit by the sun, with drifting clouds that cast
 * their shadows, a glint of sun on the sea and a layered atmosphere. As the reader scrolls it turns from the Atlantic
 * towards Africa, comes close, and settles on Namibia, where a full-resolution image of southern Africa takes over so
 * the land stays sharp, the clouds thin, and the sixteen SADC member states are drawn in. Without WebGL2 nothing is drawn.
 */
import { asset } from './site';

const VS = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p*2.-1.;gl_Position=vec4(v,0,1);}`;
const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D E,M,C,S,K;uniform vec2 shift;uniform vec2 res;uniform vec3 view;uniform float hi,t,dist,sa;
const float PI=3.14159265;
const vec4 SB=vec4(8.,42.,-36.,-4.);
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec2 ll(vec3 e){return vec2(atan(e.x,e.z),asin(clamp(e.y,-1.,1.)));}
vec2 euv(vec2 g){return vec2(g.x/(2.*PI)+.5,.5-g.y/PI);}
/* the ground: the global image, with southern Africa at full resolution where it covers */
vec3 ground(vec2 g,out float det){vec3 a=texture(E,euv(g)).rgb;vec2 d=g*180./PI;vec2 q=vec2((d.x-SB.x)/(SB.y-SB.x),(SB.w-d.y)/(SB.w-SB.z));
  det=0.;if(sa>0.&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float f=smoothstep(0.,.06,q.x)*smoothstep(1.,.94,q.x)*smoothstep(0.,.06,q.y)*smoothstep(1.,.94,q.y);det=f*sa;a=mix(a,texture(S,q).rgb,det);}return a;}
void main(){
  vec2 q=v*vec2(res.x/res.y,1.)-shift;vec3 ro=vec3(0,0,dist),rd=normalize(vec3(q*view.z,-1.));
  float b=dot(ro,rd),c=dot(ro,ro)-1.,h=b*b-c;
  vec3 L=normalize(vec3(-.55,.42,.72));mat3 R=ry(view.x)*rx(-view.y);
  float near=length(ro-rd*b);
  vec3 col=vec3(0);float a=0.;
  if(h>0.){
    vec3 p=ro+rd*(-b-sqrt(h)),n=p;vec3 e=R*n;vec2 g=ll(e);
    float det;vec3 alb=ground(g,det);
    /* relief from the picture itself: brighter-darker slopes tilt the normal a touch */
    float px=mix(.0016,.00045,det);float l0=dot(alb,vec3(.3,.59,.11));float dummy;
    float lx=dot(ground(g+vec2(px,0.),dummy),vec3(.3,.59,.11)),ly=dot(ground(g+vec2(0.,px),dummy),vec3(.3,.59,.11));
    float water=smoothstep(.02,.09,alb.b-max(alb.r,alb.g)*.92);
    vec3 tx=normalize(cross(vec3(0,1,0),n)+1e-5),ty=cross(n,tx);vec3 nb=normalize(n-(tx*(lx-l0)+ty*(ly-l0))*7.*(1.-water));
    vec3 m=texture(M,euv(g)).rgb;
    {vec2 dd=g*180./PI;vec2 sq=vec2((dd.x-SB.x)/(SB.y-SB.x),(SB.w-dd.y)/(SB.w-SB.z));if(det>0.)m=mix(m,texture(K,sq).rgb,det);}
    /* clouds drift slowly; their shadows fall a little towards the sun's far side; they thin as the view settles */
    /* soft, layered cloud: a blurred sample for the body and a sharp one for the edges, so they read as vapour rather than
       cut-outs; close in, only the thicker clouds remain, still white, instead of a grey veil over the land */
    vec2 cg=g+vec2(t*.004,0.);float br=.0075;
    /* coverage from a wide, soft average, so small isolated fragments fall below the threshold and only real cloud
       masses remain; the sharp sample adds texture inside them */
    float c0=0.;for(int i=0;i<8;i++){float an=float(i)*.785398;c0+=texture(C,euv(cg+vec2(cos(an),sin(an))*br),1.).r;}c0=c0*.0833+texture(C,euv(cg),1.).r*.3333;
    float c1=texture(C,euv(cg)).r;
    float lo=mix(.22,.36,hi)+.1*smoothstep(-.5,-1.,g.y);float cm=mix(c0,c1,.62);float cl=smoothstep(lo-.08,lo+.74,mix(c1,c0,.25))*mix(.62,.44,hi);cl*=cl*(3.-2.*cl);
    float csh=smoothstep(lo,lo+.95,texture(C,euv(cg+vec2(.006,-.004)),2.).r)*(1.-.4*hi);
    /* self-shadow: cloud thicker on the side away from the sun is a touch darker */
    float cself=clamp(texture(C,euv(cg-vec2(.0035,-.0025)),1.2).r-c0,0.,1.);
    float d=dot(nb,L),day=smoothstep(-.08,.30,d);float dn=dot(n,L);
    vec3 H=normalize(L-rd);float fr0=pow(1.-max(dot(n,-rd),0.),5.);
    float glint=pow(max(dot(n,H),0.),420.)*water*(.4+1.2*fr0)*smoothstep(-.05,.2,dn);
    float sadc=m.r*hi,nam=m.g*hi;
    vec3 base=mix(mix(vec3(dot(alb,vec3(.3,.59,.11))),alb,.86)*vec3(1.05,1.01,.93),alb*vec3(.5,.66,.9)*.66,water);
    base=mix(base,mix(vec3(dot(alb,vec3(.3,.59,.11))),alb,.6)*.78,hi*(1.-m.r)*(1.-water)*.6);
    base=mix(base,base*vec3(1.03,1.02,.98)*1.04,sadc*.6);
    vec3 lit=base*(.025+1.15*day)*(1.-.55*csh*day);
    lit+=vec3(1.,.95,.86)*glint*.1+vec3(.55,.7,.9)*pow(max(dot(n,H),0.),40.)*water*.025*day;
    /* a warm band along the terminator */
    lit+=vec3(.35,.12,.03)*smoothstep(.25,0.,abs(dn-.02))*.12*alb;
    /* borders as fine anti-aliased contours of the masks: a hairline gold edge round SADC with a faint halo, a lit line round
       Namibia, quiet hairlines between the countries; all fade out towards the rim so the limb stays clean */
    float rim=smoothstep(.12,.42,max(dot(n,-rd),0.));
    float fwr=max(fwidth(m.r),1e-4),fwg=max(fwidth(m.g),1e-4);
    float es=(1.-smoothstep(0.,fwr*1.1,abs(m.r-.5)))*hi*rim;float esh=(1.-smoothstep(0.,fwr*4.,abs(m.r-.5)))*hi*rim;
    float ed=(1.-smoothstep(0.,fwg*1.1,abs(m.g-.5)))*hi*rim;
    lit+=vec3(1.,.84,.5)*(es*.62+esh*.1)*(.45+.55*day);
    lit+=vec3(1.,1.,.94)*smoothstep(.35,.9,m.b)*(.025+.1*m.r)*hi*day*rim+vec3(.84,.97,.6)*ed*(.6+.18*(.5+.5*sin(t*1.05)));
    vec3 cc=vec3(.93,.95,.98)*(.03+1.02*smoothstep(-.12,.5,dn))*(1.-.5*cself)*(.86+.14*smoothstep(.3,.9,c1));cc=mix(cc,cc*vec3(1.,.86,.72),smoothstep(.3,0.,abs(dn-.04))*.6);lit=mix(lit,cc,cl);
    /* the atmosphere over the surface: thicker towards the limb, blue in day, deep on the night side */
    float fr=pow(1.-max(dot(n,-rd),0.),2.6);lit=mix(lit,vec3(.42,.62,.95)*(.05+.8*smoothstep(-.2,.6,dn)),fr*.45);
    col=lit;a=1.;
  }
  /* the limb: a thin bright edge and a soft outer glow on the lit side */
  float limb=near>1.?exp(-(near-1.)*70.)*.8+exp(-(near-1.)*16.)*.2+exp(-(near-1.)*5.)*.04:0.;
  float side=.25+.75*max(dot(normalize(q+1e-4),normalize(L.xy)),0.);
  col+=vec3(.42,.66,1.)*limb*side*(1.-a*.85);a=max(a,clamp(limb*side,0.,1.));
  o=vec4(aces(col*1.08),a);
}`;

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const ease = (x: number) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const R = Math.PI / 180;
/* the farm outside Okahandja, longitude and latitude in radians */
const OK = [16.91 * R, -21.98 * R];

export function initGlobe(reduce: boolean): () => void {
  const host = document.querySelector<HTMLElement>('[data-globe]');
  if (!host) return () => {};
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: false, alpha: true, antialias: true });
  if (!gl) return () => {};
  const sh = (ty: number, src: string) => { const x = gl.createShader(ty)!; gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error('globe', gl.getShaderInfoLog(x)); return x; };
  const p = gl.createProgram()!; gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return () => {};
  gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray()); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const U = (n: string) => gl.getUniformLocation(p, n);
  gl.uniform1i(U('E'), 0); gl.uniform1i(U('M'), 1); gl.uniform1i(U('C'), 2); gl.uniform1i(U('S'), 3); gl.uniform1i(U('K'), 4);
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const pin = host.querySelector<HTMLElement>('.gb-pin');
  let dead = false, ready = false, seen = false, raf = 0, want = 0, cur = 0, t0 = 0, saOn = 0, saLoading = false;
  const tex = (unit: number, src: string, wrap: number) => new Promise<void>((res, rej) => {
    const i = new Image(); i.decoding = 'async';
    i.onload = () => { if (dead) return res(); const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); res(); };
    i.onerror = rej; i.src = src;
  });
  const size = () => { const r = host.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); canvas.width = Math.max(2, Math.round(r.width * d)); canvas.height = Math.max(2, Math.round(r.height * d)); gl.viewport(0, 0, canvas.width, canvas.height); };
  const load = async () => {
    const small = host.clientWidth * Math.min(2, window.devicePixelRatio || 1) < 900;
    await Promise.all([tex(0, asset(`/assets/img/${small ? 'globe-earth-1k' : 'globe-earth'}.webp`), gl.REPEAT), tex(1, asset('/assets/img/globe-sadc.webp'), gl.REPEAT), tex(2, asset('/assets/img/globe-clouds.webp'), gl.REPEAT)]);
    if (dead) return; ready = true; size(); canvas.className = 'gb-canvas'; canvas.setAttribute('aria-hidden', 'true'); host.prepend(canvas); host.classList.add('on'); wake();
  };
  /* the full-resolution picture of southern Africa is fetched only once the globe starts to come close */
  const loadDetail = () => { if (saLoading) return; saLoading = true; Promise.all([tex(3, asset('/assets/img/globe-sa.webp'), gl.CLAMP_TO_EDGE), tex(4, asset('/assets/img/globe-sa-mask.webp'), gl.CLAMP_TO_EDGE)]).then(() => { saOn = 0.001; }).catch(() => {}); };
  const progress = () => { const r = host.getBoundingClientRect(), vh = window.innerHeight; return clamp((vh * 1.25 - r.top) / (vh * 0.7), 0, 1); };
  let turn = 0, turnWant = 0, hiS = 0;
  const clouds = host.querySelector<HTMLElement>('.gb-clouds');
  const turnAt = () => { const r = host.getBoundingClientRect(), vh = window.innerHeight; return clamp((vh * 0.45 - (r.top + r.height / 2)) / vh, -1, 1); };
  const frame = (now: number) => {
    raf = 0; if (dead || !ready || !seen) return;
    if (!t0) t0 = now; const t = (now - t0) / 1000;
    want = reduce ? 1 : progress(); cur += (want - cur) * 0.11; if (Math.abs(want - cur) < 1e-4) cur = want;
    const k = ease(cur);
    if (cur > 0.05) loadDetail();
    if (saOn > 0) saOn = Math.min(1, saOn + 0.03);
    const spin = (1 - k) * (t * 4);
    /* once settled, the globe keeps turning a little as the section scrolls past */
    turnWant = reduce ? 0 : turnAt(); turn += (turnWant - turn) * 0.11;
    const lon = (-38 + spin) * (1 - k) + (17.5 + turn * 14) * k, lat = 8 * (1 - k) + -22.5 * k;
    const dist = 5.2 - 1.0 * ease((cur - 0.2) / 0.7);
    /* the SADC glow breathes in and out: eased over a long stretch of scroll, then followed slowly, so it swells and ebbs rather than switching */
    { const w = ease((cur - 0.4) / 0.5); hiS += (w - hiS) * (reduce ? 1 : 0.035); if (Math.abs(w - hiS) < 0.0005) hiS = w; }
    /* where Namibia settles: left of the card on wide screens, near the top on phones */
    const asp = canvas.width / canvas.height, wide = window.innerWidth > 860, tx = wide ? (window.innerWidth > 1060 ? (window.innerWidth < 1560 ? 0.2 : 0.26) : 0.3) : 0.5, ty = 0.5;
    const sx = (tx * 2 - 1) * asp * k, sy = (1 - ty * 2) * k;
    gl.uniform2f(U('shift'), sx, sy);
    /* the cloud bank never shows behind the globe: its circle is cut out of the clouds */
    /* the sun sits just behind the globe's upper-left edge: the globe's centre and radius, in the frame's own pixels */
    {
      const w = canvas.width / (canvas.height || 1), hh = host.clientHeight, vz1 = wide ? 0.46 : 0.7;
      host.style.setProperty('--gx', `${((sx / w + 1) / 2 * host.clientWidth).toFixed(1)}px`);
      host.style.setProperty('--gy', `${((1 - sy) / 2 * hh).toFixed(1)}px`);
      host.style.setProperty('--gr', `${(hh / 2 / (Math.sqrt(dist * dist - 1) * vz1)).toFixed(1)}px`);
    }
    if (clouds) {
      const hr = host.getBoundingClientRect(), cr = clouds.getBoundingClientRect(), vz0 = wide ? 0.46 : 0.7;
      clouds.style.setProperty('--mx', `${((sx / asp + 1) / 2 * hr.width + hr.left - cr.left).toFixed(1)}px`);
      clouds.style.setProperty('--my', `${((1 - sy) / 2 * hr.height + hr.top - cr.top).toFixed(1)}px`);
      clouds.style.setProperty('--mr', `${(hr.height / 2 / (Math.sqrt(dist * dist - 1) * vz0)).toFixed(1)}px`);
    }
    gl.uniform2f(U('res'), canvas.width, canvas.height); gl.uniform3f(U('view'), lon * R, lat * R, wide ? 0.46 : 0.7); gl.uniform1f(U('dist'), dist); gl.uniform1f(U('t'), t); gl.uniform1f(U('hi'), hiS); gl.uniform1f(U('sa'), saOn * ease((cur - 0.3) / 0.4));
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    host.style.setProperty('--gk', ease((cur - 0.8) / 0.2).toFixed(3));
    if (pin) {
      const vz = wide ? 0.46 : 0.7, la = lat * R, lo = lon * R;
      const ex = Math.cos(OK[1]) * Math.sin(OK[0]), ey = Math.sin(OK[1]), ez = Math.cos(OK[1]) * Math.cos(OK[0]);
      /* n = rx(lat) * ry(-lon) * e, the inverse of the shader's R = ry(lon) * rx(-lat) */
      const c1 = Math.cos(-lo), s1 = Math.sin(-lo); const ax = c1 * ex + s1 * ez, ay = ey, az = -s1 * ex + c1 * ez;
      const c2 = Math.cos(la), s2 = Math.sin(la); const nx = ax, ny = c2 * ay - s2 * az, nz = s2 * ay + c2 * az;
      const qx = nx / ((dist - nz) * vz), qy = ny / ((dist - nz) * vz);
      const vx = (qx + sx) / asp, vy = qy + sy;
      pin.style.setProperty('--px', `${((vx + 1) * 50).toFixed(2)}%`); pin.style.setProperty('--py', `${((1 - vy) * 50).toFixed(2)}%`);
      pin.style.visibility = nz * dist > 1.02 ? '' : 'hidden';
    }
    raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && ready && seen && !dead) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !ready) load().catch(() => {}); wake(); }, { rootMargin: '300px 0px' });
  io.observe(host);
  const ro = new ResizeObserver(() => { if (ready) size(); }); ro.observe(host);
  return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); canvas.remove(); host.classList.remove('on'); };
}
