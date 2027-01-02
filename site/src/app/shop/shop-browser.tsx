"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { memo, useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { Sheet } from "@/components/sheet";
import { CloseIcon, FilterIcon, SearchIcon } from "@/components/icons";
import { SPF_SHADES } from "@/data/ranges";
import type { LiteProduct } from "@/lib/catalog-lite";
import { money } from "@/lib/money";
import { concernFor, score } from "@/lib/search";
import { BUDGETS, GOALS, PRODUCT_TYPES, typeOf } from "@/lib/studio";
import { scrollRangeTo } from "@/lib/motion.mjs";
import { openSheet } from "@/lib/ui-store";

type Sort = "featured" | "price-asc" | "price-desc" | "name";
const SORTS: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "name", label: "Name, A to Z" },
];
const SPF = "vivante-tinted-spf";
// Opening a filter or sort sheet leaves the product list unchanged.
const ShopCard = memo(ProductCard);

type RangeLite = { slug: string; name: string };

/**
 * Product browser for the shop and each range. Type, search and filters live
 * in the URL (?type=serums&q=retinol&goal=dry&max=60000) so links can be
 * shared and the back button restores them.
 */
export function ShopBrowser({
  products,
  ranges = [],
  searchIndex,
  showTypes = true,
  heading = "Products",
}: {
  products: LiteProduct[];
  ranges?: RangeLite[];
  searchIndex: Record<string, string>;
  showTypes?: boolean;
  heading?: string;
}) {
  const params = useSearchParams();
  const pathname = usePathname();
  const type = params.get("type") ?? "";
  const query = params.get("q") ?? "";
  const goal = params.get("goal") ?? "";
  const range = params.get("range") ?? "";
  const max = Number(params.get("max")) || 0;
  const sort = (params.get("sort") as Sort) || "featured";
  const [sheet, setSheet] = useState<"none" | "filter" | "sort">("none");

  const set = (patch: Record<string, string | number | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v === null || v === "" || v === 0) next.delete(k);
      else next.set(k, String(v));
    }
    const qs = next.toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  };

  const types = useMemo(() => {
    const present = new Set(products.map((p) => typeOf(p.slug)));
    return PRODUCT_TYPES.filter((t) => present.has(t.id));
  }, [products]);

  const goalSlugs = useMemo(() => new Set(GOALS.find((g) => g.id === goal)?.slugs ?? []), [goal]);

  const shown = useMemo(() => {
    const scored = products
      .filter((p) => !type || typeOf(p.slug) === type)
      .filter((p) => !range || p.range === range)
      .filter((p) => !goal || goalSlugs.has(p.slug))
      .filter((p) => !max || p.price <= max)
      .map((p) => [p, score(searchIndex[p.slug] ?? p.name.toLowerCase(), query)] as const)
      .filter(([, sc]) => sc > 0);
    const list = scored.map(([p]) => p);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (query.trim() && sort === "featured") {
      const rank = new Map(scored.map(([p, sc]) => [p.slug, sc]));
      list.sort((a, b) => rank.get(b.slug)! - rank.get(a.slug)!);
    }
    return list;
  }, [products, type, range, goal, goalSlugs, max, query, sort, searchIndex]);

  // Seven Tinted SPF shades are one product: one card with swatches, unless
  // the shopper is looking at SPF itself or searching for a shade.
  const collapse = !query.trim() && type !== "spf" && !products.every((p) => p.range === SPF);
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

  const countLabel = cards.length === shown.length
    ? (cards.length === 1 ? "product" : "products")
    : (cards.length === 1 ? "listing" : "listings");
  const concern = concernFor(query);
  const applied = [
    query && { key: "q", label: `“${query}”` },
    goal && { key: "goal", label: GOALS.find((g) => g.id === goal)?.label ?? goal },
    range && { key: "range", label: ranges.find((r) => r.slug === range)?.name ?? range },
    max && { key: "max", label: `Up to ${money(max)}` },
  ].filter(Boolean) as { key: string; label: string }[];
  const filterCount = applied.filter((a) => a.key !== "q").length;
  const clearAll = () => set({ q: null, goal: null, range: null, max: null, type: null });

  return (
    <section aria-label={heading} className="pb-20">
      <div className="under-header z-30 border-b border-ink/[0.08] bg-porcelain">
        {showTypes && types.length > 1 && (
          <div data-ng-tablist className="rail container-x" role="group" aria-label="Product type">
            {[{ id: "", label: "All" }, ...types].map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={type === t.id}
                data-ng-tab
                onClick={({ currentTarget }) => {
                  set({ type: t.id || null });
                  scrollRangeTo(currentTarget.parentElement, currentTarget);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
        <div className="container-x flex min-h-14 flex-wrap items-center gap-2 py-1 max-sm:[&_.chip]:px-3">
          <button type="button" onClick={() => setSheet("filter")} className="chip gap-2" aria-haspopup="dialog">
            <FilterIcon width={16} height={16} /> Filter
            {filterCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-ink text-[0.6875rem] font-bold text-porcelain">{filterCount}</span>}
          </button>
          <button type="button" onClick={() => setSheet("sort")} className="chip min-w-0 max-sm:max-w-[42%]" aria-haspopup="dialog">
            <span className="truncate">Sort: {SORTS.find((s) => s.id === sort)?.label}</span>
          </button>
          <p className="ml-auto text-sm tabular-nums text-muted" aria-live="polite">
            {cards.length} {countLabel}
          </p>
        </div>
      </div>

      <div className="container-x">
        {applied.length > 0 && (
          <ul className="flex flex-wrap items-center gap-2 pt-4" aria-label="Applied filters">
            {applied.map((a) => (
              <li key={a.key}>
                <button type="button" onClick={() => set({ [a.key]: null })} className="chip gap-1.5 bg-blush/60" aria-label={`Remove ${a.label}`}>
                  {a.label} <CloseIcon width={14} height={14} />
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={clearAll} className="link min-h-11 px-2 text-sm">
                Clear all
              </button>
            </li>
          </ul>
        )}

        {concern && (
          <Link href={`/skin-concerns?concern=${encodeURIComponent(concern.id)}`} className="mt-5 flex items-center justify-between gap-4 rounded-tile bg-ink p-5 text-porcelain">
            <span>
              <span className="block font-bold">{concern.title}</span>
              <span className="block text-sm text-porcelain/75">See the morning and evening routine for it.</span>
            </span>
            <span className="shrink-0 text-sm font-bold underline underline-offset-4">See routine</span>
          </Link>
        )}

        <h2 className="sr-only">{heading}</h2>
        {cards.length > 0 ? (
          <ul className="grid grid-cols-2 gap-x-3 gap-y-9 pt-6 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
            {cards.map(({ p, shades }, i) => (
              <li key={p.slug} className="min-w-0">
                <ShopCard product={p} index={i} shades={shades} title={shades ? "Tinted SPF 50" : undefined} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-tile bg-paper p-8 text-center">
            <p className="display text-2xl">Nothing matches all of that.</p>
            <p className="mx-auto mt-2 max-w-[40ch] text-ink-soft">Remove a filter, or search with a shorter word such as &ldquo;serum&rdquo; or &ldquo;cleanse&rdquo;.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-primary" onClick={clearAll}>
                Clear filters
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => openSheet({ kind: "search", query })}>
                <SearchIcon width={18} height={18} /> Search again
              </button>
            </div>
          </div>
        )}
      </div>

      <Sheet
        open={sheet === "filter"}
        onClose={() => setSheet("none")}
        label="Filter products"
        title={<span className="display text-2xl">Filter</span>}
        footer={
          <div className="flex gap-3">
            <button type="button" className="btn btn-secondary flex-1" onClick={() => set({ goal: null, range: null, max: null })}>
              Clear
            </button>
            <button type="button" className="btn btn-primary flex-[2]" onClick={() => setSheet("none")}>
              Show {cards.length} {countLabel}
            </button>
          </div>
        }
      >
        <fieldset>
          <legend className="text-sm font-bold">Skin goal</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {GOALS.filter((g) => products.some((p) => g.slugs.includes(p.slug))).map((g) => (
              <button key={g.id} type="button" className="chip" aria-pressed={goal === g.id} onClick={() => set({ goal: goal === g.id ? null : g.id })}>
                {g.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-7">
          <legend className="text-sm font-bold">Budget</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <button key={b} type="button" className="chip" aria-pressed={max === b} onClick={() => set({ max: max === b ? null : b })}>
                Up to {money(b)}
              </button>
            ))}
          </div>
        </fieldset>
        {ranges.length > 1 && (
          <fieldset className="mt-7">
            <legend className="text-sm font-bold">Range</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {ranges.map((r) => (
                <button key={r.slug} type="button" className="chip" aria-pressed={range === r.slug} onClick={() => set({ range: range === r.slug ? null : r.slug })}>
                  {r.name}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </Sheet>

      <Sheet open={sheet === "sort"} onClose={() => setSheet("none")} label="Sort products" title={<span className="display text-2xl">Sort</span>}>
        <ul className="-mx-2" role="radiogroup" aria-label="Sort by">
          {SORTS.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                role="radio"
                aria-checked={sort === s.id}
                onClick={() => {
                  set({ sort: s.id === "featured" ? null : s.id });
                  setSheet("none");
                }}
                className="flex min-h-14 w-full items-center justify-between rounded-[var(--radius-control)] px-3 text-left active:bg-mist aria-checked:font-bold"
              >
                {s.label}
                <span aria-hidden className={`grid size-5 place-items-center rounded-full border ${sort === s.id ? "border-ink bg-ink" : "border-ink/30"}`}>
                  {sort === s.id && <span className="size-2 rounded-full bg-porcelain" />}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Sheet>
    </section>
  );
}
