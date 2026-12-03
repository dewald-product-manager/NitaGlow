import type { CSSProperties } from 'react';
import { asset } from '@/lib/site';

/**
 * The Oribi logo: the oribi head rising out of the O of ORIBI (screen cut of assets/brand/oribi-logo-source.svg, built by scripts/build-logo.js).
 * Drawn as a mask over currentColor, so it turns black or white smoothly with the header.
 */
export function Wordmark({ className = '' }: { className?: string }) {
  const url = `url(${asset('/assets/brand/oribi-logo-black.svg?v=4')})`;
  const style = { WebkitMaskImage: url, maskImage: url } as CSSProperties;
  return (
    <span className={`wordmark ${className}`.trim()} role="img" aria-label="Oribi">
      <span className="wm-logo" style={style} />
    </span>
  );
}
