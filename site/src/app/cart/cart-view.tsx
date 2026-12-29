"use client";

import { InstalmentNote } from "@/components/instalment-note";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { displayName } from "@/lib/catalog-lite";
import { QuantityStepper } from "@/components/add-to-cart";
import { RangeSwatch } from "@/components/range-swatch";
import { RoutinePlan } from "@/components/routine-plan";
import { SHIPPING } from "@/data/site";

export function CartView() {
  const { items, subtotal, ready, setQty, remove } = useCart();

  if (!ready) return <div className="mt-10 h-64 animate-pulse rounded-tile bg-paper" aria-busy="true" aria-label="Loading cart" />;

  if (items.length === 0) {
    return (
      <div className="mt-10 max-w-xl">
        <p className="display text-2xl">Your cart is empty.</p>
        <p className="mt-2 text-ink-soft">Answer two questions to get a routine for your skin, or browse all 42 products.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/skin-concerns" className="btn btn-primary">Find your routine</Link>
          <Link href="/shop" className="btn btn-secondary">Shop all</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-8">
      <ul className="divide-y divide-line border-y border-line">
        {items.map((i) => (
          <li key={i.slug} className="grid grid-cols-[5.5rem_1fr] gap-x-4 py-6 sm:grid-cols-[8rem_1fr] sm:gap-x-6">
            <Link href={`/product/${i.slug}`} className="relative row-span-2 aspect-square overflow-hidden rounded-tile bg-paper">
              <Image src={i.product.image} alt={i.product.imageAlt} fill sizes="128px" className="object-contain p-2" />
            </Link>
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                <RangeSwatch range={i.product.range} />
                <Link href={`/product/${i.slug}`} className="mt-1 block font-semibold leading-snug hover:text-cobalt">
                  {displayName(i.product)}
                </Link>
                <p className="mt-0.5 text-sm text-muted">
                  {money(i.product.price)} each{i.product.size ? `, ${i.product.size}` : ""}
                </p>
              </div>
              <span className="whitespace-nowrap font-semibold tabular-nums">{money(i.lineTotal)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <QuantityStepper value={i.qty} onChange={(n) => setQty(i.slug, n)} label={`Quantity of ${i.product.name}`} size="sm" />
              <button type="button" onClick={() => remove(i.slug)} className="-mr-2 min-h-11 px-2 text-sm text-muted underline-offset-2 hover:text-ink hover:underline active:text-ink">
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <RoutinePlan slugs={items.map((i) => i.slug)} />
      </div>
      </div>
      <aside className="lg:col-span-4">
        <div className="rounded-tile bg-paper p-6 lg:sticky lg:top-24">
          <div className="flex items-baseline justify-between">
            <span className="font-semibold">Subtotal</span>
            <span className="display whitespace-nowrap text-2xl tabular-nums">{money(subtotal)}</span>
          </div>
          <InstalmentNote cents={subtotal} className="mt-1 text-right text-xs" />
          <div className="mt-2 flex items-baseline justify-between text-sm">
            <span className="text-ink-soft">Delivery</span>
            <span className="font-semibold">From {money(Math.min(...SHIPPING.methods.map((m) => m.price)))}</span>
          </div>
          <p className="mt-1 text-xs text-muted">To your door, a Pudo locker or a Pargo point, chosen at checkout.</p>
          <Link href="/checkout" className="btn btn-primary mt-5 w-full">Check out</Link>
          <Link href="/shop" className="mt-2 block py-2 text-center text-sm font-medium underline-offset-4 hover:underline">Continue shopping</Link>
        </div>
      </aside>
    </div>
  );
}
