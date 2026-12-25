"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * Reads a browser-only value (URL, storage) without a hydration mismatch.
 * Returns `serverValue` during SSR and the first client render. `read` must
 * return a primitive so React can compare snapshots.
 */
export function useBrowserValue<T extends string | number | boolean | null>(read: () => T, serverValue: T): T {
  return useSyncExternalStore(noopSubscribe, read, () => serverValue);
}
