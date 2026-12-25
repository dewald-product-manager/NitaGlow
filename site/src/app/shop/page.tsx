import type { Metadata } from "next";
import { ShopBrowser } from "./shop-browser";
import { LITE_PRODUCTS } from "@/lib/catalog-lite";
import { RANGES } from "@/data/ranges";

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
      <ShopBrowser products={LITE_PRODUCTS} ranges={RANGES.map(({ slug, name, color }) => ({ slug, name, color }))} />
    </>
  );
}
