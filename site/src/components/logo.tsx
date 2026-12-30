import Link from "next/link";

/*
  Nita Glow logo system (Brand and Range Studio, Dec 2026):
  - Wordmark: lower-case "nita glow". The n is the approved monogram n with
    its peach glint; i/t/a are drawn to match it; "glow" is outlined Jost, set to
    the same height as "nita" (Round 4). Primary logo for nav, footer, checkout.
  - Monogram: the n with its glint, on its own: Nita's button and favicons.
  Colours: plum #39041F (follows currentColor), peach #FBD4B7, ivory #FBF8F2.
*/

export const PEACH = "#FBD4B7";

/** The bespoke n (100 × 82 units). */
export const N_PATH = "M0 7.4 C11.8 5.2 22.1 7.4 27.5 13.1 C30.9 16.7 31.8 21.0 31.8 26.2 L31.8 34.3 C38.5 23.0 48.8 16.0 58.7 16.0 C74.0 16.0 80.3 27.4 80.3 42.1 L80.3 56.8 C80.3 66.7 84.4 73.4 90.5 73.4 C94.1 73.4 97.2 71.0 99.35 67.95 L100 68.25 C96.5 77.2 88.0 81.6 78.4 81.6 C67.9 81.6 61.0 75.4 61.0 65.5 L61.0 43.7 C61.0 31.6 56.1 25.2 48.2 25.2 C38.2 25.2 30.45 35.1 30.45 45.8 L30.45 69.0 C30.45 76.1 32.75 78.0 38.25 78.8 L38.25 80.0 L4.8 80.0 L4.8 78.8 C10.6 78.0 12.4 76.0 12.4 69.0 L12.4 29.5 C12.4 19.6 8.4 11.2 0 8.3 Z";
/** The shared glint: the exact negative-space star from the G. */
export const GLINT_PATH = "M9 34C8.5 40 7 43 4 43.7C7 44.5 8.5 47 9 53C9.6 47 11 44.5 14 43.7C11 43 9.6 40 9 34Z";
/** Places the glint at the n's shoulder, as in the approved monogram. */
const GLINT_ON_N = "translate(73.5 -40.8) scale(1.2)";

/** Monogram n and glint as SVG groups, so they can be animated separately (see Nita). */
export function MonogramPaths({ n = "currentColor", glint = PEACH, nClass, glintClass }: { n?: string; glint?: string; nClass?: string; glintClass?: string }) {
  return (
    <>
      <path className={nClass} fill={n} d={N_PATH} />
      <g transform={GLINT_ON_N}>
        <path className={glintClass} fill={glint} d={GLINT_PATH} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      </g>
    </>
  );
}

/** The "nita glow" wordmark, stacked by default. Plum parts follow the text colour (ivory on plum); the glint stays peach. */
export function Wordmark({ className = "", stacked = true }: { className?: string; stacked?: boolean }) {
  // Stacked is the default: "nita" over "glow". Horizontal: one line.
  return (
    <svg viewBox={stacked ? "-10 -13 296.8 210" : "-10 -13 536.192 110"} className={className} aria-hidden focusable="false">
      <path d="M0 7.4 C11.8 5.2 22.1 7.4 27.5 13.1 C30.9 16.7 31.8 21.0 31.8 26.2 L31.8 34.3 C38.5 23.0 48.8 16.0 58.7 16.0 C74.0 16.0 80.3 27.4 80.3 42.1 L80.3 56.8 C80.3 66.7 84.4 73.4 90.5 73.4 C94.1 73.4 97.2 71.0 99.35 67.95 L100 68.25 C96.5 77.2 88.0 81.6 78.4 81.6 C67.9 81.6 61.0 75.4 61.0 65.5 L61.0 43.7 C61.0 31.6 56.1 25.2 48.2 25.2 C38.2 25.2 30.45 35.1 30.45 45.8 L30.45 69.0 C30.45 76.1 32.75 78.0 38.25 78.8 L38.25 80.0 L4.8 80.0 L4.8 78.8 C10.6 78.0 12.4 76.0 12.4 69.0 L12.4 29.5 C12.4 19.6 8.4 11.2 0 8.3 Z" fill="currentColor" fillRule="evenodd" />
      <path d="M9 34C8.5 40 7 43 4 43.7C7 44.5 8.5 47 9 53C9.6 47 11 44.5 14 43.7C11 43 9.6 40 9 34Z" fill={PEACH} fillRule="evenodd" transform="translate(73.5 -40.8) scale(1.2)" />
      <path d="M0 16.2 C10.8 14.6 20.6 16.4 25.6 22 C28.7 25.5 29.4 30 29.4 35.1 L29.4 69 C29.4 76.1 31.7 78 37.2 78.8 L37.2 80 L3.8 80 L3.8 78.8 C9.6 78 11.4 76 11.4 69 L11.4 36.5 C11.4 27.7 7.8 20.4 0 17.1 Z" fill="currentColor" transform="translate(105 0)" />
      <circle cx="125" cy="2.3" r="7.15" fill="currentColor" />
      <path d="M0 26 C10.4 21.9 18 13.8 21.7 0 L23.7 0 L23.7 21.8 L44.2 21.8 L44.2 25.6 L23.7 25.6 L23.7 58.7 C23.7 67.8 26.9 73.8 33.5 73.8 C38.2 73.8 42.3 71 46 66.6 L47 67.2 C43.4 75.8 36 81.4 26.2 81.4 C13.1 81.4 5.1 74.7 5.1 60.2 L5.1 25.6 L0 25.6 Z" fill="currentColor" transform="translate(145 0)" />
      <path d="M8.1 34.2 C8.1 23.4 20.2 16 36.1 16 C52.7 16 61.3 23.2 61.3 39.1 L61.3 59 C61.3 68.2 64.3 74 70.1 74 C73.7 74 76.6 71.9 78.7 68.2 L79.8 68.8 C76.5 77.1 69.3 81.6 60.9 81.6 C51.8 81.6 45.9 76 43.8 69.5 C38.2 77.4 28.4 81.6 17.5 81.6 C6.5 81.6 0 75.4 0 66.2 C0 52.8 15.6 45.5 42.9 39.2 L42.9 34.6 C42.9 23.2 38.5 19.6 30.1 19.6 C24.4 19.6 17.6 22.4 17.6 26.4 C17.6 29.4 23 30.2 23 35.7 C23 40.2 19.4 43.5 15.1 43.5 C10.9 43.5 8.1 39.6 8.1 34.2 Z M42.9 43 C24.8 47.5 17.5 54.2 17.5 64.8 C17.5 71.4 21.7 75.3 27.4 75.3 C34.1 75.3 40.9 70.7 42.9 65.7 Z" fill="currentColor" fillRule="evenodd" transform="translate(197 0)" />
      <g transform={stacked ? "translate(-269.096 103)" : undefined}>
        <path d="M299.808 67.1652Q299.808 71.4235 303.056 74.7074Q306.304 77.9913 312.072 79.7957Q317.84 81.6 325.344 81.6Q331.84 81.6 337.664 79.6513Q343.488 77.7026 347.184 73.8413Q350.88 69.98 350.88 63.9149V15.0851H341.92V63.9149Q341.92 68.4643 339.4 71.0987Q336.88 73.733 333.072 74.96Q329.264 76.187 325.344 76.187Q320.304 76.187 316.608 74.9239Q312.912 73.6609 310.896 71.6039Q308.88 69.547 308.88 67.1652H299.808ZM298.8 40.0426Q298.8 48.0723 302.272 53.9319Q305.744 59.7915 311.568 62.9383Q317.392 65.7217 324.336 65.7217Q330.832 65.7217 335.648 62.9383Q340.464 59.7915 343.208 53.9319Q345.952 48.0723 345.952 40.0426Q345.952 31.9043 343.208 26.0989Q340.464 20.2936 335.648 17.1468Q330.832 14.0 324.336 14.0Q317.392 14.0 311.568 17.1468Q305.744 20.2936 302.272 26.0989Q298.8 31.9043 298.8 40.0426ZM307.872 40.0426Q307.872 34.2915 310.28 30.2766Q312.688 26.2617 316.72 24.2Q320.752 22.1383 325.456 22.1383Q328.368 22.1383 331.28 23.3319Q334.192 24.5255 336.6 26.8043Q339.008 29.083 340.464 32.3926Q341.92 35.7021 341.92 40.0426Q341.92 45.7936 339.456 49.8085Q336.992 53.8234 333.184 55.8851Q329.376 57.9468 325.456 57.9468Q320.752 57.9468 316.72 55.8851Q312.688 53.8234 310.28 49.8085Q307.872 45.7936 307.872 40.0426Z" fill="currentColor" fillRule="nonzero" />
        <path d="M360.88 -4.85V65.0H369.84V-4.85H360.88Z" fill="currentColor" fillRule="nonzero" />
        <path d="M379.84 40.0426Q379.84 47.5298 383.368 53.4436Q386.896 59.3574 392.944 62.7213Q398.992 65.7217 406.496 65.7217Q414.112 65.7217 420.104 62.7213Q426.096 59.3574 429.624 53.4436Q433.152 47.5298 433.152 40.0426Q433.152 32.4468 429.624 26.5872Q426.096 20.7277 420.104 17.3638Q414.112 14.0 406.496 14.0Q398.992 14.0 392.944 17.3638Q386.896 20.7277 383.368 26.5872Q379.84 32.4468 379.84 40.0426ZM388.912 40.0426Q388.912 34.834 391.208 30.7649Q393.504 26.6957 397.48 24.417Q401.456 22.1383 406.496 22.1383Q411.536 22.1383 415.512 24.417Q419.488 26.6957 421.784 30.7649Q424.08 34.834 424.08 40.0426Q424.08 45.2511 421.784 49.266Q419.488 53.2809 415.512 55.6138Q411.536 57.9468 406.496 57.9468Q401.456 57.9468 397.48 55.6138Q393.504 53.2809 391.208 49.266Q388.912 45.2511 388.912 40.0426Z" fill="currentColor" fillRule="nonzero" />
        <path d="M441.152 15.0851 463.552 67.5261 478.224 32.4468 493.792 67.5261 516.192 15.0851H506.112L493.12 47.7468L478.112 11.2872L464.112 47.5298L451.232 15.0851H441.152Z" fill="currentColor" fillRule="nonzero" />
      </g>
    </svg>
  );
}

/** Just "nita" in the logo lettering (n with its glint, i, t, a): the assistant’s name. */
export function NitaWord({ className = "", label }: { className?: string; label?: string }) {
  return (
    <svg viewBox="-3 -12 286 96" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <path d="M0 7.4 C11.8 5.2 22.1 7.4 27.5 13.1 C30.9 16.7 31.8 21.0 31.8 26.2 L31.8 34.3 C38.5 23.0 48.8 16.0 58.7 16.0 C74.0 16.0 80.3 27.4 80.3 42.1 L80.3 56.8 C80.3 66.7 84.4 73.4 90.5 73.4 C94.1 73.4 97.2 71.0 99.35 67.95 L100 68.25 C96.5 77.2 88.0 81.6 78.4 81.6 C67.9 81.6 61.0 75.4 61.0 65.5 L61.0 43.7 C61.0 31.6 56.1 25.2 48.2 25.2 C38.2 25.2 30.45 35.1 30.45 45.8 L30.45 69.0 C30.45 76.1 32.75 78.0 38.25 78.8 L38.25 80.0 L4.8 80.0 L4.8 78.8 C10.6 78.0 12.4 76.0 12.4 69.0 L12.4 29.5 C12.4 19.6 8.4 11.2 0 8.3 Z" fill="currentColor" fillRule="evenodd" />
      <path d="M9 34C8.5 40 7 43 4 43.7C7 44.5 8.5 47 9 53C9.6 47 11 44.5 14 43.7C11 43 9.6 40 9 34Z" fill={PEACH} fillRule="evenodd" transform="translate(73.5 -40.8) scale(1.2)" />
      <path d="M0 16.2 C10.8 14.6 20.6 16.4 25.6 22 C28.7 25.5 29.4 30 29.4 35.1 L29.4 69 C29.4 76.1 31.7 78 37.2 78.8 L37.2 80 L3.8 80 L3.8 78.8 C9.6 78 11.4 76 11.4 69 L11.4 36.5 C11.4 27.7 7.8 20.4 0 17.1 Z" fill="currentColor" transform="translate(105 0)" />
      <circle cx="125" cy="2.3" r="7.15" fill="currentColor" />
      <path d="M0 26 C10.4 21.9 18 13.8 21.7 0 L23.7 0 L23.7 21.8 L44.2 21.8 L44.2 25.6 L23.7 25.6 L23.7 58.7 C23.7 67.8 26.9 73.8 33.5 73.8 C38.2 73.8 42.3 71 46 66.6 L47 67.2 C43.4 75.8 36 81.4 26.2 81.4 C13.1 81.4 5.1 74.7 5.1 60.2 L5.1 25.6 L0 25.6 Z" fill="currentColor" transform="translate(145 0)" />
      <path d="M8.1 34.2 C8.1 23.4 20.2 16 36.1 16 C52.7 16 61.3 23.2 61.3 39.1 L61.3 59 C61.3 68.2 64.3 74 70.1 74 C73.7 74 76.6 71.9 78.7 68.2 L79.8 68.8 C76.5 77.1 69.3 81.6 60.9 81.6 C51.8 81.6 45.9 76 43.8 69.5 C38.2 77.4 28.4 81.6 17.5 81.6 C6.5 81.6 0 75.4 0 66.2 C0 52.8 15.6 45.5 42.9 39.2 L42.9 34.6 C42.9 23.2 38.5 19.6 30.1 19.6 C24.4 19.6 17.6 22.4 17.6 26.4 C17.6 29.4 23 30.2 23 35.7 C23 40.2 19.4 43.5 15.1 43.5 C10.9 43.5 8.1 39.6 8.1 34.2 Z M42.9 43 C24.8 47.5 17.5 54.2 17.5 64.8 C17.5 71.4 21.7 75.3 27.4 75.3 C34.1 75.3 40.9 70.7 42.9 65.7 Z" fill="currentColor" fillRule="evenodd" transform="translate(197 0)" />
    </svg>
  );
}

/** The n monogram with its peach glint. Square, with built-in clear space trimmed to the ink. */
export function Monogram({ className = "", glint = PEACH }: { className?: string; glint?: string }) {
  return (
    <svg viewBox="-3 -3 106 88" className={className} aria-hidden focusable="false">
      <MonogramPaths glint={glint} />
    </svg>
  );
}

/** Header logo. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Nita Glow home" className={`inline-flex shrink-0 items-center text-ink ${className}`}>
      <Wordmark className="h-full w-auto" />
    </Link>
  );
}
