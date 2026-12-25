import Image from "next/image";

/**
 * Product photography is shot on pure white, so it sits on a white tile.
 * Images use object-contain so tall bottles and wide tubs keep their proportions.
 */
export function ProductImage({
  src,
  alt,
  sizes,
  preload = false,
  className = "",
  quality,
}: {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  quality?: 75 | 90;
}) {
  return (
    <div className={`relative aspect-square overflow-hidden bg-paper ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} quality={quality} className="object-contain p-[6%]" />
    </div>
  );
}
