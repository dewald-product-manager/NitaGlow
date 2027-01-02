"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { displayName, getLiteProduct, type LiteProduct } from "@/lib/catalog-lite";
import { familyOf } from "@/data/families";
import { RANGE_BY_SLUG } from "@/data/ranges";
import { SHIPPING } from "@/data/site";
import { estimate } from "@/lib/delivery";
import { assetsOf, famClass, studioOf, typeOf } from "@/lib/studio";
import { useBrowserValue } from "@/lib/use-browser-value";
import { QuantityStepper } from "./add-to-cart";
import { CheckIcon, ChevronIcon, LockIcon, PlusIcon, TruckIcon } from "./icons";
import { RoutinePlan } from "./routine-plan";
import { Sheet } from "./sheet";

const cheapest = Math.min(...SHIPPING.methods.map((m) => m.price));

/** The four steps of a daily routine, with a dependable first choice for each. */
const ROUTINE_STEPS: { type: string; label: string; slug: string; href?: string }[] = [
  { type: "cleansers", label: "Cleanse", slug: "vivante-hydrating-cleanse" },
  { type: "serums", label: "Treat", slug: "precision-hyaluronic-acid-serum" },
  { type: "moisturisers", label: "Moisturise", slug: "sublime-moisture-restoring-cream" },
  { type: "spf", label: "Protect", slug: "tinted-spf-honey", href: "/vivante-tinted-spf" },
];

const STARTERS = ["precision-hyaluronic-acid-serum", "vivante-hydrating-cleanse", "tinted-spf-honey"]
  .map(getLiteProduct)
  .filter((p): p is LiteProduct => Boolean(p));

/** The bag: a bottom sheet on phones, a side panel on larger screens. */
export function CartDrawer({ onClosed }: { onClosed: () => void }) {
  const { items, subtotal, count, drawerOpen, closeDrawer, setQty, remove, add, lastAdded } = useCart();
  const added = lastAdded ? items.find((i) => i.slug === lastAdded) : null;
  const minute = useBrowserValue(() => Math.floor(Date.now() / 60000), 0);
  const eta = minute ? estimate("door", new Date(minute * 60000)) : null;
  const [removed, setRemoved] = useState<{ slug: string; qty: number; name: string } | null>(null);

  // Suggest the routine steps the bag is missing (skincare bags only).
  const types = new Set(items.map((i) => typeOf(i.slug)));
  const hasSkincare = items.some((i) => typeOf(i.slug) !== "supplements");
  const missing = hasSkincare
    ? ROUTINE_STEPS.filter((s) => !types.has(s.type as never)).map((s) => ({ ...s, product: getLiteProduct(s.slug) })).filter((s) => s.product)
    : [];

  const removeWithUndo = (slug: string, qty: number, name: string) => {
    remove(slug);
    setRemoved({ slug, qty, name });
  };

  // Switch shade or strength without losing the quantity.
  const swap = (from: string, to: string, qty: number) => {
    if (from === to) return;
    remove(from);
    add(to, qty, { quiet: true });
  };

  return (
    <Sheet
      open={drawerOpen}
      onClose={closeDrawer}
      onClosed={onClosed}
      label="Your bag"
      title={
        <span className="display text-2xl">
          Your bag <span className="text-lg tabular-nums text-muted">({count})</span>
        </span>
      }
      footer={
        items.length > 0 ? (
          <div>
            <div className="flex items-baseline justify-between">
              <span className="font-bold">Subtotal</span>
              <span className="text-xl font-bold tabular-nums">{money(subtotal)}</span>
            </div>
            <p className="mt-1 flex items-start gap-1.5 text-xs text-ink-soft">
              <TruckIcon width={14} height={14} className="mt-px shrink-0" />
              <span>
                Delivery from {money(cheapest)}, chosen at checkout.{eta && ` Standard courier arrives ${eta.label}.`}
              </span>
            </p>
            <Link href="/checkout" onClick={closeDrawer} className="btn btn-primary mt-4 w-full">
              <LockIcon width={16} height={16} /> Check out · {money(subtotal)}
            </Link>
            <p className="mt-2 text-center text-xs text-ink-soft">Card, Instant EFT, or 3 interest-free payments with PayJustNow.</p>
            <button type="button" onClick={closeDrawer} className="mt-1 block min-h-11 w-full text-center text-sm font-bold underline-offset-4 hover:underline">
              Keep shopping
            </button>
          </div>
        ) : undefined
      }
    >
      {added && (
        <p className="-mx-5 -mt-1 mb-2 flex items-center gap-2 bg-[color-mix(in_srgb,var(--color-ok)_10%,transparent)] px-5 py-3 text-sm" role="status">
          <CheckIcon width={18} height={18} className="text-ok" />
          Added {studioOf(added.slug)?.short ?? displayName(added.product)}
        </p>
      )}

      {items.length === 0 ? (
        <div className="flex flex-col items-start gap-4 py-8">
          <p className="display text-3xl">Your bag is empty.</p>
          <p className="text-ink-soft">Not sure where to start? Answer a few questions and we&apos;ll suggest a routine.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/skin-concerns" className="btn btn-primary" onClick={closeDrawer}>
              Help me choose
            </Link>
            <Link href="/shop" className="btn btn-secondary" onClick={closeDrawer}>
              Shop skincare
            </Link>
          </div>
          <p className="mt-6 text-sm font-bold">Popular to start with</p>
          <ul className="grid w-full grid-cols-3 gap-2.5">
            {STARTERS.map((p, k) => (
              <li key={p.slug} className={famClass(p.range)}>
                <Link href={`/product/${p.slug}`} onClick={closeDrawer} className="group block">
                  <span className={`tile-field tile-glow ${["niche-a", "niche-b", "niche-c"][k]} relative block aspect-[6/7] overflow-hidden`}>
                    <Image src={assetsOf(p.slug).cutout} alt="" fill sizes="120px" className="cutout-shadow object-contain object-bottom p-2" />
                  </span>
                  <span className="mt-1.5 block text-xs font-bold leading-snug">{studioOf(p.slug)?.short ?? displayName(p)}</span>
                  <span className="block text-xs tabular-nums text-ink-soft">{money(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-ink/10">
            {items.map((i) => {
              const fam = familyOf(i.slug);
              const name = studioOf(i.slug)?.short ?? displayName(i.product);
              const range = RANGE_BY_SLUG[i.product.range];
              return (
                <li key={i.slug} className="flex gap-4 py-4">
                  <Link href={`/product/${i.slug}`} onClick={closeDrawer} tabIndex={-1} aria-hidden className={`${famClass(i.product.range)} tile-field niche-a relative h-[6.5rem] w-[5.5rem] shrink-0 overflow-hidden`}>
                    <Image src={assetsOf(i.slug).cutout} alt="" fill sizes="88px" className="cutout-shadow object-contain object-bottom p-1.5" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-soft">{i.product.range === "supplements" ? "Vitality" : range?.name}</p>
                    <Link href={`/product/${i.slug}`} onClick={closeDrawer} className="mt-0.5 font-bold leading-snug">
                      {name}
                    </Link>
                    {fam && (
                      <label className="mt-1.5 inline-flex items-center gap-1.5 self-start text-sm text-ink-soft">
                        <span>{fam.kind}</span>
                        <span className="relative">
                          <select
                            value={i.slug}
                            onChange={(e) => swap(i.slug, e.target.value, i.qty)}
                            aria-label={`${fam.kind} for ${name}`}
                            className="min-h-9 appearance-none rounded-full border border-ink/15 bg-paper py-1 pl-3 pr-8 text-base text-ink"
                          >
                            {fam.slugs.map((s, k) => (
                              <option key={s} value={s} disabled={s !== i.slug && items.some((x) => x.slug === s)}>
                                {fam.names[k]}
                              </option>
                            ))}
                          </select>
                          <ChevronIcon width={14} height={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                        </span>
                      </label>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <QuantityStepper size="sm" value={i.qty} onChange={(n) => setQty(i.slug, n)} label={`Quantity of ${i.product.name}`} />
                      <span className="text-sm font-bold tabular-nums">{money(i.lineTotal)}</span>
                    </div>
                    <button type="button" onClick={() => removeWithUndo(i.slug, i.qty, name)} className="mt-1 min-h-11 self-start text-xs text-muted underline-offset-2 hover:text-ink hover:underline">
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          {removed && !items.some((i) => i.slug === removed.slug) && (
            <p className="mb-3 flex min-h-12 items-center justify-between gap-3 rounded-full bg-paper px-4 text-sm" role="status">
              <span className="truncate">Removed {removed.name}</span>
              <button
                type="button"
                className="min-h-11 shrink-0 font-bold underline underline-offset-4"
                onClick={() => {
                  add(removed.slug, removed.qty, { quiet: true });
                  setRemoved(null);
                }}
              >
                Undo
              </button>
            </p>
          )}
          {missing.length > 0 && (
            <section aria-labelledby="complete" className="mb-4 rounded-[1.5rem] bg-[linear-gradient(135deg,#f8f3e9,#efe5d2)] p-4">
              <h3 id="complete" className="text-sm font-bold">Complete your routine</h3>
              <p className="mt-0.5 text-xs text-ink-soft">A full routine is cleanse, treat, moisturise and protect.</p>
              <ul className="mt-3 grid gap-2">
                {missing.slice(0, 2).map(({ label, product, href }) => (
                  <li key={product!.slug} className={`${famClass(product!.range)} grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-2.5`}>
                    <span className="tile-field niche-b relative size-12 overflow-hidden">
                      <Image src={assetsOf(product!.slug).cutout} alt="" fill sizes="56px" className="cutout-shadow object-contain object-bottom p-1" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-soft">{label}</span>
                      <span className="block truncate text-sm font-bold">{studioOf(product!.slug)?.short ?? displayName(product!)}</span>
                      <span className="block text-xs tabular-nums text-ink-soft">{money(product!.price)}</span>
                    </span>
                    {href ? (
                      <Link href={href} onClick={closeDrawer} className="pill min-h-11 px-3 text-sm font-bold">
                        Pick shade
                      </Link>
                    ) : (
                      <button type="button" onClick={() => add(product!.slug, 1, { quiet: true })} className="pill min-h-11 gap-1 px-3 text-sm font-bold" aria-label={`Add ${studioOf(product!.slug)?.short ?? product!.name} to bag`}>
                        Add <PlusIcon width={14} height={14} />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {items.length > 1 && (
            <details className="group mb-2 rounded-tile border border-ink/10 bg-paper px-4">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-bold [&::-webkit-details-marker]:hidden">
                How to use these together
                <ChevronIcon width={16} height={16} className="transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="pb-4">
                <RoutinePlan slugs={items.map((i) => i.slug)} compact onNavigate={closeDrawer} />
              </div>
            </details>
          )}
        </>
      )}
    </Sheet>
  );
}
