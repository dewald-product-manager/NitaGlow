"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { MinusIcon, PlusIcon } from "./icons";

export function AddToCartButton({
  slug,
  inStock = true,
  compact = false,
  label = "Add to cart",
  className = "",
}: {
  slug: string;
  inStock?: boolean;
  compact?: boolean;
  label?: string;
  className?: string;
}) {
  const { add } = useCart();
  if (!inStock) {
    return (
      <button type="button" disabled className={`btn btn-secondary ${className}`}>
        Out of stock
      </button>
    );
  }
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => add(slug)}
        className={`grid size-10 place-items-center rounded-full bg-ink text-white hover:bg-cobalt active:scale-95 ${className}`}
        aria-label={label}
      >
        <PlusIcon width={18} height={18} />
      </button>
    );
  }
  return (
    <button type="button" onClick={() => add(slug)} className={`btn btn-primary ${className}`}>
      {label}
    </button>
  );
}

export function QuantityStepper({
  value,
  onChange,
  label,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const h = size === "sm" ? "h-9" : "h-12";
  const w = size === "sm" ? "w-9" : "w-11";
  return (
    <div className={`inline-flex ${h} items-center rounded-full border border-line bg-paper`} role="group" aria-label={label}>
      <button type="button" className={`grid ${h} ${w} place-items-center rounded-full hover:bg-mist`} aria-label="Decrease quantity" onClick={() => onChange(value - 1)}>
        <MinusIcon width={16} height={16} />
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={`grid ${h} ${w} place-items-center rounded-full hover:bg-mist`} aria-label="Increase quantity" onClick={() => onChange(value + 1)}>
        <PlusIcon width={16} height={16} />
      </button>
    </div>
  );
}

/** Quantity picker + add button for the product page. */
export function BuyBox({ slug, inStock }: { slug: string; inStock: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  if (!inStock) return <AddToCartButton slug={slug} inStock={false} className="w-full" />;
  return (
    <div className="flex gap-3">
      <QuantityStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(20, n)))} label="Quantity" />
      <button type="button" className="btn btn-primary flex-1" onClick={() => add(slug, qty)}>
        Add to cart
      </button>
    </div>
  );
}
