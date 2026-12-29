import catalog from "@/data/catalog.json";
import { RANGES, RANGE_BY_SLUG, type Range } from "@/data/ranges";

export type Product = (typeof catalog)[number];

export const PRODUCTS: Product[] = catalog;
const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));

export const getProduct = (slug: string) => BY_SLUG.get(slug);

export function productsInRange(slug: string): Product[] {
  return PRODUCTS.filter((p) => p.categories.includes(slug));
}

export function rangeOf(p: Product): Range {
  return RANGE_BY_SLUG[p.range];
}

export function rangesWithCounts() {
  return RANGES.map((r) => ({ ...r, count: productsInRange(r.slug).length }));
}

/** Products from the same range first, then from complementary ranges. */
export function relatedProducts(p: Product, limit = 4): Product[] {
  const same = PRODUCTS.filter((x) => x.range === p.range && x.slug !== p.slug);
  const isSpf = p.range === "vivante-tinted-spf";
  const pool = isSpf ? PRODUCTS.filter((x) => x.range === "vivante-precision") : same;
  const rest = PRODUCTS.filter((x) => x.slug !== p.slug && !pool.includes(x) && x.range !== p.range);
  return [...(isSpf ? [] : pool), ...(isSpf ? pool : rest)].slice(0, limit);
}

/** Short display name without the brand prefix. */
export { shortName } from "@/lib/catalog-lite";

/** First sentence of the overview (or benefits) as plain text, for cards and metadata. */
export function summary(p: Product, max = 160): string {
  const html = p.overview || p.benefits;
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const sentence = text.match(/^.*?[.!?](\s|$)/)?.[0]?.trim() ?? text;
  return sentence.length > max ? sentence.slice(0, max - 1).trimEnd() + "…" : sentence;
}

/** Products sold as variants of one another (shade, strength or stage). */
export { FAMILIES, familyOf } from "@/data/families";
