/* A cloud bank drawn from noise, sharp at any width. `night` sits at the foot of the globe band: moonlit cloud against
   the dark, settling into 02. `day` sits at its head, mirrored: daylit cloud hanging from the sky above into the night,
   so neither edge of the band is a straight line. */
export function CloudBank({ id, tone }: { id: string; tone: 'night' | 'day' }) {
  const night = tone === 'night';
  const haze = night ? '0 0 0 0 0.7  0 0 0 0 0.73  0 0 0 0 0.79  0 0 0 4.2 -2.15' : '0 0 0 0 0.86  0 0 0 0 0.91  0 0 0 0 0.96  0 0 0 4.2 -2.15';
  const body = night ? '0 0 0 0 0.78  0 0 0 0 0.81  0 0 0 0 0.84  0 0 0 4.4 -1.95' : '0 0 0 0 0.93  0 0 0 0 0.955  0 0 0 0 0.98  0 0 0 4.4 -1.95';
  return (
    <svg className={`cloudbank cb-${tone}`} viewBox="0 0 1600 400" preserveAspectRatio={night ? "xMidYMax slice" : "none"} aria-hidden="true" focusable="false">
      <defs>
        <filter id={`${id}-a`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.016" numOctaves="6" seed={night ? 7 : 31} /><feColorMatrix values={haze} /></filter>
        <filter id={`${id}-b`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0034 0.013" numOctaves="6" seed={night ? 21 : 44} /><feColorMatrix values={body} /></filter>
        <linearGradient id={`${id}-ma`} x1="0" y1="0" x2="0" y2="1"><stop offset="0.1" stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.7" stopColor="#fff" stopOpacity="0.12" /><stop offset="0.9" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <linearGradient id={`${id}-mb`} x1="0" y1="0" x2="0" y2="1"><stop offset="0.18" stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.66" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.9" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id={`${id}-ka`}><rect width="1600" height="400" fill={`url(#${id}-ma)`} /></mask>
        <mask id={`${id}-kb`}><rect width="1600" height="400" fill={`url(#${id}-mb)`} /></mask>
      </defs>
      <rect width="1600" height="400" filter={`url(#${id}-a)`} mask={`url(#${id}-ka)`} />
      <rect width="1600" height="400" filter={`url(#${id}-b)`} mask={`url(#${id}-kb)`} />
    </svg>
  );
}
