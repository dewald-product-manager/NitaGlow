"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { displayName } from "@/lib/catalog-lite";
import { QuantityStepper } from "@/components/add-to-cart";
import { RangeSwatch } from "@/components/range-swatch";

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
      <ul className="divide-y divide-line border-y border-line lg:col-span-8">
        {items.map((i) => (
          <li key={i.slug} className="flex gap-5 py-6">
            <Link href={`/product/${i.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-tile bg-paper sm:size-32">
              <Image src={i.product.image} alt={i.product.imageAlt} fill sizes="128px" className="object-contain p-2" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start">
              <div className="flex-1">
                <RangeSwatch range={i.product.range} />
                <Link href={`/product/${i.slug}`} className="mt-1 block font-semibold hover:text-cobalt">{displayName(i.product)}</Link>
                <p className="mt-0.5 text-sm text-muted">
                  {money(i.product.price)} each{i.product.size ? `, ${i.product.size}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <QuantityStepper value={i.qty} onChange={(n) => setQty(i.slug, n)} label={`Quantity of ${i.product.name}`} size="sm" />
                <span className="w-24 text-right font-semibold tabular-nums">{money(i.lineTotal)}</span>
              </div>
            </div>
            <button type="button" onClick={() => remove(i.slug)} className="self-start text-sm text-muted underline-offset-2 hover:text-ink hover:underline">
              Remove
            </button>
          </li>
        ))}
      </ul>
      <aside className="lg:col-span-4">
        <div className="rounded-tile bg-paper p-6 lg:sticky lg:top-24">
          <div className="flex items-baseline justify-between">
            <span className="font-semibold">Subtotal</span>
            <span className="display text-2xl tabular-nums">{money(subtotal)}</span>
          </div>
          <p className="mt-1 text-sm text-muted">Delivery and payment are confirmed at checkout.</p>
          <Link href="/checkout" className="btn btn-primary mt-5 w-full">Check out</Link>
          <Link href="/shop" className="mt-2 block py-2 text-center text-sm font-medium underline-offset-4 hover:underline">Continue shopping</Link>
        </div>
      </aside>
    </div>
  );
}
