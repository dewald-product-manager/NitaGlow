/**
 * The Oribi logo: the mark and the wordmark. ORIBI is set in Gloock capitals (layout.tsx loads the five letters), a
 * high-contrast display serif. The mark is the O of that wordmark drawn as a chart, its tallest bar in green. Live text and inline SVG in currentColor, so the lockup turns black or white with its ground and stays crisp
 * at any size.
 */

/**
 * The mark: the O of the wordmark as a chart: a ring open at its foot, with three rising bars cut by the circle, the
 * tallest in green (sage on dark). In the lockup it sits a little larger than the capitals, centred on them.
 */
export function OribiMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`oribi-mark ${className}`.trim()} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M93 107.7A58 58 0 1 0 27 107.7L27 97.56A50 50 0 1 1 93 97.56Z" />
      <path fill="currentColor" d="M34 64L48 64L48 116.74A58 58 0 0 1 34 111.85Z M53 47L67 47L67 117.58A58 58 0 0 1 53 117.58Z" />
      <path className="om-q" d="M72 29L86 29L86 111.85A58 58 0 0 1 72 116.74Z" />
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
