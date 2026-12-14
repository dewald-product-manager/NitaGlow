import { asset } from '@/lib/site';

/**
 * A small photograph set inline in a headline, between two words. It opens out from nothing when the headline
 * arrives. Decorative only: the headline reads the same without it.
 */
export function HChip({ src, pos }: { src: string; pos?: string }) {
  return (
    <span className="hchip" aria-hidden="true">
      <img src={asset(src)} alt="" loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
    </span>
  );
}
