import type { CSSProperties } from 'react';
import { asset } from '@/lib/site';
import { Buck } from './Symbol';

/**
 * The Oribi Group mark: the lettering, the oribi buck, and GROUP.
 * The lettering is drawn as a mask so it can change colour smoothly with the header.
 */
export function Wordmark({ className = '' }: { className?: string }) {
  const url = `url(${asset('/assets/img/oribi-type.png')})`;
  const style = { WebkitMaskImage: url, maskImage: url } as CSSProperties;
  return (
    <span className={`wordmark ${className}`.trim()} role="img" aria-label="Oribi Group">
      <span className="wm-type" style={style} />
      <Buck size={44} tight className="wm-buck" />
      <span className="wm-group">Group</span>
    </span>
  );
}
