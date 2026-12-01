import type { CSSProperties } from 'react';
import { asset } from '@/lib/site';

/**
 * The Oribi logo: the engraved oribi facing into the ORIBI wordmark.
 * Drawn as a mask over currentColor, so it turns black or white smoothly with the header.
 */
export function Wordmark({ className = '' }: { className?: string }) {
  const url = `url(${asset('/assets/brand/oribi-lockup-black.svg')})`;
  const style = { WebkitMaskImage: url, maskImage: url } as CSSProperties;
  return (
    <span className={`wordmark ${className}`.trim()} role="img" aria-label="Oribi">
      <span className="wm-logo" style={style} />
    </span>
  );
}
