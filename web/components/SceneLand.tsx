/* The land behind "What is next": Okahandja thornbush savanna at dusk, turning into the working farm as the reader
   travels. It is drawn from research and from the site's own pictures: gently rolling plain, camel-thorn and blackthorn
   scrub, golden grass that greens after the rains, a dry river lined with evergreen trees, low rocky koppies; and the farm
   as the site's illustration shows it, with barrel-vault tunnels, a shade-net house, solar strips and red ochre tracks,
   and lime and burgundy lettuce as in its photographs. Layers drift at different speeds; colours are mixed from two states
   by --pp (0 to 1) in the stylesheet. Every shape comes from a seeded generator, and runs well past the frame so a drifting
   layer never shows an edge. */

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
const X0 = -520, X1 = 1720;

/* a ridge line by midpoint displacement: natural and jagged, never the same twice */
function ridge(seed: number, baseY: number, amp: number, rough: number, bottom = 800) {
  const r = rng(seed);
  let pts = [{ x: X0, y: baseY }, { x: X1, y: baseY }];
  let disp = amp;
  for (let it = 0; it < 8; it++) {
    const next: { x: number; y: number }[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      next.push(a, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + (r() - 0.5) * disp });
    }
    next.push(pts[pts.length - 1]);
    pts = next;
    disp *= rough;
  }
  return `M${X0},${bottom} ` + pts.map((p) => `L${f(p.x)},${f(p.y)}`).join(' ') + ` L${X1},${bottom}Z`;
}

/* a camel-thorn tree: forked trunk, wide flat crown of overlapping lobes, a lit upper crown, a dark underside */
function camelthorn(x: number, y: number, k: number, seed: number) {
  const r = rng(seed);
  const trunk = `M${f(x - 5 * k)},${f(y)} C${f(x - 3 * k)},${f(y - 16 * k)} ${f(x - 2 * k)},${f(y - 24 * k)} ${f(x - 17 * k)},${f(y - 40 * k)} L${f(x - 12 * k)},${f(y - 43 * k)} C${f(x - 2 * k)},${f(y - 31 * k)} ${f(x + 1 * k)},${f(y - 27 * k)} ${f(x + 2 * k)},${f(y - 23 * k)} C${f(x + 4 * k)},${f(y - 33 * k)} ${f(x + 14 * k)},${f(y - 40 * k)} ${f(x + 21 * k)},${f(y - 46 * k)} L${f(x + 23 * k)},${f(y - 42 * k)} C${f(x + 14 * k)},${f(y - 34 * k)} ${f(x + 9 * k)},${f(y - 24 * k)} ${f(x + 7 * k)},${f(y - 12 * k)} L${f(x + 6 * k)},${f(y)} Z`;
  const lobes: string[] = [], lit: string[] = [], under: string[] = [];
  for (let i = 0; i < 13; i++) {
    const lx = x + (i - 6) * 9.5 * k + (r() - 0.5) * 8 * k;
    const ly = y - 47 * k - Math.cos((i - 6) * 0.3) * 12 * k + (r() - 0.5) * 6 * k;
    const rx = (13 + r() * 10) * k, ry = (6 + r() * 4) * k;
    lobes.push(`M${f(lx - rx)},${f(ly)}a${f(rx)},${f(ry)} 0 1 0 ${f(rx * 2)},0a${f(rx)},${f(ry)} 0 1 0 ${f(-rx * 2)},0z`);
    lit.push(`M${f(lx - rx * 0.7 + 3 * k)},${f(ly - ry * 0.42)}a${f(rx * 0.7)},${f(ry * 0.5)} 0 1 0 ${f(rx * 1.3)},0a${f(rx * 0.7)},${f(ry * 0.5)} 0 1 0 ${f(-rx * 1.3)},0z`);
    under.push(`M${f(lx - rx * 0.8)},${f(ly + ry * 0.4)}a${f(rx * 0.8)},${f(ry * 0.45)} 0 1 0 ${f(rx * 1.6)},0a${f(rx * 0.8)},${f(ry * 0.45)} 0 1 0 ${f(-rx * 1.6)},0z`);
  }
  return { trunk, canopy: lobes.join(' '), crown: lit.join(' '), under: under.join(' '), sx: x, sy: y, sw: 62 * k };
}

/* tall evergreen riverine trees (ana, wild fig) standing along the dry riverbed */
function riverine(seed: number, x0: number, x1: number, y: number, n: number) {
  const r = rng(seed);
  let body = '', lit = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / (n - 1) + (r() - 0.5) * 14;
    const s = 0.8 + r() * 0.9, h = 44 * s, w = 18 * s;
    body += `M${f(x - 1.6 * s)},${f(y)}L${f(x - 1.2 * s)},${f(y - h * 0.5)}L${f(x + 1.4 * s)},${f(y - h * 0.5)}L${f(x + 1.8 * s)},${f(y)}Z`;
    for (let b = 0; b < 4; b++) {
      const bx = x + (r() - 0.5) * w * 0.9, by = y - h * (0.55 + b * 0.16), br = w * (0.62 - b * 0.08);
      body += `M${f(bx - br)},${f(by)}a${f(br)},${f(br * 0.82)} 0 1 0 ${f(br * 2)},0a${f(br)},${f(br * 0.82)} 0 1 0 ${f(-br * 2)},0z`;
      lit += `M${f(bx - br * 0.3)},${f(by - br * 0.35)}a${f(br * 0.55)},${f(br * 0.4)} 0 1 0 ${f(br * 1.1)},0a${f(br * 0.55)},${f(br * 0.4)} 0 1 0 ${f(-br * 1.1)},0z`;
    }
  }
  return { body, lit };
}

/* blackthorn and sickle-bush scrub: dense round clumps */
function scrub(seed: number, n: number, x0: number, x1: number, y0: number, y1: number, size: number) {
  const r = rng(seed);
  let d = '', lit = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), s = size * (0.45 + r() * ((y - y0) / (y1 - y0) + 0.6));
    d += `M${f(x - s)},${f(y)}q${f(s * 0.1)},${f(-s * 0.95)} ${f(s)},${f(-s * 0.85)}q${f(s * 0.9)},${f(s * 0.05)} ${f(s)},${f(s * 0.85)}z`;
    lit += `M${f(x - s * 0.5)},${f(y - s * 0.45)}q${f(s * 0.4)},${f(-s * 0.55)} ${f(s * 0.95)},${f(-s * 0.3)}q${f(-s * 0.4)},${f(s * 0.05)} ${f(-s * 0.95)},${f(s * 0.3)}z`;
  }
  return { d, lit };
}

/* tufts of grass, larger towards the viewer */
function tufts(seed: number, n: number, x0: number, x1: number, y0: number, y1: number, big: number) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    const y = y0 + r() * (y1 - y0), x = x0 + r() * (x1 - x0), s = 3 + ((y - y0) / (y1 - y0)) * big;
    for (let b = -2; b <= 2; b++) d += `M${f(x + b * s * 0.16)},${f(y)}q${f(b * s * 0.18)},${f(-s * 0.6)} ${f(b * s * 0.4 + (r() - 0.5) * 3)},${f(-s * (0.8 + r() * 0.6))}`;
  }
  return d;
}

/* a rocky koppie: angular, with a lit face and a dark face */
function koppie(x: number, y: number, w: number, h: number, seed: number) {
  const r = rng(seed);
  const peak = { x: x + (r() - 0.5) * w * 0.3, y: y - h };
  const mid = { x: x - w * 0.12, y: y - h * 0.55 };
  const dark = `M${f(x - w)},${f(y)} L${f(x - w * 0.8)},${f(y - h * 0.4)} L${f(mid.x)},${f(mid.y)} L${f(peak.x - w * 0.12)},${f(peak.y + h * 0.08)} L${f(peak.x)},${f(peak.y)} L${f(x + w * 0.05)},${f(y)} Z`;
  const lit = `M${f(peak.x)},${f(peak.y)} L${f(peak.x + w * 0.3)},${f(peak.y + h * 0.18)} L${f(x + w * 0.62)},${f(y - h * 0.32)} L${f(x + w)},${f(y)} L${f(x + w * 0.05)},${f(y)} Z`;
  return { dark, lit };
}

/* bare red earth with cracks, drawn as a jittered grid whose cells shrink towards the horizon */
function cracks(seed: number) {
  const r = rng(seed);
  const rows = [736, 748, 764, 786, 816];
  const pts = rows.map((y, ri) => {
    const cols = 14 + ri * 4, gap = 2400 / cols;
    return Array.from({ length: cols + 2 }, (_, ci) => ({ x: -520 + ci * gap + (r() - 0.5) * gap * 0.55, y: y + (r() - 0.5) * (ri + 1) * 3 }));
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

/* lime and burgundy lettuce heads in raft beds that converge on the horizon, as in the farm photographs */
function lettuce(seed: number) {
  const r = rng(seed);
  const rows = [722, 729, 738, 750, 765, 784, 808];
  const lime: { cx: number; cy: number; rx: number; ry: number }[] = [];
  const red: { cx: number; cy: number; rx: number; ry: number }[] = [];
  rows.forEach((y, ri) => {
    const rx = 2.8 + ri * 2.0, gap = rx * 2.1;
    const target = ri % 3 === 1 ? red : lime;
    for (let x = -520 + (ri % 2) * gap * 0.5; x < 1720; x += gap) target.push({ cx: x + (r() - 0.5) * 2, cy: y + (r() - 0.5) * 1.5, rx: rx * (0.9 + r() * 0.25), ry: rx * 0.62 });
  });
  return { lime, red };
}

const RIDGE1 = ridge(4, 500, 84, 0.54);
const RIDGE2 = ridge(9, 560, 46, 0.52);
const RIDGE3 = ridge(15, 612, 22, 0.5);
const PLAIN = ridge(21, 644, 12, 0.5);
const FARHEDGE = scrub(30, 150, X0, X1, 600, 624, 3.4);
const BUSH_FAR = scrub(5, 150, X0, X1, 650, 690, 7);
const BUSH_NEAR = scrub(9, 70, X0, X1, 690, 724, 12);
const RIVER_TREES = riverine(7, 600, 1100, 660, 12);
const CAMEL = [camelthorn(110, 656, 1.35, 11), camelthorn(570, 668, 0.9, 23), camelthorn(930, 652, 1.05, 37), camelthorn(1170, 670, 0.85, 41), camelthorn(290, 676, 0.6, 53), camelthorn(1380, 662, 0.7, 59), camelthorn(-190, 668, 1.1, 61)];
const GRASS_MID = tufts(21, 90, X0, X1, 660, 728, 12);
const GRASS_FG = tufts(33, 56, X0, X1, 756, 806, 34);
const KOPPIE_SPEC: [number, number, number, number, number][] = [[60, 650, 90, 54, 3], [1330, 648, 110, 62, 5], [1540, 652, 70, 40, 8]];
const KOPPIES = KOPPIE_SPEC.map((s) => koppie(...s));
const CRACKS = cracks(3);
const LET = lettuce(8);
const STARS = (() => { const r = rng(17); return Array.from({ length: 52 }, () => ({ x: r() * 1700 - 250, y: r() * 380, s: 0.5 + r() * 1.4, o: 0.3 + r() * 0.65, t: r() > 0.8 })); })();

/* the farm, as the illustration shows it: seven barrel-vault tunnels side by side, seen at an angle */
const TUNNELS = (() => {
  const n = 7, w = 34, x0 = 596, yb = 708, wall = 8, h = 28, dx = 118, dy = -24;
  let front = `M${x0},${yb}V${yb - wall}`;
  for (let i = 0; i < n; i++) front += `a${w / 2},${h} 0 0 1 ${w},0`;
  front += `V${yb}Z`;
  const roofs: { d: string; k: number }[] = [];
  for (let i = 0; i < n; i++) {
    const px = x0 + i * w + w / 2, py = yb - wall - h;
    roofs.push({ d: `M${px - w / 2},${yb - wall}Q${px - w / 2},${py + 2} ${px},${py}Q${px + w / 2},${py + 2} ${px + w / 2},${yb - wall}L${px + w / 2 + dx},${yb - wall + dy}Q${px + w / 2 + dx},${py + dy + 2} ${px + dx},${py + dy}Q${px - w / 2 + dx},${py + dy + 2} ${px - w / 2 + dx},${yb - wall + dy}Z`, k: i % 2 });
  }
  let ribs = '';
  for (let i = 0; i <= n; i++) ribs += `M${x0 + i * w},${yb}V${yb - wall}`;
  return { front, roofs, ribs };
})();

export function Scene() {
  return (
    <div className="rm-scene" aria-hidden="true">
      <div className="sc-sky sc-dry" />
      <div className="sc-sky sc-wet" />
      <svg className="sc-stars" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMin slice">
        {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} opacity={s.o} className={s.t ? 'tw' : undefined} />)}
      </svg>
      <div className="sc-rays" />
      <div className="sc-sun" />
      <svg className="sc-clouds" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMin slice">
        <defs><filter id="rmBlur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
        <g filter="url(#rmBlur)">
          <ellipse cx="240" cy="250" rx="260" ry="16" /><ellipse cx="430" cy="278" rx="190" ry="11" />
          <ellipse cx="900" cy="214" rx="290" ry="14" /><ellipse cx="1060" cy="248" rx="200" ry="10" /><ellipse cx="640" cy="336" rx="230" ry="9" /><ellipse cx="-60" cy="330" rx="200" ry="9" />
        </g>
      </svg>
      <svg className="sc-far" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="rmFar1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-r1a" /><stop offset="1" className="gs-r1b" /></linearGradient>
          <linearGradient id="rmFar2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-r2a" /><stop offset="1" className="gs-r2b" /></linearGradient>
          <linearGradient id="rmFar3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-r3a" /><stop offset="1" className="gs-r3b" /></linearGradient>
        </defs>
        <path fill="url(#rmFar1)" d={RIDGE1} />
        <path fill="url(#rmFar2)" d={RIDGE2} />
        <path fill="url(#rmFar3)" d={RIDGE3} />
        <path className="c-farbush" fill="currentColor" d={FARHEDGE.d} />
      </svg>
      <svg className="sc-mid" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="rmPlain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-p1" /><stop offset="0.5" className="gs-p2" /><stop offset="1" className="gs-p3" /></linearGradient>
          <linearGradient id="rmHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" className="gs-haze" /></linearGradient>
          <linearGradient id="rmGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4fbff" stopOpacity="0.9" /><stop offset="0.5" stopColor="#bcd7e0" stopOpacity="0.62" /><stop offset="1" stopColor="#5a8b9c" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="rmRoofA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dbe7ee" /><stop offset="1" stopColor="#9db5c2" /></linearGradient>
          <linearGradient id="rmRoofB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b3c6d1" /><stop offset="1" stopColor="#7a95a6" /></linearGradient>
          <linearGradient id="rmPanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5f87ad" /><stop offset="1" stopColor="#1b3b61" /></linearGradient>
          <linearGradient id="rmTank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8aa3a8" /><stop offset="0.5" stopColor="#e4eef0" /><stop offset="1" stopColor="#6e878d" /></linearGradient>
        </defs>
        <path fill="url(#rmPlain)" d={PLAIN} />
        {KOPPIES.map((k, i) => (<g key={i}><path className="c-rock" fill="currentColor" d={k.dark} /><path className="c-rock-lit" fill="currentColor" d={k.lit} /></g>))}
        <path className="c-grass" fill="none" d={GRASS_MID} />
        <path className="c-scrub" fill="currentColor" d={BUSH_FAR.d} />
        <path className="c-scrub-lit" fill="currentColor" d={BUSH_FAR.lit} />
        <path className="c-river" d="M868 652C858 664 842 668 820 678S760 694 722 706 640 730 612 752 560 786 520 806L700 806C706 788 740 770 770 752S838 716 868 692 902 664 888 652Z" />
        <path className="c-river-hl" fill="none" d="M846 668C826 680 782 698 748 716M820 690C790 710 744 730 716 752" />
        <g><path className="c-evergreen" fill="currentColor" d={RIVER_TREES.body} /><path className="c-evergreen-lit" fill="currentColor" d={RIVER_TREES.lit} /></g>
        <rect x={X0} y="600" width={X1 - X0} height="140" fill="url(#rmHaze)" />
        {CAMEL.map((t, i) => (
          <g key={i}>
            <ellipse className="t-shadow" cx={t.sx + 12} cy={t.sy + 3} rx={t.sw} ry={t.sw * 0.11} />
            <path className="c-tree-dark" fill="currentColor" d={t.trunk} />
            <path className="c-tree-dark" fill="currentColor" d={t.canopy} />
            <path className="c-tree-under" fill="currentColor" d={t.under} />
            <path className="c-tree-lite" fill="currentColor" d={t.crown} />
          </g>
        ))}
        <path className="c-scrub" fill="currentColor" d={BUSH_NEAR.d} />
        <path className="c-scrub-lit" fill="currentColor" d={BUSH_NEAR.lit} />

        <g className="wind">
          <path d="M404 690L420 594 436 690M409 668h22M413 644h14M416 620h8M404 690L436 668M436 690L404 668M409 646L431 626" />
          <g className="rotor">
            <circle cx="420" cy="584" r="25" fill="none" />
            <path d="M420 584V556M420 584l24-14M420 584l24 14M420 584v28M420 584l-24 14M420 584l-24-14M420 584l14-25M420 584l-14 25M420 584l14 25M420 584l-14-25" />
          </g>
          <path d="M420 584l-52 4 8-8z" />
          <path d="M448 690h22v-18h-22z" className="wtank" />
        </g>

        <g className="farm">
          <path className="road" d="M560 812L650 744C690 716 760 712 880 704L900 712C790 720 730 728 704 752L690 812Z" />
          <g className="solar">
            {[0, 1, 2].map((s) => (
              <g key={s} transform={`translate(${s * 12} ${s * 17})`}>
                <path d="M900 672L1090 650 1098 660 908 684Z" fill="url(#rmPanel)" stroke="#cfe6f7" strokeOpacity="0.7" strokeWidth="1" />
                <path d="M925 669L933 681M952 666L960 678M979 663L987 675M1006 660L1014 672M1033 657L1041 669M1060 654L1068 666" stroke="#cfe6f7" strokeOpacity="0.55" strokeWidth="0.9" />
                <path d="M904 684v10M1094 660v10" stroke="#243746" strokeWidth="1.6" />
              </g>
            ))}
          </g>
          <g className="houses">
            <path d="M600 712L930 704 930 710 596 718Z" fill="#04131f" opacity="0.3" />
            <path d="M566 668L748 662 776 650 600 654Z" fill="#cdd8dd" stroke="#e8f1f4" strokeOpacity="0.6" strokeWidth="1" />
            <path d="M566 668V678L748 672V662Z" fill="#3d4f5a" opacity="0.8" />
            {TUNNELS.roofs.map((r, i) => <path key={i} d={r.d} fill={r.k ? 'url(#rmRoofB)' : 'url(#rmRoofA)'} stroke="#f2f9fc" strokeOpacity="0.55" strokeWidth="0.8" />)}
            <path d={TUNNELS.front} fill="url(#rmGlass)" stroke="#f2f9fc" strokeOpacity="0.85" strokeWidth="1.3" />
            <path d={TUNNELS.ribs} stroke="#f2f9fc" strokeOpacity="0.6" strokeWidth="1.1" fill="none" />
            <path d="M520 716V700a29,36 0 0 1 58,0V716Z" fill="url(#rmGlass)" stroke="#f2f9fc" strokeOpacity="0.9" strokeWidth="1.4" />
            <path d="M578 700l68-18 0 20Z" fill="url(#rmRoofB)" opacity="0.9" />
            <path d="M532 716V694M549 716V690M566 716V694" stroke="#f2f9fc" strokeOpacity="0.6" strokeWidth="1" />
            <path d="M820 716v-26h42v26z" fill="#d6dfe0" /><path d="M818 690h46l-8-9h-30z" fill="#47585f" /><path d="M820 716v-26h11v26z" fill="#8ea0a4" opacity="0.55" />
            <path d="M872 716v-26a20 6 0 0 1 40 0v26z" fill="url(#rmTank)" /><ellipse cx="892" cy="690" rx="20" ry="5" fill="#62adc8" />
          </g>
        </g>
      </svg>
      <svg className="sc-near" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <radialGradient id="rmLime"><stop offset="0" stopColor="#d5f08a" /><stop offset="1" stopColor="#68b23c" /></radialGradient>
          <radialGradient id="rmRed"><stop offset="0" stopColor="#a8445a" /><stop offset="1" stopColor="#4a1a2c" /></radialGradient>
          <linearGradient id="rmBed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a6a36" stopOpacity="0" /><stop offset="0.12" stopColor="#235c30" /><stop offset="1" stopColor="#12361d" /></linearGradient>
          <linearGradient id="rmEarth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-sa" stopOpacity="0" /><stop offset="0.2" className="gs-sa" /><stop offset="1" className="gs-sb" /></linearGradient>
        </defs>
        <rect className="g-dry" x={X0} y="722" width={X1 - X0} height="100" fill="url(#rmEarth)" />
        <path className="g-crack" d={CRACKS} fill="none" />
        <g className="g-field">
          <rect x={X0} y="716" width={X1 - X0} height="110" fill="url(#rmBed)" />
          {LET.lime.map((l, i) => <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill="url(#rmLime)" />)}
          {LET.red.map((l, i) => <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill="url(#rmRed)" />)}
        </g>
        <path className="c-grass-fg" d={GRASS_FG} fill="none" />
      </svg>
      <div className="sc-motes"><i /><i /><i /><i /><i /><i /><i /><i /></div>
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
