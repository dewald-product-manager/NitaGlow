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
export const FAMILIES: { label: string; kind: "Shade" | "Strength" | "Stage"; slugs: string[]; names: string[] }[] = [
  {
    label: "Tinted SPF",
    kind: "Shade",
    slugs: ["tinted-spf-pearl", "tinted-spf-creme", "tinted-spf-beige", "tinted-spf-honey", "tinted-spf-almond", "tinted-spf-taupe", "tinted-spf-tawny"],
    names: ["Pearl", "Crème", "Beige", "Honey", "Almond", "Taupe", "Tawny"],
  },
  { label: "Vitamin A Serum", kind: "Strength", slugs: ["precision-vitamin-a-3-serum", "precision-vitamin-a-5-serum"], names: ["3%", "5%"] },
  { label: "Vitamin A Gel Cream", kind: "Strength", slugs: ["precision-vitamin-a-3-gel-cream", "precision-vitamin-a-5-gel-cream"], names: ["3%", "5%"] },
  { label: "Vitamin C Serum", kind: "Strength", slugs: ["precision-vitamin-c-20-serum", "precision-vitamin-c-30-serum"], names: ["20%", "30%"] },
  {
    label: "Transform Restoring Cream",
    kind: "Stage",
    slugs: ["transform-restoring-cream-stage-1", "transform-restoring-cream-stage-2", "transform-restoring-cream-stage-3"],
    names: ["Stage 1", "Stage 2", "Stage 3"],
  },
];

export const familyOf = (slug: string) => FAMILIES.find((f) => f.slugs.includes(slug));
