"use client";

/*
  Global sheets that any button can open: search, the shop directory and
  product quick look. One open at a time, like a native app's modal stack.
*/
import { useSyncExternalStore } from "react";

export type Sheet = { kind: "none" } | { kind: "search"; query?: string } | { kind: "menu" } | { kind: "quick"; slug: string };

let state: Sheet = { kind: "none" };
const listeners = new Set<() => void>();
const NONE: Sheet = { kind: "none" };

export function openSheet(next: Sheet) {
  state = next;
  listeners.forEach((l) => l());
}

export const closeSheet = () => openSheet(NONE);

export function useSheet(): Sheet {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => NONE,
  );
}

/* Toasts: short confirmations with one optional action, announced politely. */
export type Toast = { id: number; text: string; action?: { label: string; run: () => void } };
let toast: Toast | null = null;
let toastTimer: ReturnType<typeof setTimeout> | null = null;
const toastListeners = new Set<() => void>();
const emitToast = () => toastListeners.forEach((l) => l());

export function showToast(text: string, action?: Toast["action"], ms = 3200) {
  toast = { id: Date.now(), text, action };
  emitToast();
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast = null;
    emitToast();
  }, ms);
}

export function dismissToast() {
  toast = null;
  emitToast();
}

export function useToast(): Toast | null {
  return useSyncExternalStore(
    (cb) => {
      toastListeners.add(cb);
      return () => toastListeners.delete(cb);
    },
    () => toast,
    () => null,
  );
}
