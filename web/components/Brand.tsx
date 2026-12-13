/**
 * The Oribi logo: the mark and the wordmark. ORIBI is set in Gloock capitals (layout.tsx loads the five letters), a
 * high-contrast display serif. The mark is the O of that wordmark, filled and quartered: the cuts follow the letters'
 * contrast, a wider vertical cut like a stem and a hairline across, and one quarter is green. Live text and inline
 * SVG in currentColor, so the lockup turns black or white with its ground and stays crisp at any size.
 */

/** The quartered O. Drawn on the O's own outline (804 x 778 units of Gloock), so it sits at the height of the O. */
export function OribiMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`oribi-mark ${className}`.trim()} viewBox="0 0 804 778" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M0.1 380Q2 268.6 50.5 184.5Q101 97 191.5 48.5Q273.6 4.5 380 0.4L380 380Z" />
      <path fill="currentColor" d="M424 0.4Q530.4 4.5 612.5 48.5Q703 97 753.5 184.5Q802 268.6 803.9 380L424 380Z" />
      <path fill="currentColor" d="M380 777.6Q273.6 773.5 191.5 729.5Q101 681 50.5 593.5Q2 509.4 0.1 398L380 398Z" />
      <path className="om-q" d="M803.9 398Q802 509.4 753.5 593.5Q703 681 612.5 729.5Q530.4 773.5 424 777.6L424 398Z" />
    </svg>
  );
}

export function Wordmark({ className = '', mark = false }: { className?: string; id?: string; mark?: boolean }) {
  return (
    <span className={`wordmark wm-text ${className}`.trim()} role="img" aria-label="Oribi">
      <span className="wm-word" aria-hidden="true">
        {mark ? <OribiMark className="wm-mark" /> : null}ORIBI
      </span>
    </span>
  );
}
