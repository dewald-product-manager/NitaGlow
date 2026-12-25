"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/product-card";
import { SearchIcon } from "@/components/icons";
import type { LiteProduct } from "@/lib/catalog-lite";

type Sort = "range" | "price-asc" | "price-desc" | "name";

export function ShopBrowser({ products, ranges }: { products: LiteProduct[]; ranges: { slug: string; name: string; color: string }[] }) {
  const [range, setRange] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("range");

  const counts = useMemo(() => Object.fromEntries(ranges.map((r) => [r.slug, products.filter((p) => p.range === r.slug).length])), [products, ranges]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) => (!range || p.range === range) && (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)),
    );
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [products, range, query, sort]);

  return (
    <section className="container-x pb-20" aria-label="Products">
      <div className="sticky top-[4.5rem] z-20 -mx-[clamp(1.25rem,4vw,3rem)] border-b border-line bg-porcelain/95 px-[clamp(1.25rem,4vw,3rem)] py-3 backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[14rem] flex-1 sm:max-w-xs">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" width={18} height={18} />
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search, e.g. vitamin C"
              className="field rounded-full pl-11"
            />
          </div>
          <label className="ml-auto flex items-center gap-2 text-sm">
            <span className="text-muted">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field w-auto rounded-full py-2 pr-9">
              <option value="range">By range</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="name">Name, A to Z</option>
            </select>
          </label>
        </div>
        <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by range">
          <button
            type="button"
            aria-pressed={range === null}
            onClick={() => setRange(null)}
            className={`h-10 shrink-0 rounded-full border px-4 text-sm font-medium ${range === null ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink"}`}
          >
            All <span className="tabular-nums opacity-70">{products.length}</span>
          </button>
          {ranges.map((r) => {
            const active = range === r.slug;
            return (
              <button
                key={r.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setRange(active ? null : r.slug)}
                className={`flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium ${active ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink"}`}
              >
                <span aria-hidden className="h-3.5 w-1 rounded-full" style={{ background: r.color }} />
                {r.name} <span className="tabular-nums opacity-70">{counts[r.slug]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-6 mt-6 text-sm text-muted" aria-live="polite">
        Showing {shown.length} of {products.length}
      </p>
      {shown.length > 0 ? (
        <ProductGrid products={shown} preloadFirst={4} />
      ) : (
        <div className="rounded-tile bg-paper p-10">
          <p className="display text-2xl">No products match &ldquo;{query}&rdquo;.</p>
          <p className="mt-2 text-ink-soft">Try a shorter word, such as &ldquo;serum&rdquo; or &ldquo;cleanse&rdquo;, or clear the range filter.</p>
          <button
            type="button"
            className="btn btn-secondary mt-6"
            onClick={() => {
              setQuery("");
              setRange(null);
            }}
          >
            Clear search and filters
          </button>
        </div>
      )}
    </section>
  );
}
