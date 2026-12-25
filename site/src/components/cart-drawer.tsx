"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { displayName, shortName } from "@/lib/catalog-lite";
import { RangeSwatch } from "./range-swatch";
import { QuantityStepper } from "./add-to-cart";
import { CheckIcon, ChevronIcon, CloseIcon } from "./icons";
import { RoutinePlan } from "./routine-plan";
import { SHIPPING } from "@/data/site";

export function CartDrawer() {
  const { items, subtotal, count, drawerOpen, closeDrawer, setQty, remove, lastAdded } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const added = lastAdded ? items.find((i) => i.slug === lastAdded) : null;

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawer();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <div className={`fixed inset-0 z-50 ${drawerOpen ? "" : "pointer-events-none"}`} aria-hidden={!drawerOpen}>
      <div
        className={`absolute inset-0 bg-ink/35 transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
        onClick={closeDrawer}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        tabIndex={-1}
        inert={!drawerOpen}
        className={`absolute inset-y-0 right-0 flex w-[min(28rem,100vw)] flex-col bg-porcelain outline-none transition-transform duration-[380ms] ease-[var(--ease-out-soft)] ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line px-6">
          <h2 className="display text-xl">
            Your cart <span className="text-muted tabular-nums">({count})</span>
          </h2>
          <button type="button" onClick={closeDrawer} className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-mist" aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>

        {added && (
          <p className="flex items-center gap-2 border-b border-line bg-paper px-6 py-3 text-sm" role="status">
            <CheckIcon width={18} height={18} className="text-ok" />
            Added {shortName(added.product.name)}
          </p>
        )}

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4 px-6">
            <p className="display text-2xl">Your cart is empty.</p>
            <p className="text-ink-soft">Not sure where to start? Answer two questions and we&apos;ll suggest a full routine.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/skin-concerns" className="btn btn-primary" onClick={closeDrawer}>
                Find your routine
              </Link>
              <Link href="/shop" className="btn btn-secondary" onClick={closeDrawer}>
                Shop all
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain px-6">
            <ul className="divide-y divide-line">
              {items.map((i) => (
                <li key={i.slug} className="flex gap-4 py-5">
                  <Link href={`/product/${i.slug}`} onClick={closeDrawer} className="relative size-20 shrink-0 overflow-hidden rounded-tile bg-paper">
                    <Image src={i.product.image} alt={i.product.imageAlt} fill sizes="80px" className="object-contain p-1.5" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <RangeSwatch range={i.product.range} />
                    <Link href={`/product/${i.slug}`} onClick={closeDrawer} className="mt-0.5 text-sm font-semibold leading-snug hover:text-cobalt">
                      {displayName(i.product)}
                    </Link>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <QuantityStepper size="sm" value={i.qty} onChange={(n) => setQty(i.slug, n)} label={`Quantity of ${i.product.name}`} />
                      <span className="text-sm font-semibold tabular-nums">{money(i.lineTotal)}</span>
                    </div>
                    <button type="button" onClick={() => remove(i.slug)} className="mt-2 self-start text-xs text-muted underline-offset-2 hover:text-ink hover:underline">
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            {items.length > 1 && (
              <details className="group mb-6 rounded-tile border border-line bg-paper px-4">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold [&::-webkit-details-marker]:hidden">
                  How to use these together
                  <ChevronIcon width={16} height={16} className="transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="pb-4">
                  <RoutinePlan slugs={items.map((i) => i.slug)} compact onNavigate={closeDrawer} />
                </div>
              </details>
            )}
            </div>
            <div className="shrink-0 border-t border-line bg-paper px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">Subtotal</span>
                <span className="display text-xl tabular-nums">{money(subtotal)}</span>
              </div>
              <p className="mt-1 flex justify-between text-xs text-muted">
                <span>Courier delivery, anywhere in South Africa</span>
                <span className="font-semibold text-ink">{SHIPPING.methods[0].price === 0 ? "Free" : money(SHIPPING.methods[0].price)}</span>
              </p>
              <Link href="/checkout" onClick={closeDrawer} className="btn btn-primary mt-4 w-full">
                Check out
              </Link>
              <Link href="/cart" onClick={closeDrawer} className="mt-2 block py-2 text-center text-sm font-medium underline-offset-4 hover:underline">
                View cart
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
