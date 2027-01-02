"use client";

/*
  Small localStorage-backed lists (saved products, recently viewed, recent
  searches) that every component and tab agree on. Nothing leaves the device.
*/
import { useCallback, useSyncExternalStore } from "react";
import { getLiteProduct } from "@/lib/catalog-lite";

type Store = { read: () => string[]; write: (next: string[]) => void; subscribe: (cb: () => void) => () => void };

const EMPTY: string[] = [];
const stores = new Map<string, Store>();

function storeFor(key: string, max: number, validate: (v: string) => boolean): Store {
  const hit = stores.get(key);
  if (hit) return hit;
  let cache: string[] | null = null;
  const listeners = new Set<() => void>();
  const read = () => {
    if (cache) return cache;
    try {
      const parsed = JSON.parse(localStorage.getItem(key) ?? "[]");
      cache = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string" && validate(v)).slice(0, max) : [];
    } catch {
      cache = [];
    }
    return cache;
  };
  const write = (next: string[]) => {
    cache = next.slice(0, max);
    try {
      localStorage.setItem(key, JSON.stringify(cache));
    } catch {
      /* storage full or blocked: keep the in-memory copy */
    }
    listeners.forEach((l) => l());
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key !== key && e.key !== null) return;
    cache = null;
    listeners.forEach((listener) => listener());
  };
  const subscribe = (cb: () => void) => {
    if (!listeners.size) window.addEventListener("storage", onStorage);
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
      if (!listeners.size) window.removeEventListener("storage", onStorage);
    };
  };
  const store = { read, write, subscribe };
  stores.set(key, store);
  return store;
}

const isProduct = (slug: string) => !!getLiteProduct(slug);

function useList(key: string, max: number, validate: (v: string) => boolean) {
  const store = storeFor(key, max, validate);
  const list = useSyncExternalStore(store.subscribe, store.read, () => EMPTY);
  return [list, store] as const;
}

const savedStore = storeFor("nitaglow-saved-v1", 60, isProduct);

export function useSaved() {
  const saved = useSyncExternalStore(savedStore.subscribe, savedStore.read, () => EMPTY);
  const clear = useCallback(() => savedStore.write([]), []);
  return { saved, clear };
}

/** A grid heart only needs to re-render when its own product changes. */
export function useSavedProduct(slug: string) {
  const on = useSyncExternalStore(savedStore.subscribe, () => savedStore.read().includes(slug), () => false);
  const toggle = () => {
    const cur = savedStore.read();
    const next = !cur.includes(slug);
    savedStore.write(next ? [slug, ...cur] : cur.filter((s) => s !== slug));
    return next;
  };
  return { on, toggle };
}

/** Most recent first, without duplicates. */
export function useRecentlyViewed() {
  const [recent, store] = useList("nitaglow-recent-v1", 8, isProduct);
  const push = useCallback((slug: string) => store.write([slug, ...store.read().filter((s) => s !== slug)]), [store]);
  const clear = useCallback(() => store.write([]), [store]);
  return { recent, push, clear };
}

export function useRecentSearches() {
  const [searches, store] = useList("nitaglow-searches-v1", 6, (v) => v.length > 0 && v.length < 60);
  const push = useCallback(
    (q: string) => {
      const t = q.trim();
      if (t.length < 2) return;
      store.write([t, ...store.read().filter((s) => s.toLowerCase() !== t.toLowerCase())]);
    },
    [store],
  );
  const clear = useCallback(() => store.write([]), [store]);
  return { searches, push, clear };
}
