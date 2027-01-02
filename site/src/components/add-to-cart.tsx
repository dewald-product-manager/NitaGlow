"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { showToast } from "@/lib/ui-store";
import { CheckIcon, MinusIcon, PlusIcon } from "./icons";

/** Briefly flags a successful add so the button can confirm it ("Added ✓"). */
export function useAddedFlash(ms = 1600) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const flash = () => {
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), ms);
  };
  return [added, flash] as const;
}

export function AddToCartButton({
  slug,
  inStock = true,
  compact = false,
  label = "Add to bag",
  className = "",
}: {
  slug: string;
  inStock?: boolean;
  compact?: boolean;
  label?: string;
  className?: string;
}) {
  const { add, openDrawer } = useCart();
  const [added, flash] = useAddedFlash();
  const onAdd = () => {
    if (compact) {
      // Quick add from a list: confirm in place and keep browsing.
      add(slug, 1, { quiet: true });
      showToast("Added to your bag", { label: "View bag", run: openDrawer });
    } else {
      add(slug);
    }
    flash();
  };
  if (!inStock) {
    return compact ? (
      <span className={`text-xs font-semibold text-muted ${className}`}>Out of stock</span>
    ) : (
      <button type="button" disabled className={`btn btn-secondary ${className}`}>
        Out of stock
      </button>
    );
  }
  if (compact) {
    return (
      <button type="button" onClick={onAdd} data-state={added ? "success" : undefined} className={`pill ${className}`} aria-label={added ? "Added to bag" : label}>
        {added ? (
          <>
            Added <CheckIcon width={15} height={15} className="added-check" />
          </>
        ) : (
          <>
            Add <PlusIcon width={15} height={15} />
          </>
        )}
      </button>
    );
  }
  return (
    <button type="button" onClick={onAdd} data-state={added ? "success" : undefined} className={`btn btn-primary ${className}`}>
      {added ? <AddedLabel /> : label}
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
  const h = size === "sm" ? "h-11" : "h-12";
  const w = "w-11";
  return (
    <div className={`inline-flex ${h} items-center rounded-[var(--radius-control)] border border-line bg-paper`} role="group" aria-label={label}>
      <button type="button" className={`grid ${h} ${w} place-items-center rounded-[var(--radius-control)] hover:bg-mist active:bg-line`} aria-label="Decrease quantity" onClick={() => onChange(value - 1)}>
        <MinusIcon width={16} height={16} />
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={`grid ${h} ${w} place-items-center rounded-[var(--radius-control)] hover:bg-mist active:bg-line`} aria-label="Increase quantity" onClick={() => onChange(value + 1)}>
        <PlusIcon width={16} height={16} />
      </button>
    </div>
  );
}

/** Quantity picker + add button for the product page. */
export function BuyBox({ slug, inStock, priceLabel }: { slug: string; inStock: boolean; priceLabel?: string }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, flash] = useAddedFlash();
  if (!inStock) return <AddToCartButton slug={slug} inStock={false} className="w-full" />;
  return (
    <div className="flex gap-3" id="buy-box">
      <QuantityStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(20, n)))} label="Quantity" />
      <button
        type="button"
        className="btn btn-primary flex-1"
        data-state={added ? "success" : undefined}
        onClick={() => {
          add(slug, qty);
          flash();
        }}
      >
        {added ? <AddedLabel /> : <>Add to bag{priceLabel && <span className="font-normal opacity-85">· {priceLabel}</span>}</>}
      </button>
    </div>
  );
}

/** Inline and docked actions share quantity and confirmation state. */
export function ProductPurchase({ slug, name, price, inStock }: { slug: string; name: string; price: string; inStock: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, flash] = useAddedFlash();
  const show = useScrolledPast("buy-box");
  if (!inStock) return <AddToCartButton slug={slug} inStock={false} className="w-full" />;

  const addSelectedQuantity = () => {
    add(slug, qty);
    flash();
  };

  return (
    <>
      <div className="flex gap-3" id="buy-box">
        <QuantityStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(20, n)))} label="Quantity" />
        <button type="button" className="btn btn-primary flex-1" data-state={added ? "success" : undefined} onClick={addSelectedQuantity}>
          {added ? <AddedLabel /> : "Add to bag"}
        </button>
      </div>
      <DockedBar show={show}>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="text-sm tabular-nums text-ink-soft">{price} · Qty {qty}</p>
          </div>
          <button type="button" className="btn btn-primary shrink-0" data-state={added ? "success" : undefined} onClick={addSelectedQuantity}>
            {added ? <AddedLabel /> : "Add to bag"}
          </button>
        </div>
      </DockedBar>
    </>
  );
}

function AddedLabel() {
  return (
    <span className="added-confirmation inline-flex items-center gap-2" role="status">
      Added <CheckIcon width={16} height={16} className="added-check" />
    </span>
  );
}

/** True once the element with this id has scrolled up out of view. Passive and rAF-throttled;
 *  looks the node up on each check so it survives re-renders that replace it. */
export function useScrolledPast(id: string) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      // Cached route segments can still contain a hidden copy of this id.
      const el = Array.from(document.querySelectorAll<HTMLElement>("#" + CSS.escape(id)))
        .find((node) => node.getClientRects().length > 0);
      setPast(el ? el.getBoundingClientRect().bottom < 0 : false);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    check();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [id]);
  return past;
}

/** Mobile bar that docks above the tab bar. */
export function DockedBar({ show, children }: { show: boolean; children: React.ReactNode }) {
  const dock = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const html = document.documentElement;
    const el = dock.current;
    if (!show || !el) return;
    const measure = () => html.style.setProperty("--ng-dock-height", el.offsetHeight + "px");
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      observer.disconnect();
      html.style.removeProperty("--ng-dock-height");
    };
  }, [show]);
  return (
    <div
      ref={dock}
      aria-hidden={!show}
      inert={!show}
      className={`fixed inset-x-0 bottom-[calc(var(--ng-tab-height,0px)+env(safe-area-inset-bottom,0px))] z-30 border-t border-line bg-porcelain/95 px-4 py-3 backdrop-blur-md transition-[transform,opacity] duration-[var(--duration-drawer)] ease-[var(--ease-settle)] lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+5rem)] opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

/**
 * Mobile-only bar that appears once the main add-to-cart button scrolls out
 * of view, so the action stays under the thumb.
 */
export function StickyBuyBar({ slug, name, price, inStock }: { slug: string; name: string; price: string; inStock: boolean }) {
  const show = useScrolledPast("buy-box");
  if (!inStock) return null;
  return (
    <DockedBar show={show}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="text-sm tabular-nums text-ink-soft">{price}</p>
        </div>
        <AddToCartButton slug={slug} className="shrink-0" />
      </div>
    </DockedBar>
  );
}
