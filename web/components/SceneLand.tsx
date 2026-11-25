/* A Namibian dryland scene for "What is next": gravel plains, red dunes, koppies and a seasonal river
   that gathers into a green, water-fed refuge as the journey advances. Layers drift at different speeds;
   colours and water levels blend through --pp (0 to 1). */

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

/* sun-baked alluvial soil, drawn as a jittered grid whose cells shrink towards the horizon */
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

/* fine reeds and sedges gather along the water's edge as the river returns */
function reeds(seed: number) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < 135; i++) {
    const x = 485 + r() * 390, y = 665 + r() * 116, h = 7 + r() * 29, lean = (r() - 0.5) * 12;
    d += `M${f(x)},${f(y)}q${f(lean)},${f(-h * 0.6)} ${f(lean + (r() - 0.5) * 5)},${f(-h)}M${f(x)},${f(y)}q${f(-lean)},${f(-h * 0.5)} ${f(-lean + (r() - 0.5) * 4)},${f(-h * 0.82)}`;
  }
  return d;
}

const RIDGE1 = ridge(4, 500, 84, 0.54);
const RIDGE2 = ridge(9, 560, 46, 0.52);
const RIDGE3 = ridge(15, 612, 22, 0.5);
const PLAIN = ridge(21, 644, 12, 0.5);
const FAR_SCRUB = scrub(30, 150, X0, X1, 600, 624, 3.4);
const BUSH_FAR = scrub(5, 150, X0, X1, 650, 690, 7);
const BUSH_NEAR = scrub(9, 70, X0, X1, 690, 724, 12);
const RIVER_TREES = riverine(7, 600, 1100, 660, 12);
const CAMEL = [camelthorn(110, 656, 1.35, 11), camelthorn(570, 668, 0.9, 23), camelthorn(930, 652, 1.05, 37), camelthorn(1170, 670, 0.85, 41), camelthorn(290, 676, 0.6, 53), camelthorn(1380, 662, 0.7, 59), camelthorn(-190, 668, 1.1, 61)];
const GRASS_MID = tufts(21, 90, X0, X1, 660, 728, 12);
const GRASS_FG = tufts(33, 56, X0, X1, 756, 806, 34);
const CRACKS = cracks(42);
const REEDS = reeds(77);
const KOPPIE_SPEC: [number, number, number, number, number][] = [[60, 650, 90, 54, 3], [1330, 648, 110, 62, 5], [1540, 652, 70, 40, 8]];
const KOPPIES = KOPPIE_SPEC.map((s) => koppie(...s));

export function Scene() {
  return (
    <div className="rm-scene" aria-hidden="true">
      <div className="sc-sky sc-dry" />
      <div className="sc-sky sc-wet" />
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
        <path className="c-far-scrub" fill="currentColor" d={FAR_SCRUB.d} />
      </svg>
      <svg className="sc-mid" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="rmPlain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-p1" /><stop offset="0.5" className="gs-p2" /><stop offset="1" className="gs-p3" /></linearGradient>
          <linearGradient id="rmHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" className="gs-haze" /></linearGradient>
        </defs>
        <path fill="url(#rmPlain)" d={PLAIN} />
        {KOPPIES.map((k, i) => (<g key={i}><path className="c-rock" fill="currentColor" d={k.dark} /><path className="c-rock-lit" fill="currentColor" d={k.lit} /></g>))}
        <path className="c-grass" fill="none" d={GRASS_MID} />
        <path className="c-scrub" fill="currentColor" d={BUSH_FAR.d} />
        <path className="c-scrub-lit" fill="currentColor" d={BUSH_FAR.lit} />
        <path className="c-river" d="M871 650C858 661 850 669 828 674S785 681 765 693C744 706 758 714 734 725S692 733 672 749C652 766 655 780 628 806L780 806C783 784 788 772 806 755S836 737 842 720C850 699 878 694 889 678S894 658 883 650Z" />
        <path className="c-river-hl" fill="none" d="M852 664C831 676 806 679 786 692M773 713C755 726 722 733 700 750M715 765C699 777 686 788 678 801" />
        <g className="oasis-trees"><path className="c-evergreen" fill="currentColor" d={RIVER_TREES.body} /><path className="c-evergreen-lit" fill="currentColor" d={RIVER_TREES.lit} /></g>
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

      </svg>
      <svg className="sc-near" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="rmWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8bc4be" stopOpacity="0.88" /><stop offset="1" stopColor="#286e78" stopOpacity="0.92" /></linearGradient>
          <linearGradient id="rmEarth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gs-sa" stopOpacity="0" /><stop offset="0.2" className="gs-sa" /><stop offset="1" className="gs-sb" /></linearGradient>
        </defs>
        <rect className="g-dry" x={X0} y="722" width={X1 - X0} height="100" fill="url(#rmEarth)" />
        <path className="g-crack" d={CRACKS} fill="none" />
        <path className="g-water" fill="url(#rmWater)" d="M785 731C752 740 741 756 706 768S655 791 644 824H857C837 799 846 783 822 764S809 741 785 731Z" />
        <path className="g-waterline" d="M786 740C757 749 746 762 716 773M795 754C779 761 771 770 751 778" />
        <path className="g-reeds" d={REEDS} />
        <path className="c-grass-fg" d={GRASS_FG} fill="none" />
      </svg>
      <div className="sc-birds"><svg viewBox="0 0 60 20"><path d="M2 12q8-10 14-2 6-8 14 2M34 6q6-8 11-1 5-6 11 1" /></svg></div>
      <div className="sc-haze" />
      <div className="sc-grain" />
      <div className="rm-era">
        <span className="era-k">A changing landscape</span>
        <span className="era-l"><b data-e="0">Dry season</b><b data-e="1">The river returns</b><b data-e="2">An oasis takes root</b></span>
        <span className="era-bar"><i /></span>
      </div>
    </div>
  );
}
