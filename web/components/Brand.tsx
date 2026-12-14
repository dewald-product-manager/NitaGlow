/**
 * The Oribi logo: the mark and the wordmark. ORIBI is set in Gloock capitals (layout.tsx loads the five letters), a
 * high-contrast display serif. The mark is the O of that wordmark, filled, with one quarter cut away and set apart in
 * green. Live text and inline SVG in currentColor, so the lockup turns black or white with its ground and stays crisp
 * at any size.
 */

/**
 * The mark: the head of an oribi seen from the front, with the male's short straight horns, and the ears drawn as two
 * leaves in green (sage on dark). In the lockup it sits a little taller than the capitals, centred on them.
 */
export function OribiMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`oribi-mark ${className}`.trim()} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <path className="om-q" d="M41.5 45C27 55 9 52 1 31C20 22 35 28 43.5 39Z" />
      <path className="om-q" d="M78.5 45C93 55 111 52 119 31C100 22 85 28 76.5 39Z" />
      <path fill="currentColor" d="M46 44L49.4 3L52.6 3L54.5 44Z" />
      <path fill="currentColor" d="M74 44L70.6 3L67.4 3L65.5 44Z" />
      <path fill="currentColor" d="M39 37C48 30.5 72 30.5 81 37C84 62 73 93 64.5 110.5C62.2 115 57.8 115 55.5 110.5C47 93 36 62 39 37Z" />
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
