"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { HeartIcon } from "@/components/icons";
import { getLiteProduct, type LiteProduct } from "@/lib/catalog-lite";
import { useCart } from "@/lib/cart";
import { useRecentlyViewed, useSaved } from "@/lib/local-list";
import { money } from "@/lib/money";

const toProducts = (slugs: string[]) => slugs.map(getLiteProduct).filter(Boolean) as LiteProduct[];

export function SavedView() {
  const { saved, clear } = useSaved();
  const { recent } = useRecentlyViewed();
  const { addMany } = useCart();
  const products = toProducts(saved);
  const inStock = products.filter((p) => p.inStock);
  const recentOnly = toProducts(recent.filter((s) => !saved.includes(s))).slice(0, 4);
  const total = inStock.reduce((n, p) => n + p.price, 0);

  return (
    <>
      {products.length === 0 ? (
        <div className="mt-8 max-w-md">
          <p className="flex items-center gap-2 text-ink-soft">
            <HeartIcon width={18} height={18} /> Tap the heart on any product to keep it here.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-primary">
              Shop skincare
            </Link>
            <Link href="/skin-concerns" className="btn btn-secondary">
              Help me choose
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="mr-auto text-sm text-ink-soft">
              {products.length} {products.length === 1 ? "product" : "products"} · {money(total)}
            </p>
            {inStock.length > 1 && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => addMany(inStock.map((p) => p.slug))}
              >
                Add all to bag · {money(total)}
              </button>
            )}
            <button type="button" className="link min-h-11 px-2 text-sm" onClick={clear}>
              Clear saved
            </button>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
            {products.map((p, i) => (
              <li key={p.slug} className="min-w-0">
                <ProductCard product={p} index={i} />
              </li>
            ))}
          </ul>
        </>
      )}

      {recentOnly.length > 0 && (
        <section aria-labelledby="recent" className="mt-16 border-t border-ink/[0.08] pt-10">
          <h2 id="recent" className="display text-[clamp(1.75rem,6vw,2.5rem)]">
            Recently <em className="italic">viewed</em>
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-4">
            {recentOnly.map((p, i) => (
              <li key={p.slug} className="min-w-0">
                <ProductCard product={p} index={i + 1} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
