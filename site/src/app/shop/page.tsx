import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "./shop-browser";
import { BrowserFallback } from "./browser-fallback";
import { LITE_PRODUCTS, getLiteProduct, type LiteProduct } from "@/lib/catalog-lite";
import { RANGES } from "@/data/ranges";
import { SEARCH_INDEX } from "@/lib/search-index";
import Link from "next/link";
import { CategoryHero } from "@/components/category-hero";
import { HERO_EDGE, SHOP_STILL } from "@/lib/studio";

const PORTRAIT = "/studio/human/hero-all.webp";
const HERO_PICKS = ["vivante-hydrating-cleanse", "precision-vitamin-c-20-serum", "sublime-moisture-restoring-cream"];

export const metadata: Metadata = {
  title: "Shop Vivanté skincare and supplements",
  description: "All 42 Vivanté cosmeceutical skincare products and Vitality supplements. Filter by skin goal or budget. Prices in rand, delivered across South Africa.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const heroPicks = HERO_PICKS.map(getLiteProduct).filter((p): p is LiteProduct => Boolean(p));
  return (
    <>
      <nav aria-label="Breadcrumb" className="container-x py-3 text-sm text-ink-soft">
        <Link href="/" className="link">Home</Link> <span aria-hidden>/</span> <span aria-current="page">Shop</span>
      </nav>
      <CategoryHero
        family="sand"
        edge={HERO_EDGE[PORTRAIT] ?? ["#e8cab0", "#e8cab0"]}
        still={SHOP_STILL}
        portrait={PORTRAIT}
        priority
        eyebrow={`Vivanté · ${LITE_PRODUCTS.length} products`}
        title={<>Shop <em className="italic">everything.</em></>}
        line={<p>Cleansers, serums, moisturisers, eye care, tinted SPF and Vitality supplements. Filter by your skin goal or budget.</p>}
        products={heroPicks}
        cta={{ href: "#products", label: `Shop ${LITE_PRODUCTS.length} products` }}
      />
      <div id="products" className="contour seam-618 z-[3] scroll-mt-28 bg-porcelain pt-[calc(var(--contour)+0.75rem)]">
        <Suspense fallback={<BrowserFallback products={LITE_PRODUCTS} />}>
          <ShopBrowser products={LITE_PRODUCTS} searchIndex={SEARCH_INDEX} ranges={RANGES.map(({ slug, name }) => ({ slug, name }))} heading="All products" />
        </Suspense>
      </div>
    </>
  );
}
