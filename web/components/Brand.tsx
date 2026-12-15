/**
 * The Oribi logo: the mark and the wordmark. ORIBI is set in Gloock capitals (layout.tsx loads the five letters), a
 * high-contrast display serif. The mark is the O of that wordmark drawn as a donut chart, one share in green. Live text and inline SVG in currentColor, so the lockup turns black or white with its ground and stays crisp
 * at any size.
 */

/**
 * The mark: the O of the wordmark drawn as a donut chart, three quarters in ink and one share, the upper right quarter, in
 * green (sage on dark). In the lockup it is set a little taller than the capitals, close against them.
 */
export function OribiMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`oribi-mark ${className}`.trim()} viewBox="3 0.2 117 117" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M116.89 63.5A57 57 0 1 1 56.5 3.11L56.51 25.17A35 35 0 1 0 94.83 63.49Z" />
      <path className="om-q" d="M66.33 0.28A57 57 0 0 1 119.72 53.67L97.65 53.68A35 35 0 0 0 66.32 22.35Z" />
    </svg>
  );
}

export function Wordmark({ className = '', mark = false }: { className?: string; id?: string; mark?: boolean }) {
  return (
    <span className={`wordmark wm-text ${className}`.trim()} role="img" aria-label="Oribi">
      <span className="wm-word" aria-hidden="true">
        {mark ? <OribiMark className="wm-mark" /> : null}<span className="wm-letters">ORIBI</span>
      </span>
    </span>
  );
}
