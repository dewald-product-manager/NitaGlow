// Client-safe subset of the catalog (no descriptions), used by the cart and checkout.
import lite from "@/data/catalog-lite.json";

export type LiteProduct = (typeof lite)[number];
const BY_SLUG = new Map(lite.map((p) => [p.slug, p]));
export const LITE_PRODUCTS: LiteProduct[] = lite;
export const getLiteProduct = (slug: string) => BY_SLUG.get(slug);

/** Short display name without the brand prefix. */
export const shortName = (name: string) => name.replace(/^Vivanté\s+/, "");

const RANGE_PREFIX: Record<string, string> = {
  "vivante-precision": "Precision",
  "vivante-purify": "Purify",
  "vivante-sublime": "Sublime",
  "vivante-resilience": "Resilience",
  "vivante-transform": "Transform",
  "vivante-radiance": "Radiance",
  "vivante-tinted-spf": "Tinted SPF",
};

/** Name without the brand or range prefix, for places where the range is already shown. */
export function displayName(p: { name: string; range: string }): string {
  const prefix = RANGE_PREFIX[p.range];
  let n = shortName(p.name);
  if (prefix && n.startsWith(prefix + " ")) n = n.slice(prefix.length + 1);
  return n.replace(/^[–-]\s*/, "");
}
