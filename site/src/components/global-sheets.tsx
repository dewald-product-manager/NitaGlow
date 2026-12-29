"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { CONCERNS } from "@/data/regimes";
import { RANGES, SPF_SHADES } from "@/data/ranges";
import { SITE } from "@/data/site";
import { familyOf } from "@/data/families";
import { getLiteProduct, LITE_PRODUCTS } from "@/lib/catalog-lite";
import { useCart } from "@/lib/cart";
import { useRecentlyViewed, useRecentSearches } from "@/lib/local-list";
import { money } from "@/lib/money";
import { concernFor, score } from "@/lib/search";
import { assetsOf, cardNote, famClass, PRODUCT_TYPES, RANGE_ART, RANGE_ICON, studioOf, typeHref } from "@/lib/studio";
import { closeSheet, dismissToast, useSheet, useToast } from "@/lib/ui-store";
import { ArrowIcon, CloseIcon, SearchIcon, WhatsAppIcon } from "./icons";
import { Sheet } from "./sheet";
import { SaveButton } from "./product-actions";
import { useAddedFlash } from "./add-to-cart";

export function GlobalSheets() {
  const sheet = useSheet();
  return (
    <>
      <Sheet open={sheet.kind === "menu"} onClose={closeSheet} label="Shop" title={<span className="display text-2xl">Shop</span>}>
        <ShopDirectory />
      </Sheet>
      <Sheet open={sheet.kind === "search"} onClose={closeSheet} label="Search" variant="full" title={<span className="display text-2xl">Search</span>}>
        {sheet.kind === "search" && <SearchPanel initial={sheet.query ?? ""} />}
      </Sheet>
      <Sheet open={sheet.kind === "quick"} onClose={closeSheet} label="Quick look" variant="center" title={<span className="text-sm font-bold">Quick look</span>}>
        {sheet.kind === "quick" && <QuickLook slug={sheet.slug} />}
      </Sheet>
      <Toaster />
    </>
  );
}

/* ── Shop directory ─────────────────────────────────────────────────── */

function TypeTile({ id, label, cutout, onNavigate }: { id: string; label: string; cutout: string; onNavigate?: () => void }) {
  const p = getLiteProduct(cutout);
  return (
    <Link href={typeHref(id)} onClick={onNavigate} className={`group flex flex-col items-center gap-2 ${p ? famClass(p.range) : ""}`}>
      <span className="niche relative block aspect-[6/7] w-full">
        <Image src={assetsOf(cutout).cutout} alt="" fill sizes="30vw" className="origin-bottom object-contain transition-transform duration-300 group-active:scale-95" />
      </span>
      <span className="display text-[1.05rem]">{label}</span>
    </Link>
  );
}

function ShopDirectory() {
  const close = closeSheet;
  return (
    <nav aria-label="Shop" className="grid grid-cols-[minmax(0,1fr)] gap-8 pb-4">
      <section>
        <h3 className="eyebrow">Shop by product</h3>
        <ul className="mt-4 grid grid-cols-3 gap-x-3 gap-y-5">
          {PRODUCT_TYPES.map((t) => (
            <li key={t.id}>
              <TypeTile id={t.id} label={t.label} cutout={t.cutout} onNavigate={close} />
            </li>
          ))}
        </ul>
        <Link href="/shop" onClick={close} className="link mt-5 inline-flex items-center gap-2 text-sm">
          All {LITE_PRODUCTS.length} products <ArrowIcon width={16} height={16} />
        </Link>
      </section>

      <section>
        <h3 className="eyebrow">Skin needs</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {CONCERNS.map((c) => (
            <Link key={c.id} href={`/skin-concerns?concern=${encodeURIComponent(c.id)}`} onClick={close} className="chip">
              {c.id}
            </Link>
          ))}
        </div>
        <Link href="/skin-concerns" onClick={close} className="btn btn-primary mt-4 w-full">
          Help me choose a routine
        </Link>
      </section>

      <section>
        <h3 className="eyebrow">Vivanté ranges</h3>
        <ul className="mt-2 divide-y divide-line">
          {RANGES.map((r, i) => (
            <li key={r.slug} className={famClass(r.slug)}>
              <Link href={`/${r.slug}`} onClick={close} className="flex min-h-13 items-center gap-3 py-2.5">
                <span aria-hidden className={`tile-field ${["niche-a", "niche-b", "niche-c"][i % 3]} relative size-12 shrink-0`}>
                  {RANGE_ICON[r.slug] && (
                    <Image src={assetsOf(RANGE_ICON[r.slug]).cutout} alt="" fill sizes="48px" className="scale-[1.12] object-contain object-bottom" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{r.name}</span>
                  <span className="block truncate text-sm text-muted">{RANGE_ART[r.slug]?.line ?? r.short}</span>
                </span>
                <ArrowIcon width={18} height={18} className="shrink-0 text-ink-soft" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-tile bg-paper p-5">
        <h3 className="eyebrow">A little guidance</h3>
        <ul className="mt-3 grid gap-1 text-[0.95rem]">
          {[
            ["/vivante-tinted-spf", "Find my SPF shade"],
            ["/actives", "What's in the bottle: The Actives"],
            ["/saved", "My saved products"],
            ["/returns", "Delivery, Pargo and returns"],
            ["/my-account", "Track an order"],
            ["/about", "Our story"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} onClick={close} className="flex min-h-11 items-center justify-between">
                {label} <ArrowIcon width={16} height={16} className="text-ink-soft" />
              </Link>
            </li>
          ))}
        </ul>
        <a href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi Nita Glow, I'd like help choosing a product.")}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-4 w-full">
          <WhatsAppIcon width={18} height={18} /> Ask us on WhatsApp
        </a>
      </section>
    </nav>
  );
}

/* ── Search ─────────────────────────────────────────────────────────── */

const POPULAR = ["Vitamin C", "Retinol", "Sunscreen", "Dark spots", "Pimples", "Dry skin", "Sensitive", "Sleep"];

const PAGES = [
  { href: "/returns", title: "Delivery, Pargo and returns", words: "delivery shipping courier pargo collect pickup returns refund track order postage arrive" },
  { href: "/skin-concerns", title: "Find your routine", words: "routine help choose quiz regime finder which product skin type" },
  { href: "/actives", title: "The Actives: ingredients explained", words: "ingredient actives retinol vitamin niacinamide hyaluronic salicylic peptide what is" },
  { href: "/contact", title: "Contact Nita Glow", words: "contact help phone whatsapp email support question" },
  { href: "/about", title: "Our story and Dr. Aniali", words: "about story founder doctor aniali who nita glow" },
  { href: "/my-account", title: "My orders", words: "account orders order history track" },
];

let indexPromise: Promise<Record<string, string>> | null = null;
const loadIndex = () => (indexPromise ??= fetch("/api/search-index").then((r) => (r.ok ? r.json() : {})).catch(() => ({})));

function SearchPanel({ initial }: { initial: string }) {
  const [query, setQuery] = useState(initial);
  const deferred = useDeferredValue(query);
  const [index, setIndex] = useState<Record<string, string> | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { searches, push, clear } = useRecentSearches();
  const { recent } = useRecentlyViewed();

  useEffect(() => {
    let live = true;
    loadIndex().then((i) => live && setIndex(i));
    // Focus once the sheet has painted, so the phone keyboard opens with it
    const t = setTimeout(() => input.current?.focus(), 60);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, []);

  const q = deferred.trim();
  const results = useMemo(() => {
    if (!q || !index) return [];
    return LITE_PRODUCTS.map((p) => ({ p, s: score(index[p.slug] ?? p.name.toLowerCase(), q) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.p);
  }, [q, index]);
  const pages = q.length > 1 ? PAGES.filter((pg) => q.toLowerCase().split(/\s+/).some((w) => w.length > 2 && (pg.words.includes(w) || pg.title.toLowerCase().includes(w)))) : [];
  const concern = concernFor(q);

  const go = (href: string) => {
    if (q) push(q);
    closeSheet();
    router.push(href);
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 pb-4">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (q) go(`/shop?q=${encodeURIComponent(q)}`);
        }}
        className="sticky top-0 z-10 -mx-5 bg-porcelain px-5 pb-2 pt-1"
      >
        <label htmlFor="global-search" className="sr-only">
          Search products, ingredients and skin concerns
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" width={20} height={20} />
          <input
            ref={input}
            id="global-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try vitamin C, retinol or dark spots"
            enterKeyHint="search"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            autoComplete="off"
            className="field h-13 rounded-full pl-12 pr-12 text-base"
          />
          {query && (
            <button type="button" onClick={() => (setQuery(""), input.current?.focus())} className="absolute right-1.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full" aria-label="Clear search">
              <CloseIcon width={18} height={18} />
            </button>
          )}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {q ? `${results.length} ${results.length === 1 ? "product" : "products"}` : ""}
        </p>
      </form>

      {!q && (
        <>
          {searches.length > 0 && (
            <section>
              <div className="flex items-center justify-between">
                <h3 className="eyebrow">Recent searches</h3>
                <button type="button" onClick={clear} className="min-h-11 text-sm text-ink-soft underline underline-offset-4">
                  Clear
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {searches.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </section>
          )}
          <section>
            <h3 className="eyebrow">Popular searches</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {POPULAR.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                  {s}
                </button>
              ))}
            </div>
          </section>
          <section>
            <h3 className="eyebrow">Shop by product</h3>
            <ul className="rail -mx-5 mt-4 gap-3 px-5">
              {PRODUCT_TYPES.map((t) => (
                <li key={t.id} className="w-[6.5rem]">
                  <TypeTile id={t.id} label={t.label} cutout={t.cutout} onNavigate={closeSheet} />
                </li>
              ))}
            </ul>
          </section>
          {recent.length > 0 && (
            <section>
              <h3 className="eyebrow">Recently viewed</h3>
              <ResultList slugs={recent.slice(0, 4)} onPick={(slug) => go(`/product/${slug}`)} />
            </section>
          )}
        </>
      )}

      {q && concern && (
        <button type="button" onClick={() => go(`/skin-concerns?concern=${concern.id}`)} className="flex items-center justify-between gap-4 rounded-tile bg-ink p-4 text-left text-porcelain">
          <span>
            <span className="block font-bold">{concern.title}</span>
            <span className="block text-sm opacity-80">See the full morning and evening routine.</span>
          </span>
          <ArrowIcon className="shrink-0" />
        </button>
      )}

      {q && index && (
        <section aria-label="Product results">
          <div className="flex items-baseline justify-between">
            <h3 className="eyebrow">
              {results.length} {results.length === 1 ? "product" : "products"}
            </h3>
            {results.length > 6 && (
              <button type="button" onClick={() => go(`/shop?q=${encodeURIComponent(q)}`)} className="link text-sm">
                See all
              </button>
            )}
          </div>
          {results.length > 0 ? (
            <ResultList slugs={results.slice(0, 6).map((p) => p.slug)} onPick={(slug) => go(`/product/${slug}`)} />
          ) : (
            <div className="mt-3 rounded-tile bg-paper p-5">
              <p className="font-bold">Nothing matches &ldquo;{q}&rdquo; yet.</p>
              <p className="mt-1 text-sm text-ink-soft">Try a product type such as serum or cleanser, or ask us. We reply on WhatsApp.</p>
              <a href={`${SITE.whatsapp}?text=${encodeURIComponent(`Hi Nita Glow, I'm looking for: ${q}`)}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-4">
                <WhatsAppIcon width={18} height={18} /> Ask about &ldquo;{q}&rdquo;
              </a>
            </div>
          )}
        </section>
      )}
      {q && !index && <p className="text-sm text-muted">Loading the range…</p>}

      {pages.length > 0 && (
        <section aria-label="Pages">
          <h3 className="eyebrow">Help and pages</h3>
          <ul className="mt-2 divide-y divide-line">
            {pages.map((pg) => (
              <li key={pg.href}>
                <button type="button" onClick={() => go(pg.href)} className="flex min-h-12 w-full items-center justify-between text-left">
                  {pg.title} <ArrowIcon width={16} height={16} className="text-ink-soft" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function ResultList({ slugs, onPick }: { slugs: string[]; onPick: (slug: string) => void }) {
  return (
    <ul className="mt-2 divide-y divide-line">
      {slugs.map((slug) => {
        const p = getLiteProduct(slug);
        if (!p) return null;
        const m = studioOf(slug);
        const shade = SPF_SHADES[slug];
        return (
          <li key={slug} className={famClass(p.range)}>
            <button type="button" onClick={() => onPick(slug)} className="flex w-full items-center gap-3 py-2.5 text-left">
              <span className="niche relative size-16 shrink-0">
                <Image src={assetsOf(slug).cutout} alt="" fill sizes="64px" className="object-contain" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold leading-snug">{m?.short ?? p.name}</span>
                <span className="flex items-center gap-1.5 truncate text-sm text-muted">
                  {shade && <span aria-hidden className="size-3 rounded-full ring-1 ring-black/10" style={{ background: shade }} />}
                  {cardNote(slug) || p.size}
                </span>
              </span>
              <span className="shrink-0 font-bold tabular-nums">{money(p.price)}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* ── Quick look ─────────────────────────────────────────────────────── */

function QuickLook({ slug: initial }: { slug: string }) {
  const [slug, setSlug] = useState(initial);
  const p = getLiteProduct(slug);
  const { add } = useCart();
  const [added, flash] = useAddedFlash();
  if (!p) return null;
  const m = studioOf(slug);
  const fam = familyOf(slug);
  const name = m?.short ?? p.name;
  return (
    <div className={`grid grid-cols-[minmax(0,1fr)] gap-5 pb-2 md:grid-cols-2 md:gap-8 ${famClass(p.range)}`}>
      <div className="relative aspect-[6/7] overflow-hidden rounded-tile bg-[var(--surface)]">
        <Image src={assetsOf(slug).scene} alt={p.imageAlt} fill sizes="(min-width: 768px) 28rem, 90vw" className="object-cover" />
        <SaveButton slug={slug} name={name} className="absolute right-3 top-3" />
      </div>
      <div className="flex flex-col">
        <p className="eyebrow">Vivanté · {RANGES.find((r) => r.slug === p.range)?.name}</p>
        <h2 className="display mt-2 text-3xl">{name}</h2>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
          <span className="text-xl font-bold tabular-nums">{money(p.price)}</span>
          <span className="text-sm text-muted">{p.size}</span>
        </p>
        {m?.why && <p className="mt-3 text-ink-soft">{m.why}</p>}
        {fam && (
          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-bold">{fam.kind}</legend>
            <div className="flex flex-wrap gap-2">
              {fam.slugs.map((s, i) => (
                <button key={s} type="button" className="chip" aria-pressed={s === slug} onClick={() => setSlug(s)}>
                  {fam.kind === "Shade" && <span aria-hidden className="size-3.5 rounded-full ring-1 ring-black/10" style={{ background: SPF_SHADES[s] }} />}
                  {fam.names[i]}
                </button>
              ))}
            </div>
          </fieldset>
        )}
        <div className="mt-auto grid gap-2 pt-6">
          <button
            type="button"
            className="btn btn-primary w-full"
            data-state={added ? "success" : undefined}
            disabled={!p.inStock}
            onClick={() => {
              add(slug, 1, { quiet: true });
              flash();
            }}
          >
            {added ? "Added to your bag" : p.inStock ? `Add to bag · ${money(p.price)}` : "Out of stock"}
          </button>
          <Link href={`/product/${slug}`} onClick={closeSheet} className="btn btn-secondary w-full">
            Full details and how to use
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── Toast ──────────────────────────────────────────────────────────── */

function Toaster() {
  const toast = useToast();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] z-[60] flex justify-center px-4 lg:bottom-6" aria-live="polite" role="status">
      {toast && (
        <div key={toast.id} className="toast-in pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-sm text-porcelain shadow-[0_18px_40px_-16px_rgba(57,4,31,0.6)]">
          <span className="flex-1 font-bold">{toast.text}</span>
          {toast.action && (
            <button
              type="button"
              className="min-h-10 rounded-full bg-porcelain px-4 font-bold text-ink"
              onClick={() => {
                toast.action?.run();
                dismissToast();
              }}
            >
              {toast.action.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
