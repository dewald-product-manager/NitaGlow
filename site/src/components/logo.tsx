import Link from "next/link";

/*
  Nita Glow logo system (Brand and Range Studio, Dec 2026):
  - Wordmark: lower-case "nita glow". The n is the approved monogram n with
    its peach glint; i/t/a are drawn to match it; "glow" is Jost Regular,
    outlined. Primary logo for nav, footer and checkout.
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

/** The "nita glow" wordmark. Plum parts follow the text colour (ivory on plum); the glint stays peach. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-10 -16 458 117" className={className} aria-hidden focusable="false">
      <path d="M0 7.4 C11.8 5.2 22.1 7.4 27.5 13.1 C30.9 16.7 31.8 21.0 31.8 26.2 L31.8 34.3 C38.5 23.0 48.8 16.0 58.7 16.0 C74.0 16.0 80.3 27.4 80.3 42.1 L80.3 56.8 C80.3 66.7 84.4 73.4 90.5 73.4 C94.1 73.4 97.2 71.0 99.35 67.95 L100 68.25 C96.5 77.2 88.0 81.6 78.4 81.6 C67.9 81.6 61.0 75.4 61.0 65.5 L61.0 43.7 C61.0 31.6 56.1 25.2 48.2 25.2 C38.2 25.2 30.45 35.1 30.45 45.8 L30.45 69.0 C30.45 76.1 32.75 78.0 38.25 78.8 L38.25 80.0 L4.8 80.0 L4.8 78.8 C10.6 78.0 12.4 76.0 12.4 69.0 L12.4 29.5 C12.4 19.6 8.4 11.2 0 8.3 Z" fill="currentColor" fillRule="evenodd" />
      <path d="M9 34C8.5 40 7 43 4 43.7C7 44.5 8.5 47 9 53C9.6 47 11 44.5 14 43.7C11 43 9.6 40 9 34Z" fill={PEACH} fillRule="evenodd" transform="translate(73.5 -40.8) scale(1.2)" />
      <path d="M1 27Q12 26 18 23V71Q18 78 25 78V80H0V78Q7 78 7 71V36Q7 29 1 29Z" fill="currentColor" fillRule="evenodd" transform="translate(106 -10) scale(1.37 1.125)" />
      <circle cx="122.5" cy="1.1" r="7.7" fill="currentColor" />
      <path d="M0 25C9 22 14 16 16 6H18V25H33V28H18V66C18 78 26 81 34 71L36 72C33 78 28 81 21 81Q7 81 7 67V28H0Z" fill="currentColor" fillRule="evenodd" transform="translate(144 -10) scale(1.37 1.125)" />
      <path d="M5 38C5 28 16 23 28 23C42 23 47 29 47 40V70C47 77 50 79 55 74L56 76C53 80 50 81 45 81Q37 81 36 72Q29 81 18 81C8 81 2 75 2 67C2 53 17 51 36 45V39C36 29 33 25.6 25 25.6C19 25.6 14 28 14 31C14 34 17 35 17 38A6 6 0 0 1 5 38Z M36 48C21 53 14 55 14 66C14 78 26 81 36 69Z" fill="currentColor" fillRule="evenodd" transform="translate(195 -10) scale(1.37 1.125)" />
      <g transform="translate(298 76)">
      <path d="M44 -30Q44 -89 73.0 -134.5Q102 -180 153.5 -205.0Q205 -230 272 -230Q330 -230 382.0 -203.0Q434 -176 467.0 -122.5Q500 -69 500 10V460H420V10Q420 -48 397.5 -84.5Q375 -121 341.0 -138.0Q307 -155 272 -155Q227 -155 194.0 -137.5Q161 -120 143.0 -91.5Q125 -63 125 -30ZM35 230Q35 156 66.0 102.0Q97 48 149.0 19.0Q201 -10 263 -10Q321 -10 364.0 19.0Q407 48 431.5 102.0Q456 156 456 230Q456 305 431.5 358.5Q407 412 364.0 441.0Q321 470 263 470Q201 470 149.0 441.0Q97 412 66.0 358.5Q35 305 35 230ZM116 230Q116 283 137.5 320.0Q159 357 195.0 376.0Q231 395 273 395Q299 395 325.0 384.0Q351 373 372.5 352.0Q394 331 407.0 300.5Q420 270 420 230Q420 177 398.0 140.0Q376 103 342.0 84.0Q308 65 273 65Q231 65 195.0 84.0Q159 103 137.5 140.0Q116 177 116 230Z" fill="currentColor" fillRule="nonzero" transform="translate(0.0000 0) scale(0.0650000 -0.0650000)" />
      <path d="M75 780V0H155V780Z" fill="currentColor" fillRule="nonzero" transform="translate(39.8500 0) scale(0.0650000 -0.0650000)" />
      <path d="M35 230Q35 161 66.5 106.5Q98 52 152.0 21.0Q206 -10 273 -10Q341 -10 394.5 21.0Q448 52 479.5 106.5Q511 161 511 230Q511 300 479.5 354.0Q448 408 394.5 439.0Q341 470 273 470Q206 470 152.0 439.0Q98 408 66.5 354.0Q35 300 35 230ZM116 230Q116 278 136.5 315.5Q157 353 192.5 374.0Q228 395 273 395Q318 395 353.5 374.0Q389 353 409.5 315.5Q430 278 430 230Q430 182 409.5 145.0Q389 108 353.5 86.5Q318 65 273 65Q228 65 192.5 86.5Q157 108 136.5 145.0Q116 182 116 230Z" fill="currentColor" fillRule="nonzero" transform="translate(57.6000 0) scale(0.0650000 -0.0650000)" />
      <path d="M5 460 205 -35 336 300 475 -35 675 460H585L469 159L335 495L210 161L95 460Z" fill="currentColor" fillRule="nonzero" transform="translate(95.8900 0) scale(0.0650000 -0.0650000)" />
      </g>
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
