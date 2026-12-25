import type { Metadata } from "next";
import { ShopBrowser } from "./shop-browser";
import { LITE_PRODUCTS } from "@/lib/catalog-lite";
import { RANGES, RANGE_BY_SLUG } from "@/data/ranges";
import { PRODUCTS } from "@/lib/catalog";
import { buildSearchText } from "@/lib/search";
import { regimesUsing } from "@/data/regimes";
import { ACTIVES } from "@/data/actives";

// Search index: name, highlight, range, ingredients, the concerns whose
// routines use the product, and the actives it contains.
const SEARCH_INDEX = Object.fromEntries(
  PRODUCTS.map((p) => [
    p.slug,
    buildSearchText(
      [
        p.name,
        p.sku,
        p.highlight,
        RANGE_BY_SLUG[p.range]?.name,
        RANGE_BY_SLUG[p.range]?.short,
        ...ACTIVES.filter((a) => a.products.includes(p.slug)).map((a) => `${a.name} ${a.aka}`),
      ],
      [p.size, p.ingredients, p.benefits, ...regimesUsing(p.slug).map((r) => `${r.concern} ${r.skinType}`)],
    ),
  ]),
);

export const metadata: Metadata = {
  title: "Shop all Vivanté products",
  description: "All 42 Vivanté cosmeceutical skincare products and Vitality supplements, with prices in rand and delivery across South Africa.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <section className="container-x pb-8 pt-12 lg:pt-16">
        <h1 className="display text-[clamp(2.75rem,6vw,5rem)]">Shop all</h1>
        <p className="mt-3 max-w-xl text-lg text-ink-soft">The complete Vivanté range: {LITE_PRODUCTS.length} products across skincare and supplements.</p>
      </section>
      <ShopBrowser products={LITE_PRODUCTS} searchIndex={SEARCH_INDEX} ranges={RANGES.map(({ slug, name, color }) => ({ slug, name, color }))} />
    </>
  );
}
