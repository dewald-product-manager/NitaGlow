import { LOGO_BOX, LOGO_MASK } from './logoArt';

/**
 * The Oribi logo: the oribi head emblem beside the ORIBI wordmark, on one baseline.
 * Drawn inline so it renders at full screen resolution, in currentColor, so it turns black or white with the header.
 * The shapes come from scripts/build-logo.js (built from public/assets/brand/oribi-logo-source.svg).
 */
export function Wordmark({ className = '', id = 'oribi-logo' }: { className?: string; id?: string }) {
  const mask = `${id}-mask`;
  const { x, y, w, h } = LOGO_BOX;
  return (
    <span className={`wordmark ${className}`.trim()} role="img" aria-label="Oribi">
      <svg className="wm-logo" viewBox={`${x} ${y} ${w} ${h}`} style={{ aspectRatio: `${w} / ${h}` }} aria-hidden="true" focusable="false">
        <defs>
          <mask id={mask} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h} dangerouslySetInnerHTML={{ __html: `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="black"/>${LOGO_MASK}` }} />
        </defs>
        <rect x={x} y={y} width={w} height={h} fill="currentColor" mask={`url(#${mask})`} />
      </svg>
    </span>
  );
}
