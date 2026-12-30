/*
  Real catalogue pack cutouts for the range stage (Round 5).
  Tight alpha crops of the existing manufacturer packshots, not regenerated.
  rel = provisional height relative to a 30 ml dropper / 200 ml cleanser (1).
  Replace with supplier dimensions when available.
*/
export type Pack = { src: string; w: number; h: number; rel: number };

const P: Record<string, [number, number, number]> = {
  "intensive-resurfacing-lotion": [424, 1600, 0.94],
  "precision-antioxidant-serum": [521, 1600, 1],
  "precision-hyaluronic-acid-serum": [522, 1600, 1],
  "precision-illuminating-serum": [521, 1600, 1],
  "precision-intensive-restoring-serum": [520, 1600, 1],
  "precision-vitamin-a-3-gel-cream": [422, 1600, 0.94],
  "precision-vitamin-a-3-serum": [517, 1600, 1],
  "precision-vitamin-a-5-gel-cream": [431, 1600, 0.94],
  "precision-vitamin-a-5-serum": [517, 1600, 1],
  "precision-vitamin-c-20-gel-cream": [421, 1600, 0.94],
  "precision-vitamin-c-20-serum": [518, 1600, 1],
  "precision-vitamin-c-30-serum": [517, 1600, 1],
  "purify-oil-control-gel-cream": [421, 1600, 0.94],
  "purify-refining-cleanse": [412, 1600, 1],
  "purify-regulating-spot-treatment": [448, 1600, 0.78],
  "radiance-illuminating-night-cream": [421, 1600, 0.94],
  "resilience-rejuvenating-gel-cream": [421, 1600, 0.94],
  "resilience-sensitive-eye-gel-cream": [393, 1600, 0.78],
  "sublime-hydrating-eye-cream": [392, 1600, 0.78],
  "sublime-intensive-hydrating-cream": [421, 1600, 0.94],
  "sublime-moisture-restoring-cream": [1203, 1162, 0.5],
  "sublime-soothing-barrier-cream": [1177, 1150, 0.5],
  "tinted-spf-almond": [341, 1600, 0.94],
  "tinted-spf-beige": [345, 1600, 0.94],
  "tinted-spf-creme": [338, 1600, 0.94],
  "tinted-spf-honey": [345, 1600, 0.94],
  "tinted-spf-pearl": [348, 1600, 0.94],
  "tinted-spf-taupe": [349, 1600, 0.94],
  "tinted-spf-tawny": [340, 1600, 0.94],
  "transform-anti-ageing-eye-cream": [339, 1384, 0.78],
  "transform-restoring-cream-stage-1": [420, 1600, 0.94],
  "transform-restoring-cream-stage-2": [420, 1600, 0.94],
  "transform-restoring-cream-stage-3": [425, 1600, 0.94],
  "vivante-acne-control": [846, 1600, 0.9],
  "vivante-c": [844, 1600, 0.9],
  "vivante-calm": [849, 1600, 0.9],
  "vivante-collagen": [1600, 1441, 0.62],
  "vivante-foaming-cleanse": [411, 1600, 1],
  "vivante-gut-health": [1600, 1437, 0.62],
  "vivante-hydrating-cleanse": [416, 1600, 1],
  "vivante-sleep": [821, 1600, 0.9],
  "vivante-weight-loss": [775, 1600, 0.9],
};

export function packOf(slug: string): Pack | undefined {
  const p = P[slug];
  return p && { src: `/studio/range-packs/${slug}.webp`, w: p[0], h: p[1], rel: p[2] };
}
