import type { ReactNode } from 'react';

/**
 * Hand-drawn line illustrations for the story. Each one is drawn twice: a soft colour wash,
 * slightly offset like watercolour on paper, and a single ink line run through a gentle wobble
 * (the `ink-rough` filter in the layout) so it reads as drawn by hand rather than by a ruler.
 */
const B = '#e3e3e3'; // water and sky
const G = '#b8e08c'; // leaf
const D = '#6db52a'; // deep leaf
const S = '#f6d77a'; // sun

const art: Record<string, ReactNode> = {
  cost: (
    <>
      <rect x="6" y="20" width="26" height="14" rx="2" fill={B} />
      <path d="M32 24h6l4 5v5h-10z" fill={B} />
      <path d="M6 20h26v14H6zM32 24h6l4 5v5H32M4 38h40" />
      <circle cx="13" cy="36" r="3" fill="#fff" /><circle cx="36" cy="36" r="3" fill="#fff" />
      <circle cx="19" cy="13" r="6" fill={S} /><path d="M19 10.5v5M17.5 12h2.6a1.2 1.2 0 0 1 0 2.4H17.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="25" r="15" fill={B} />
      <circle cx="24" cy="25" r="15" />
      <path d="M24 16v9l6 4" />
      <path d="M33 9c4 0 7 3 7 7-4 0-7-3-7-7z" fill={G} /><path d="M33 9c4 0 7 3 7 7M36 12.5l-4 4" />
    </>
  ),
  link: (
    <>
      <path d="M6 34c6-2 10-10 18-10s12 8 18 10v6H6z" fill={G} />
      <path d="M4 40h40M6 34c6-2 10-10 18-10s12 8 18 10" />
      <path d="M24 8v16" strokeDasharray="2 3" />
      <rect x="17" y="6" width="14" height="9" rx="2" fill={B} /><path d="M17 6h14v9H17z" />
    </>
  ),
  fish: (
    <>
      <path d="M6 24c6-8 18-11 27-4l7-6v20l-7-6C24 35 12 32 6 24z" fill={B} />
      <path d="M6 24c6-8 18-11 27-4l7-6v20l-7-6C24 35 12 32 6 24z" />
      <path d="M16 18c3 3 3 9 0 12M22 17c3 4 3 10 0 14" opacity=".6" />
      <circle cx="11.5" cy="22.5" r="1.4" fill="#111111" stroke="none" />
      <circle cx="40" cy="8" r="2" fill="#fff" /><circle cx="35" cy="5" r="1.3" fill="#fff" />
    </>
  ),
  sprout: (
    <>
      <path d="M8 34h32l-3 8H11z" fill={B} />
      <path d="M8 34h32l-3 8H11zM24 34V20" />
      <path d="M24 22c0-7-5-11-12-11 0 7 5 11 12 11z" fill={G} />
      <path d="M24 20c0-6 4-10 11-10 0 6-4 10-11 10z" fill={D} />
      <path d="M24 22c0-7-5-11-12-11 0 7 5 11 12 11zM24 20c0-6 4-10 11-10 0 6-4 10-11 10z" />
    </>
  ),
  greenhouse: (
    <>
      <circle cx="38" cy="10" r="5" fill={S} />
      <path d="M6 40V24c0-8 8-14 18-14s18 6 18 14v16z" fill={B} />
      <path d="M6 40V24c0-8 8-14 18-14s18 6 18 14v16M3 40h42M17 11.5 15 40M31 11.5 33 40M6 26h36" />
      <path d="M11 36c2-4 4-4 5 0M21 36c2-4 4-4 5 0M31 36c2-4 4-4 5 0" stroke={D} />
    </>
  ),
  net: (
    <>
      <path d="M5 40V18l19-9 19 9v22z" fill={B} opacity=".7" />
      <path d="M5 40V18l19-9 19 9v22M3 40h42M5 24h38M5 31h38M14 13.5V40M24 9v31M34 13.5V40" opacity=".85" />
      <path d="M10 40c0-4 2-6 4-6M18 40c0-5 3-7 6-7M30 40c0-4 2-6 4-6" stroke={D} />
      <path d="M14 34c-1-3 0-5 2-6M24 33c-1-3 0-5 2-6" fill={G} stroke={D} />
    </>
  ),
  pack: (
    <>
      <path d="M8 16l16-8 16 8v18l-16 8-16-8z" fill={B} />
      <path d="M8 16l16-8 16 8v18l-16 8-16-8zM8 16l16 8 16-8M24 24v18" />
      <path d="M14 28c0-3 2-5 5-5 0 3-2 5-5 5z" fill={G} />
      <path d="M36 4v8M32 8h8M33.2 5.2l5.6 5.6M38.8 5.2l-5.6 5.6" stroke="#a5a5a5" />
    </>
  ),
  sun: (
    <>
      <circle cx="16" cy="13" r="6" fill={S} />
      <path d="M16 3v2.5M16 20.5V23M6 13h2.5M23.5 13H26M8.9 5.9l1.8 1.8M21.3 18.3l1.8 1.8M8.9 20.1l1.8-1.8M21.3 7.7l1.8-1.8" />
      <path d="M14 30l6-8h22l-6 8z" fill={B} />
      <path d="M14 30l6-8h22l-6 8zM18 26h21M24 22l-3 8M31 22l-3 8M28 30v10M22 40h12" />
    </>
  ),
  check: (
    <>
      <circle cx="24" cy="24" r="16" fill={G} />
      <circle cx="24" cy="24" r="16" />
      <path d="M17 24.5l5 5 9-10" strokeWidth="2.2" />
      <path d="M24 4v3M24 41v3M4 24h3M41 24h3" opacity=".5" />
    </>
  ),
  shield: (
    <>
      <path d="M24 5l15 6v11c0 9-6 16-15 20-9-4-15-11-15-20V11z" fill={B} />
      <path d="M24 5l15 6v11c0 9-6 16-15 20-9-4-15-11-15-20V11z" />
      <path d="M24 31c0-7-5-11-10-11 0 6 4 11 10 11zM24 31c0-6 4-10 9-10 0 5-4 10-9 10zM24 31v4" fill={G} />
    </>
  ),
  chart: (
    <>
      <rect x="10" y="26" width="6" height="14" rx="1" fill={B} />
      <rect x="20" y="20" width="6" height="20" rx="1" fill={B} />
      <rect x="30" y="12" width="6" height="28" rx="1" fill={G} />
      <path d="M6 6v34h36M10 26h6v14M20 20h6v20M30 12h6v28" />
      <path d="M9 20l10-6 9 3 11-9" stroke={D} />
    </>
  ),
  drop: (
    <>
      <path d="M24 6s13 13 13 22a13 13 0 0 1-26 0C11 19 24 6 24 6z" fill={B} />
      <path d="M24 6s13 13 13 22a13 13 0 0 1-26 0C11 19 24 6 24 6z" />
      <path d="M17 30a7 7 0 0 0 6 6" opacity=".7" />
      <path d="M27 24c4 0 7 3 7 7-4 0-7-3-7-7z" fill={G} stroke={D} />
    </>
  ),
  people: (
    <>
      <circle cx="17" cy="16" r="6" fill={B} /><circle cx="32" cy="18" r="5" fill={G} />
      <circle cx="17" cy="16" r="6" /><circle cx="32" cy="18" r="5" />
      <path d="M5 40c1-8 6-12 12-12s11 4 12 12M27 31c2-2 3-3 5-3 5 0 9 4 10 12" />
    </>
  ),
  route: (
    <>
      <path d="M8 10c10 0 6 14 16 14s8 14 16 14" stroke={D} strokeDasharray="3 3" />
      <circle cx="8" cy="10" r="4" fill={B} /><circle cx="8" cy="10" r="4" />
      <path d="M40 30c-3.5 0-6 2.6-6 5.8C34 40 40 45 40 45s6-5 6-9.2c0-3.2-2.5-5.8-6-5.8z" fill={G} />
      <circle cx="40" cy="36" r="1.6" fill="#111111" stroke="none" />
    </>
  ),
  store: (
    <>
      <path d="M7 20v20h34V20" fill={B} />
      <path d="M7 20v20h34V20M5 20l3-11h32l3 11c0 3-2.5 5-5.5 5S32 23 32 20c0 3-2.5 5-5.5 5S21 23 21 20c0 3-2.5 5-5.5 5S10 23 10 20M20 40v-9h8v9" />
      <path d="M33 33c0-3 2-5 5-5 0 3-2 5-5 5z" fill={G} />
    </>
  ),
  globe: (
    <>
      <circle cx="24" cy="24" r="17" fill={B} />
      <path d="M17 12c3 2 3 6 7 7s5 4 3 7-6 2-7 6 1 6-1 7M30 9c-1 3 1 5 4 5s5 3 5 6" fill="none" stroke={D} />
      <circle cx="24" cy="24" r="17" />
    </>
  ),
  leaf: (
    <>
      <path d="M10 38C8 22 18 9 39 8c1 20-10 31-29 30z" fill={G} />
      <path d="M10 38C8 22 18 9 39 8c1 20-10 31-29 30zM10 38L32 15M18 30h8M15 25l3 4M22 22h8" />
    </>
  ),
  herb: (
    <>
      <path d="M24 42V12" />
      <path d="M24 18c-6 0-10-3-11-9 6 0 10 3 11 9zM24 26c6 0 10-3 11-9-6 0-10 3-11 9zM24 34c-6 0-10-3-11-9 6 0 10 3 11 9z" fill={G} />
      <path d="M24 12c-2-3-2-6 0-8 2 2 2 5 0 8z" fill={D} />
      <path d="M17 42h14" />
    </>
  ),
  bowl: (
    <>
      <path d="M6 24h36c0 9-8 16-18 16S6 33 6 24z" fill={B} />
      <path d="M6 24h36c0 9-8 16-18 16S6 33 6 24zM16 40h16" />
      <path d="M14 24c0-5 3-8 7-8 0 5-3 8-7 8zM22 24c1-6 5-9 10-8-1 5-5 8-10 8zM30 24c1-4 4-6 8-5-1 3-4 5-8 5z" fill={G} />
    </>
  ),
  doc: (
    <>
      <path d="M11 5h18l9 9v29H11z" fill="#fff" />
      <path d="M11 5h18l9 9v29H11zM29 5v9h9" />
      <path d="M17 22h15M17 28h15M17 34h9" opacity=".7" />
      <circle cx="34" cy="36" r="6" fill={G} /><path d="M31.5 36l2 2 3.5-4" />
    </>
  ),
};

export type IconName = keyof typeof art;

export function Icon({ name, size = 44 }: { name: IconName; size?: number }) {
  return (
    <svg className="ico" viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className="wash" transform="translate(1.6 1.8)">{art[name]}</g>
      <g className="lines">{art[name]}</g>
    </svg>
  );
}

/** The ink filter shared by every illustration. Rendered once, in the layout. */
export function InkFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="ink-rough" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
