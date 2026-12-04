/**
 * The Oribi logo: a wordmark only. ORIBI in Newsreader capitals, the site's editorial serif, widely spaced, so it reads
 * as calm and established at header size and holds together when set large. Live text in currentColor, so it turns
 * black or white with the header and stays crisp at any resolution.
 */
export function Wordmark({ className = '' }: { className?: string; id?: string }) {
  return (
    <span className={`wordmark wm-text ${className}`.trim()} role="img" aria-label="Oribi">
      <span className="wm-word" aria-hidden="true">ORIBI</span>
    </span>
  );
}
