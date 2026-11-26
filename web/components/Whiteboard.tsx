/* The whiteboard behind the journal: the working notes of the people who run the farm, in marker, in strips above,
   between and below the two articles taped to it. Every figure is one the site states elsewhere or one from the FAO
   aquaponics manual (Technical Paper 589) that the articles cite. */

type Note = { x: number; y: number; r?: number; s?: number; c?: string; t: string; m?: boolean };

const STRIPS: { notes: Note[]; art?: 'loop' | 'box' | 'ring' }[] = [
  {
    art: 'box',
    notes: [
      { x: 40, y: 74, r: -2, s: 54, c: 'b', t: 'AQUAPONICS = fish + bacteria + plants' },
      { x: 52, y: 160, r: -1, s: 36, c: 'k', t: '2NH₄⁺ + 3O₂ → 2NO₂⁻ + 4H⁺ + 2H₂O' },
      { x: 620, y: 156, r: -4, s: 28, c: 'r', t: 'Nitrosomonas' },
      { x: 52, y: 226, r: -1, s: 36, c: 'k', t: '2NO₂⁻ + O₂ → 2NO₃⁻' },
      { x: 400, y: 226, r: -4, s: 28, c: 'r', t: 'Nitrobacter' },
      { x: 900, y: 84, r: 2, s: 40, c: 'g', t: 'feed : area ≈ 40–50 g/m²/day', m: true },
      { x: 930, y: 130, r: 2, s: 28, c: 'g', t: '(leafy greens, raft beds)', m: true },
      { x: 1010, y: 214, r: -3, s: 34, c: 'k', t: 'pH 6–7 ✓   DO > 5 mg/L ✓', m: true },
    ],
  },
  {
    art: 'loop',
    notes: [
      { x: 60, y: 120, r: -3, s: 38, c: 'k', t: 'tilapia 27–30 °C' },
      { x: 70, y: 190, r: -2, s: 30, c: 'b', t: 'Okahandja → Windhoek: 70 km' },
      { x: 540, y: 64, r: 2, s: 28, c: 'b', t: 'fish → NH₃' },
      { x: 530, y: 254, r: 2, s: 28, c: 'b', t: 'NO₃⁻ → plants' },
      { x: 1000, y: 150, r: -6, s: 46, c: 'g', t: '≈ 90% less water*', m: true },
    ],
  },
  {
    art: 'ring',
    notes: [
      { x: 50, y: 110, r: 1, s: 46, c: 'b', t: '9 800 m² under cover' },
      { x: 520, y: 120, r: -2, s: 34, c: 'k', t: 'lettuce @ 20 °C → 25–30 ml CO₂/kg/h', m: true },
      { x: 1040, y: 100, r: 3, s: 44, c: 'r', t: 'keep it COLD!' },
      { x: 1036, y: 156, r: 3, s: 32, c: 'r', t: '0 °C → 3–4 weeks' },
    ],
  },
];

export function WhiteboardStrip({ n }: { n: number }) {
  const s = STRIPS[n];
  return (
    <svg className={`wb-strip s${n}`} viewBox="0 0 1400 260" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <g filter="url(#wbInk)">
        {s.notes.map((t, i) => (
          <text key={i} className={`wb-t wb-${t.c ?? 'k'}${t.m ? ' m' : ''}`} x={t.x} y={t.y} fontSize={t.s} transform={`rotate(${t.r ?? 0} ${t.x} ${t.y})`}>{t.t}</text>
        ))}
        {s.art === 'box' && <><path className="wb-ul wb-r" d="M42 90C220 96 440 86 700 92" /><path className="wb-box" d="M36 118C300 114 560 120 790 116L794 246C520 250 300 244 40 248Z" /></>}
        {s.art === 'loop' && (
          <g className="wb-sk">
            <ellipse cx="610" cy="150" rx="150" ry="68" fill="none" />
            <path d="M752 128C764 150 760 176 736 194" fill="none" markerEnd="url(#wbArr)" />
            <path d="M468 172C458 150 462 124 486 106" fill="none" markerEnd="url(#wbArr)" />
            <path className="wb-ul wb-g m" d="M1000 170C1110 176 1230 168 1360 174" />
          </g>
        )}
        {s.art === 'ring' && <ellipse className="wb-ul wb-r" cx="1150" cy="118" rx="150" ry="62" />}
      </g>
      {n === 1 && <g className="wb-ghost"><text x="830" y="70" transform="rotate(-3 830 70)">Q = 2.4 m³/h ?</text><text x="300" y="250" transform="rotate(2 300 250)">harvest wk 6–7</text></g>}
    </svg>
  );
}

/** The board itself: aluminium frame, a faint sheen, and the marker tray along the bottom. */
export function WhiteboardFrame() {
  return (
    <div className="wb-board" aria-hidden="true">
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          {/* marker ink: the edge of each stroke a little wobbly, the ink pooling darker at the edges and thinner in the middle */}
          <filter id="wbInk" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="1.4" result="d" />
            <feMorphology in="d" operator="erode" radius=".6" result="core" />
            <feComposite in="d" in2="core" operator="out" result="rim" />
            <feTurbulence type="fractalNoise" baseFrequency="2.2 .35" numOctaves="2" seed="9" result="streak" />
            <feColorMatrix in="streak" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.9 1.25" result="cov" />
            <feComposite in="core" in2="cov" operator="in" result="core2" />
            <feMerge><feMergeNode in="core2" /><feMergeNode in="rim" /><feMergeNode in="rim" /></feMerge>
          </filter>
          <marker id="wbArr" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L10 6L1 11" fill="none" stroke="#1f5fae" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></marker>
        </defs>
      </svg>
      <span className="wb-tray">
        {(['#1f5fae', '#22262b', '#c2312a', '#2b7a3a'] as const).map((c, i) => (
          <svg key={c} className="wb-pen" viewBox="0 0 220 34" style={{ left: `${6 + i * 9.5}%`, rotate: `${[-1.5, 2, -0.8, 1.2][i]}deg` }} aria-hidden="true">
            <defs>
              <linearGradient id={`wbBar${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".35" stopColor="#eef0f2" /><stop offset=".7" stopColor="#c9ced3" /><stop offset="1" stopColor="#9aa1a8" /></linearGradient>
              <linearGradient id={`wbCap${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".3" stopColor={c} /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
            </defs>
            <ellipse cx="112" cy="31" rx="104" ry="3" fill="rgba(0,0,0,.22)" />
            <path d="M6 9H150V27H6C3 27 2 24 2 18S3 9 6 9Z" fill={`url(#wbBar${i})`} />
            <rect x="34" y="9" width="64" height="18" fill={c} opacity=".9" />
            <rect x="34" y="9" width="64" height="18" fill={`url(#wbCap${i})`} opacity=".55" />
            <path d="M150 7H196C202 7 206 12 206 18S202 29 196 29H150Z" fill={c} />
            <path d="M150 7H196C202 7 206 12 206 18S202 29 196 29H150Z" fill={`url(#wbCap${i})`} />
            <rect x="160" y="3" width="30" height="5" rx="2" fill={c} />
            <path d="M150 7V29" stroke="rgba(0,0,0,.25)" strokeWidth="1.5" />
          </svg>
        ))}
        <span className="wb-eraser"><i /></span>
      </span>
    </div>
  );
}
