"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { SPF_SHADES } from "@/data/ranges";
import Link from "next/link";
import { SearchIcon } from "@/components/icons";
import type { LiteProduct } from "@/lib/catalog-lite";
import { score } from "@/lib/search";

type Sort = "range" | "price-asc" | "price-desc" | "name";

export function ShopBrowser({
  products,
  ranges,
  searchIndex,
}: {
  products: LiteProduct[];
  ranges: { slug: string; name: string; color: string }[];
  searchIndex: Record<string, string>;
}) {
  const [range, setRange] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("range");

  const counts = useMemo(() => Object.fromEntries(ranges.map((r) => [r.slug, products.filter((p) => p.range === r.slug).length])), [products, ranges]);

  const shown = useMemo(() => {
    const scored = products
      .filter((p) => !range || p.range === range)
      .map((p) => [p, score(searchIndex[p.slug] ?? p.name.toLowerCase(), query)] as const)
      .filter(([, sc]) => sc > 0);
    const sorted = scored.map(([p]) => p);
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    // While searching, best matches first (stable, so the chosen sort breaks ties)
    if (query.trim()) {
      const rank = new Map(scored.map(([p, sc]) => [p.slug, sc]));
      sorted.sort((a, b) => rank.get(b.slug)! - rank.get(a.slug)!);
    }
    return sorted;
  }, [products, range, query, sort, searchIndex]);

  // The seven Tinted SPF shades are one product: show one card with swatches,
  // unless the shopper is looking at Tinted SPF itself or searching.
  const SPF = "vivante-tinted-spf";
  const collapse = !query.trim() && range !== SPF;
  const cards = useMemo(() => {
    if (!collapse) return shown.map((p) => ({ p, shades: undefined as undefined | { slug: string; color: string }[] }));
    const spf = shown.filter((p) => p.range === SPF);
    const lead = spf.find((p) => p.slug === "tinted-spf-honey") ?? spf[0];
    const out: { p: LiteProduct; shades?: { slug: string; color: string }[] }[] = [];
    for (const p of shown) {
      if (p.range !== SPF) out.push({ p });
      else if (p === lead) out.push({ p, shades: spf.map((x) => ({ slug: x.slug, color: SPF_SHADES[x.slug] })) });
    }
    return out;
  }, [shown, collapse]);

  const concern = concernFor(query);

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
              placeholder="Try retinol, sunscreen or pimples"
              enterKeyHint="search"
              autoCapitalize="none"
              autoCorrect="off"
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
        <>
          {concern && (
            <Link
              href={`/skin-concerns?concern=${encodeURIComponent(concern.id)}`}
              className="mb-8 flex items-center justify-between gap-4 rounded-tile bg-ink p-5 text-white"
            >
              <span>
                <span className="block font-semibold">{concern.title}</span>
                <span className="block text-sm text-white/70">See the full morning and evening routine Vivanté recommends.</span>
              </span>
              <span className="shrink-0 text-sm font-semibold underline underline-offset-4">See routine</span>
            </Link>
          )}
          <h2 className="sr-only">Products</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
            {cards.map(({ p, shades }, i) => (
              <li key={p.slug}>
                <ProductCard product={p} preload={i < 4} shades={shades} title={shades ? "Tinted SPF" : undefined} />
              </li>
            ))}
          </ul>
        </>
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

const CONCERN_QUERIES: { id: string; title: string; words: string[] }[] = [
  { id: "Acne", title: "Looking for help with breakouts?", words: ["acne", "pimple", "breakout", "blemish", "spots", "oily"] },
  { id: "Pigmentation", title: "Looking to even out your tone?", words: ["pigment", "dark spot", "dark mark", "melasma", "uneven", "brighten"] },
  { id: "Anti-ageing", title: "Looking to soften lines?", words: ["wrinkle", "lines", "ageing", "aging", "firm", "mature"] },
  { id: "Sensitive", title: "Looking after sensitive skin?", words: ["sensitive", "redness", "reactive", "rosacea", "irritat"] },
];

function concernFor(query: string) {
  const q = query.toLowerCase();
  if (q.trim().length < 3) return undefined;
  return CONCERN_QUERIES.find((c) => c.words.some((w) => q.includes(w)));
}
