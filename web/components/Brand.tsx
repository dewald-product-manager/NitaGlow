import { LOGO_LETTERS, LOGO_VIEW } from './logo2026';

/**
 * The Oribi wordmark, as supplied (public/assets/brand/oribi-wordmark-2026.svg): ORIBI alone, white on dark ground (the
 * default here) and black on light ground (add `.logo-on-light` to the logo or any parent; colours in styles/minimal.css).
 */
export function Logo({ className = '' }: { id?: string; className?: string }) {
  return (
    <svg className={`logo ${className}`.trim()} viewBox={LOGO_VIEW} fill="none" role="img" aria-label="Oribi" focusable="false">
      {LOGO_LETTERS.map((d, i) => <path key={i} className="lg-a" d={d} fill="white" />)}
    </svg>
  );
}
