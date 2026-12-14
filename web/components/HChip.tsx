import { asset } from '@/lib/site';

/**
 * A small photograph set inline in a headline, between two words. It opens out from nothing when the headline
 * arrives; on hover a small card lifts above it with the photograph larger and its caption. Decorative only: the
 * headline reads the same without it.
 */
export function HChip({ src, pos, cap }: { src: string; pos?: string; cap?: string }) {
  const style = pos ? { objectPosition: pos } : undefined;
  return (
    <span className="hchip-w" aria-hidden="true">
      <span className="hchip">
        <img src={asset(src)} alt="" loading="lazy" decoding="async" style={style} />
      </span>
      {cap && (
        <span className="hc-tip">
          <img src={asset(src)} alt="" loading="lazy" decoding="async" style={style} />
          <span className="hc-cap">{cap}</span>
        </span>
      )}
    </span>
  );
}
