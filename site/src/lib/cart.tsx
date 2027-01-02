"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { getLiteProduct as getProduct, type LiteProduct as Product } from "@/lib/catalog-lite";

export type CartLine = { slug: string; qty: number };
export type CartItem = CartLine & { product: Product; lineTotal: number };

const KEY = "nitaglow-cart-v1";
const MAX_QTY = 20;
const EMPTY: CartLine[] = [];

// A tiny external store over localStorage so every tab and component agrees.
let cache: CartLine[] | null = null;
const listeners = new Set<() => void>();

function read(): CartLine[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((l) => getProduct(l.slug) && l.qty > 0) : [];
  } catch {
    cache = [];
  }
  return cache!;
}

function write(next: CartLine[]) {
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

type CartContext = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  /** quiet: confirm inline instead of opening the drawer. */
  add: (slug: string, qty?: number, opts?: { quiet?: boolean }) => void;
  addMany: (slugs: string[]) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  /** Slug of the most recently added product, for confirmation UI. */
  lastAdded: string | null;
};

const Ctx = createContext<CartContext | null>(null);
const Actions = createContext<Pick<CartContext, "add" | "openDrawer"> | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const add = useCallback((slug: string, qty = 1, opts?: { quiet?: boolean }) => {
    const cur = read();
    const existing = cur.find((l) => l.slug === slug);
    const next = existing
      ? cur.map((l) => (l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
      : [...cur, { slug, qty: Math.min(MAX_QTY, qty) }];
    write(next);
    setLastAdded(slug);
    if (!opts?.quiet) setDrawerOpen(true);
  }, []);

  const addMany = useCallback((slugs: string[]) => {
    let next = read();
    for (const slug of slugs) {
      if (!getProduct(slug)) continue;
      next = next.some((l) => l.slug === slug) ? next : [...next, { slug, qty: 1 }];
    }
    write(next);
    setLastAdded(null);
    setDrawerOpen(true);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    const q = Math.max(0, Math.min(MAX_QTY, Math.round(qty)));
    write(q === 0 ? read().filter((l) => l.slug !== slug) : read().map((l) => (l.slug === slug ? { ...l, qty: q } : l)));
  }, []);

  const remove = useCallback((slug: string) => write(read().filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => write([]), []);
  const actions = useMemo(() => ({ add, openDrawer: () => setDrawerOpen(true) }), [add]);

  const value = useMemo<CartContext>(() => {
    const items = lines.flatMap((l) => {
      const product = getProduct(l.slug);
      return product ? [{ ...l, product, lineTotal: product.price * l.qty }] : [];
    });
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.lineTotal, 0),
      ready,
      ...actions,
      addMany,
      setQty,
      remove,
      clear,
      drawerOpen,
      closeDrawer: () => setDrawerOpen(false),
      lastAdded,
    };
  }, [lines, ready, actions, addMany, setQty, remove, clear, drawerOpen, lastAdded]);

  return <Ctx.Provider value={value}><Actions.Provider value={actions}>{children}</Actions.Provider></Ctx.Provider>;
}

// Product buttons dispatch actions without subscribing to every cart update.
export function useCartActions() {
  const actions = useContext(Actions);
  if (!actions) throw new Error("useCartActions must be used inside <CartProvider>");
  return actions;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
