"use client";

import { ProductCard } from "@/components/product-card";
import type { LiteProduct } from "@/lib/catalog-lite";

/** Prerender the full grid, but send product data instead of a second copy of every card in the RSC payload. */
export function BrowserFallback({ products }: { products: LiteProduct[] }) {
  return (
    <section aria-label="Products" className="pb-20">
      <div className="under-header z-30 h-[6.5rem] border-b border-ink/[0.08] bg-porcelain/95" />
      <ul className="container-x grid grid-cols-2 gap-x-3 gap-y-9 pt-6 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
        {products.map((p, i) => (
          <li key={p.slug} className="min-w-0">
            <ProductCard product={p} index={i} />
          </li>
        ))}
      </ul>
    </section>
  );
}
