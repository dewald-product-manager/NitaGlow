import type { ReactNode } from 'react';
import type { NavIconName } from './NavIcon';

/* Two-tone milestone icons: a soft filled shape under a clean outline, drawn on a 48 grid so they stay
   readable at 30 px and look intentional at 64 px. Filled parts take the current colour at low opacity. */
const F = { fill: 'currentColor', fillOpacity: 0.2 } as const;

const art: Partial<Record<NavIconName, ReactNode>> = {
  study: (
    <>
      <path d="M13 5h15l8 8v30H13z" {...F} />
      <path d="M28 5v8h8" />
      <path d="M19 37v-6M24 37V25M29 37v-4" />
    </>
  ),
  permit: (
    <>
      <path d="M24 4l16 6.5V23c0 10.5-7 17.5-16 21C15 40.500 8 33.500 8 23V10.500z" {...F} />
      <path d="M16.500 24l5.500 5.500L32 18.500" />
    </>
  ),
  grow: (
    <>
      <path d="M24 43V23" />
      <path d="M24 25c0-9 5.500-14 15-14 0 9-5.500 14-15 14z" {...F} />
      <path d="M24 32c0-6.500-4-10.500-12.500-10.500 0 6.500 4 10.500 12.500 10.500z" {...F} />
      <path d="M13 43h22" />
    </>
  ),
  truck: (
    <>
      <path d="M4 13h25v21H4z" {...F} />
      <path d="M29 20h8l8 8v6H29z" {...F} />
      <circle cx="14" cy="36" r="3.800" fill="#06274a" />
      <circle cx="37" cy="36" r="3.800" fill="#06274a" />
    </>
  ),
  funds: (
    <>
      <path d="M5 13h38v22H5z" {...F} />
      <circle cx="24" cy="24" r="5.500" />
      <path d="M10.500 19v2M37.500 27v2" />
    </>
  ),
  sign: (
    <>
      <path d="M13 5h15l8 8v30H13z" {...F} />
      <path d="M28 5v8h8" />
      <path d="M19 20h10" />
      <path d="M18.500 35c2-3.500 4-5 5.500-5 2.500 0 .5 5.500 3 5.500 1.500 0 2-2 4-3" />
    </>
  ),
  crane: (
    <>
      <path d="M8 43h22" />
      <path d="M15 43V6" />
      <path d="M5 11h36" />
      <path d="M15 6l-9 5M15 6l22 5" />
      <path d="M35 11v11" />
      <path d="M31 22h8v7h-8z" {...F} />
    </>
  ),
  leaf: (
    <>
      <path d="M8 40C8 21 20 9 41 7c-1 21-12 33-33 33z" {...F} />
      <path d="M8 40L27 21" />
    </>
  ),
  check: (
    <>
      <circle cx="24" cy="24" r="18" {...F} />
      <path d="M15 25l7 7 12-14" />
    </>
  ),
  partners: (
    <>
      <circle cx="17.500" cy="24" r="11" {...F} />
      <circle cx="30.500" cy="24" r="11" {...F} />
    </>
  ),
  market: (
    <>
      <path d="M8 40V30h8v10zM20 40V22h8v18zM32 40V26h8v14z" {...F} />
      <path d="M8 17l10-8 8 6 13-10" />
      <path d="M32 5h7v7" />
    </>
  ),
};

export function MilestoneIcon({ name, size = 32 }: { name: NavIconName; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {art[name] ?? null}
    </svg>
  );
}
