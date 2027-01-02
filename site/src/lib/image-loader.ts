
/**
 * Serves next/image from static, pre-generated WebP sizes in /public/_img
 * (see scripts/optimize-images.mjs) instead of encoding on request. Static
 * files load in milliseconds and cache forever on any CDN.
 */
import { imageVariant, WIDTHS } from "./image-variants.mjs";

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/") || src.startsWith("/_img/") || /\.(svg|gif)$/i.test(src)) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/_img${imageVariant(src).base}-${w}.webp`;
}
