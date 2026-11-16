import type { CSSProperties } from 'react';
import { asset } from '@/lib/site';

/**
 * The Oribi mark: the lettering, with the drop-and-leaves icon to its right.
 * The lettering is drawn as a mask so it can change colour smoothly with the header.
 */
export function Wordmark({ className = '' }: { className?: string }) {
  const url = `url(${asset('/assets/img/oribi-type.png')})`;
  const style = { WebkitMaskImage: url, maskImage: url } as CSSProperties;
  return (
    <span className={`wordmark ${className}`.trim()} role="img" aria-label="Oribi">
      <span className="wm-type" style={style} />
      <img className="wm-icon" src={asset('/assets/img/oribi-icon.png')} alt="" width={64} height={64} decoding="async" />
    </span>
  );
}
