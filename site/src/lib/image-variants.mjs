// Shared by the prebuild script and next/image. Keep old cached URLs valid
// for packs and other artwork whose encoding hasn't changed.
export const WIDTHS = [128, 256, 384, 640, 828, 1080, 1440, 1920];

/** @param {string} src Path relative to public, including the leading slash. */
export function imageVariant(src) {
  const portrait = src.startsWith("/studio/human/") || src.startsWith("/studio/portraits/");
  const quality = portrait ? 80 : src.startsWith("/studio/range-packs/") ? 86 : 76;
  const base = src.replace(/\.(png|jpe?g|webp)$/i, "");
  return { base: portrait ? `${base}-q${quality}` : base, quality, portrait };
}
