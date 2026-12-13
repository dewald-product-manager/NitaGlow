/**
 * The Oribi logo: the mark and the wordmark. ORIBI is set in Gloock capitals (layout.tsx loads the five letters), a
 * high-contrast display serif. The mark is the O of that wordmark, filled, with one quarter cut away and set apart in
 * green. Live text and inline SVG in currentColor, so the lockup turns black or white with its ground and stays crisp
 * at any size.
 */

/**
 * The mark: the O of the wordmark with its lower right quarter cut away and set slightly apart, in green. Drawn on the
 * O's own outline (804 x 778 units of Gloock, plus the 44-unit offset of the quarter); in the lockup it is set a little larger than the letters and centred on them.
 */
export function OribiMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`oribi-mark ${className}`.trim()} viewBox="0 0 848 822" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M402 778Q282 778 191.5 729.5Q101 681 50.5 593.5Q0 506 0 389Q0 272 50.5 184.5Q101 97 191.5 48.5Q282 0 402 0Q522 0 612.5 48.5Q703 97 753.5 184.5Q804 272 804 389L402 389Z" />
      <path className="om-q" d="M848 433Q848 550 797.5 637.5Q747 725 656.5 773.5Q566 822 446 822L446 433Z" />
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
