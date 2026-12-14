/**
 * The Oribi logo: the mark and the wordmark. ORIBI is set in Gloock capitals (layout.tsx loads the five letters), a
 * high-contrast display serif. The mark is the O of that wordmark, filled, with one quarter cut away and set apart in
 * green. Live text and inline SVG in currentColor, so the lockup turns black or white with its ground and stays crisp
 * at any size.
 */

/**
 * The mark: the O of the wordmark drawn as a donut chart, three quarters in ink and one share, the upper right quarter, in
 * green (sage on dark). In the lockup it sits a little larger than the capitals, centred on them.
 */
export function OribiMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`oribi-mark ${className}`.trim()} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M116.82 64.5A57 57 0 1 1 55.5 3.18L55.52 30.34A30 30 0 1 0 89.66 64.48Z" />
      <path className="om-q" d="M64.5 3.18A57 57 0 0 1 116.82 55.5L89.66 55.52A30 30 0 0 0 64.48 30.34Z" />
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
