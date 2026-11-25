/* The land behind "What is next": Okahandja bushveld at dusk turning into a working farm as the reader travels.
   Drawn in layers so they can drift at different speeds. Colours are mixed from two states by --pp (0 to 1) in the
   stylesheet, so nothing here needs script. Shapes are generated from a seeded generator so every build is identical. */

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => n.toFixed(1);

/* a Namib-style dune: sharp crest, long lit slope on the sun side (right), shaded slope on the left */
function dune(x0: number, cx: number, x1: number, cy: number, y0: number) {
  const w0 = cx - x0, w1 = x1 - cx, h = y0 - cy;
  const lit = `M${f(cx)},${f(cy)} C${f(cx + w1 * 0.18)},${f(cy + h * 0.28)} ${f(x1 - w1 * 0.4)},${f(y0 - h * 0.12)} ${f(x1)},${f(y0)} L${f(cx - w0 * 0.22)},${f(y0)} Z`;
  const shade = `M${f(x0)},${f(y0)} C${f(x0 + w0 * 0.3)},${f(y0 - h * 0.18)} ${f(cx - w0 * 0.22)},${f(cy + h * 0.1)} ${f(cx)},${f(cy)} L${f(cx - w0 * 0.22)},${f(y0)} Z`;
  return { lit, shade };
}

/* a camel-thorn tree: forked trunk, a flat canopy built from overlapping lobes, a lit crown */
function tree(x: number, y: number, k: number, seed: number) {
  const r = rng(seed);
  const trunk = `M${f(x - 4 * k)},${f(y)} C${f(x - 3 * k)},${f(y - 16 * k)} ${f(x - 2 * k)},${f(y - 24 * k)} ${f(x - 14 * k)},${f(y - 38 * k)} L${f(x - 10 * k)},${f(y - 40 * k)} C${f(x - 2 * k)},${f(y - 30 * k)} ${f(x + 1 * k)},${f(y - 26 * k)} ${f(x + 2 * k)},${f(y - 22 * k)} C${f(x + 4 * k)},${f(y - 32 * k)} ${f(x + 12 * k)},${f(y - 38 * k)} ${f(x + 18 * k)},${f(y - 42 * k)} L${f(x + 20 * k)},${f(y - 39 * k)} C${f(x + 12 * k)},${f(y - 33 * k)} ${f(x + 8 * k)},${f(y - 24 * k)} ${f(x + 6 * k)},${f(y - 12 * k)} L${f(x + 5 * k)},${f(y)} Z`;
  const lobes: string[] = [];
  const lit: string[] = [];
  for (let i = 0; i < 9; i++) {
    const lx = x + (i - 4) * 11 * k + (r() - 0.5) * 8 * k;
    const ly = y - 44 * k - Math.cos((i - 4) * 0.35) * 10 * k + (r() - 0.5) * 6 * k;
    const rx = (15 + r() * 9) * k, ry = (7 + r() * 4) * k;
    lobes.push(`M${f(lx - rx)},${f(ly)}a${f(rx)},${f(ry)} 0 1 0 ${f(rx * 2)},0a${f(rx)},${f(ry)} 0 1 0 ${f(-rx * 2)},0z`);
    lit.push(`M${f(lx - rx * 0.7 + 3 * k)},${f(ly - ry * 0.45)}a${f(rx * 0.7)},${f(ry * 0.5)} 0 1 0 ${f(rx * 1.3)},0a${f(rx * 0.7)},${f(ry * 0.5)} 0 1 0 ${f(-rx * 1.3)},0z`);
  }
  return { trunk, canopy: lobes.join(' '), crown: lit.join(' ') };
}

/* low scrub: small irregular clumps scattered along a band */
function scrub(seed: number, n: number, x0: number, x1: number, y0: number, y1: number, size: number) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), s = size * (0.5 + r() * ((y - y0) / (y1 - y0) + 0.5));
    d += `M${f(x - s)},${f(y)}q${f(s * 0.3)},${f(-s * 0.9)} ${f(s)},${f(-s * 0.7)}q${f(s * 0.8)},${f(-s * 0.1)} ${f(s)},${f(s * 0.7)}z`;
  }
  return d;
}

/* cracked earth: a jittered grid whose cells shrink towards the horizon, outlined as cracks */
function cracks(seed: number) {
  const r = rng(seed);
  const rows = [704, 716, 732, 754, 782, 820];
  const pts: { x: number; y: number }[][] = rows.map((y, ri) => {
    const cols = 12 + ri * 3, gap = 1500 / cols;
    return Array.from({ length: cols + 2 }, (_, ci) => ({ x: -150 + ci * gap + (r() - 0.5) * gap * 0.5, y: y + (r() - 0.5) * (ri + 1) * 3 }));
  });
  let d = '';
  pts.forEach((row, ri) => {
    row.forEach((p, ci) => {
      if (ci) d += `M${f(row[ci - 1].x)},${f(row[ci - 1].y)}L${f(p.x)},${f(p.y)}`;
      if (ri) { const up = pts[ri - 1][Math.min(ci, pts[ri - 1].length - 1)]; d += `M${f(p.x)},${f(p.y)}L${f(up.x)},${f(up.y)}`; }
    });
  });
  return d;
}

/* lettuce heads in rows that converge on the horizon */
function lettuce(seed: number) {
  const r = rng(seed);
  const rows = [706, 712, 719, 728, 739, 753, 771, 793];
  const out: { cx: number; cy: number; rx: number; ry: number; a: number }[] = [];
  rows.forEach((y, ri) => {
    const rx = 2.4 + ri * 1.45, gap = rx * 2.3;
    for (let x = -60 + (ri % 2) * gap * 0.5; x < 1280; x += gap) out.push({ cx: x + (r() - 0.5) * 2, cy: y + (r() - 0.5) * 2, rx, ry: rx * 0.62, a: 0.75 + r() * 0.25 });
  });
  return out;
}

const TREES = [tree(120, 616, 1.25, 11), tree(540, 622, 0.9, 23), tree(910, 614, 1.0, 37), tree(1120, 624, 0.75, 41)];
const DUNES = [
  { ...dune(-120, 150, 560, 560, 700), z: 'a' },
  { ...dune(380, 760, 1320, 540, 704), z: 'b' },
  { ...dune(-40, 420, 880, 620, 712), z: 'c' },
];
const SCRUB1 = scrub(5, 70, 0, 1200, 640, 700, 9);
const SCRUB2 = scrub(9, 40, 0, 1200, 676, 712, 14);
const CRACKS = cracks(3);
const LETTUCE = lettuce(8);
const STARS = (() => { const r = rng(17); return Array.from({ length: 34 }, () => ({ x: r() * 1200, y: r() * 360, s: 0.6 + r() * 1.3, o: 0.35 + r() * 0.6 })); })();

export function Scene() {
  return (
    <div className="rm-scene" aria-hidden="true">
      <div className="sc-sky sc-dry" />
      <div className="sc-sky sc-wet" />
      <svg className="sc-stars" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMin slice">
        {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} opacity={s.o} />)}
      </svg>
      <div className="sc-sun" />
      <svg className="sc-clouds" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMin slice">
        <defs><filter id="rmBlur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
        <g filter="url(#rmBlur)">
          <ellipse cx="260" cy="250" rx="230" ry="16" /><ellipse cx="420" cy="276" rx="180" ry="11" />
          <ellipse cx="860" cy="210" rx="260" ry="14" /><ellipse cx="1010" cy="246" rx="190" ry="10" /><ellipse cx="640" cy="330" rx="210" ry="9" />
        </g>
      </svg>
      <svg className="sc-far" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="rmFar1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-r1a" /><stop offset="1" className="gs-r1b" /></linearGradient>
          <linearGradient id="rmFar2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-r2a" /><stop offset="1" className="gs-r2b" /></linearGradient>
        </defs>
        <path fill="url(#rmFar1)" d="M0 560L70 520 150 536 240 488 310 506 400 458 470 482 540 466 600 500 690 440H770L800 486 880 470 960 500 1040 462 1120 490 1200 470V800H0Z" />
        <path fill="url(#rmFar2)" d="M0 600L100 566 190 590 300 548 380 574 480 530 570 566 660 540 750 584 850 552 940 580 1040 544 1130 572 1200 556V800H0Z" />
      </svg>
      <svg className="sc-mid" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="rmHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" className="gs-haze" /></linearGradient>
          <linearGradient id="rmGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.45" stopColor="#bfe6ee" stopOpacity="0.5" /><stop offset="1" stopColor="#3b8794" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="rmPanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fb7d6" /><stop offset="1" stopColor="#1e4d78" /></linearGradient>
        </defs>
        {DUNES.map((d, i) => (
          <g key={i}>
            <path className="c-dune-shd" fill="currentColor" d={d.shade} />
            <path className="c-dune-lit" fill="currentColor" d={d.lit} />
          </g>
        ))}
        <path className="c-scrub" fill="currentColor" d={SCRUB1} />
        <rect x="0" y="560" width="1200" height="150" fill="url(#rmHaze)" />
        {TREES.map((t, i) => (
          <g key={i}>
            <path className="c-tree-dark" fill="currentColor" d={t.trunk} />
            <path className="c-tree-dark" fill="currentColor" d={t.canopy} />
            <path className="c-tree-lite" fill="currentColor" d={t.crown} />
          </g>
        ))}
        <path className="c-scrub" fill="currentColor" d={SCRUB2} />

        <g className="wind">
          <path d="M404 662L420 566 436 662M409 640h22M413 616h14M416 592h8M404 662L436 640M436 662L404 640M409 618L431 598" />
          <g className="rotor">
            <circle cx="420" cy="556" r="25" fill="none" />
            <path d="M420 556V528M420 556l24-14M420 556l24 14M420 556v28M420 556l-24 14M420 556l-24-14M420 556l14-25M420 556l-14 25M420 556l14 25M420 556l-14-25" />
          </g>
          <path d="M420 556l-52 4 8-8z" />
          <path d="M448 662h22v-18h-22z" className="wtank" />
        </g>

        <g className="farm">
          <g className="solar">
            {[0, 1].map((row) => (
              <g key={row} transform={`translate(${row * 10} ${row * 14})`}>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <g key={i}>
                    <path d={`M${490 + i * 42} ${604}l36-6 5 17-36 6z`} fill="url(#rmPanel)" stroke="#d6f0ff" strokeOpacity="0.8" strokeWidth="1.2" />
                    <path d={`M${490 + i * 42 + 12} ${602}v17M${490 + i * 42 + 24} ${600}v17`} stroke="#d6f0ff" strokeOpacity="0.45" strokeWidth="0.8" />
                  </g>
                ))}
              </g>
            ))}
          </g>
          <g className="houses">
            {[500, 640].map((x, i) => (
              <g key={x} transform={`translate(${x} ${i * 6})`}>
                <path d="M0 704V684a62 40 0 0 1 124 0v20z" fill="url(#rmGlass)" stroke="#e9fbff" strokeOpacity="0.8" strokeWidth="1.6" />
                <path d="M124 704V684a62 40 0 0 0 0 0l86-10v30z" fill="url(#rmGlass)" stroke="#e9fbff" strokeOpacity="0.55" strokeWidth="1.2" />
                <path d="M20 704V670M40 704V660M62 704V656M84 704V660M104 704V670M124 684l86-10M124 704l86-0M150 704V680M176 704V677" fill="none" stroke="#e9fbff" strokeOpacity="0.5" strokeWidth="1.2" />
                <path d="M0 704h124" stroke="#0a2b3e" strokeOpacity="0.35" strokeWidth="3" />
              </g>
            ))}
            <g>
              <path d="M820 704v-28h44v28z" fill="#cfd9d9" /><path d="M818 676h48l-8-10h-32z" fill="#4b5b64" />
              <path d="M872 704v-22a20 6 0 0 1 40 0v22z" fill="#b8c8cc" /><ellipse cx="892" cy="682" rx="20" ry="5" fill="#5da7c2" />
            </g>
          </g>
        </g>
      </svg>
      <svg className="sc-near" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="rmSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-sa" /><stop offset="1" className="gs-sb" /></linearGradient>
          <linearGradient id="rmField" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4c9a3e" /><stop offset="1" stopColor="#1f5f2c" /></linearGradient>
          <radialGradient id="rmHead"><stop offset="0" stopColor="#c8ef8c" /><stop offset="1" stopColor="#56a43c" /></radialGradient>
          <clipPath id="rmGround"><path d="M0 800V702C200 690 400 712 600 700S1000 690 1200 704V800Z" /></clipPath>
        </defs>
        <g clipPath="url(#rmGround)">
          <rect className="g-dry" x="0" y="680" width="1200" height="130" fill="url(#rmSand)" />
          <path className="g-crack" d={CRACKS} fill="none" />
          <g className="g-field">
            <rect x="0" y="680" width="1200" height="130" fill="url(#rmField)" />
            {LETTUCE.map((l, i) => <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill="url(#rmHead)" opacity={l.a} />)}
          </g>
        </g>
        <path className="g-edge" d="M0 702C200 690 400 712 600 700S1000 690 1200 704" fill="none" />
      </svg>
      <div className="sc-birds"><svg viewBox="0 0 60 20"><path d="M2 12q8-10 14-2 6-8 14 2M34 6q6-8 11-1 5-6 11 1" /></svg></div>
      <div className="sc-haze" />
      <div className="sc-grain" />
      <div className="rm-era">
        <span className="era-k">The land, then and now</span>
        <span className="era-l"><b data-e="0">Bare land</b><b data-e="1">Groundwork</b><b data-e="2">A working farm</b></span>
        <span className="era-bar"><i /></span>
      </div>
    </div>
  );
}
