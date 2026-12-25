/**
 * Products flagged for pregnancy and breastfeeding, taken from the catalogue's
 * INCI lists and label copy. Update this when the catalogue changes.
 * CONFIRM: Dr. Aniali to sign off.
 */

/** Contain a retinoid (hydroxypinacolone retinoate or retinol). */
export const RETINOID_PRODUCTS = new Set([
  "precision-vitamin-a-3-serum",
  "precision-vitamin-a-5-serum",
  "precision-vitamin-a-3-gel-cream",
  "precision-vitamin-a-5-gel-cream",
  "resilience-sensitive-eye-gel-cream",
  "transform-anti-ageing-eye-cream",
  "radiance-illuminating-night-cream",
]);

/** Contain salicylic acid. */
export const SALICYLIC_PRODUCTS = new Set([
  "purify-oil-control-gel-cream",
  "purify-regulating-spot-treatment",
  "purify-refining-cleanse",
]);

/** Supplements whose label asks pregnant or breastfeeding users to check with a doctor first. */
export const ASK_DOCTOR_SUPPLEMENTS = new Set([
  "vivante-calm",
  "vivante-sleep",
  "vivante-weight-loss",
  "vivante-acne-control",
  "vivante-gut-health",
]);

export const isRetinoid = (slug: string) => RETINOID_PRODUCTS.has(slug);

/** Skincare to leave out while pregnant or breastfeeding. */
export const avoidInPregnancy = (slug: string) => isRetinoid(slug) || SALICYLIC_PRODUCTS.has(slug);
