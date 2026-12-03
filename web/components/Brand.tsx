import { LOGO_BOX, LOGO_DISC, LOGO_EMBLEM, LOGO_WORD } from './logoArt';

/**
 * The Oribi logo: the ORIBI wordmark, then the oribi head, white, in a black disc.
 * Drawn inline so it renders at full screen resolution. The wordmark is currentColor, so it turns black or white with the header;
 * the disc stays black with a white head on either.
 * The shapes come from scripts/build-logo.js (built from public/assets/brand/oribi-logo-source.svg).
 */
export function Wordmark({ className = '', id = 'oribi-logo' }: { className?: string; id?: string }) {
  const { x, y, w, h } = LOGO_BOX;
  const mask = (key: string, body: string) => (
    <mask id={`${id}-${key}`} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h} dangerouslySetInnerHTML={{ __html: `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="black"/>${body}` }} />
  );
  return (
    <span className={`wordmark ${className}`.trim()} role="img" aria-label="Oribi">
      <svg className="wm-logo" viewBox={`${x} ${y} ${w} ${h}`} style={{ aspectRatio: `${w} / ${h}` }} aria-hidden="true" focusable="false">
        <defs>
          {mask('w', LOGO_WORD)}
          {mask('e', LOGO_EMBLEM)}
        </defs>
        <rect x={x} y={y} width={w} height={h} fill="currentColor" mask={`url(#${id}-w)`} />
        <circle className="wm-disc" cx={LOGO_DISC.cx} cy={LOGO_DISC.cy} r={LOGO_DISC.r} fill="#0a0a0a" />
        <rect x={x} y={y} width={w} height={h} fill="#fff" mask={`url(#${id}-e)`} />
      </svg>
    </span>
  );
}
