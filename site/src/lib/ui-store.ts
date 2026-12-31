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
export type Toast = { id: number; text: string; action?: { label: string; run: () => void }; origin?: "nita"; closing?: boolean };
let toast: Toast | null = null;
let toastTimer: ReturnType<typeof setTimeout> | null = null;
let toastExitTimer: ReturnType<typeof setTimeout> | null = null;
const toastListeners = new Set<() => void>();
const emitToast = () => toastListeners.forEach((l) => l());

export function showToast(text: string, action?: Toast["action"], ms = 3200, origin?: Toast["origin"]) {
  if (toastTimer) clearTimeout(toastTimer);
  if (toastExitTimer) clearTimeout(toastExitTimer);
  toast = { id: Date.now(), text, action, origin };
  emitToast();
  toastTimer = setTimeout(dismissToast, ms);
}

export function dismissToast() {
  if (!toast || toast.closing) return;
  if (toastTimer) clearTimeout(toastTimer);
  toast = { ...toast, closing: true };
  emitToast();
  toastExitTimer = setTimeout(() => {
    toast = null;
    toastExitTimer = null;
    emitToast();
  }, toast.origin === "nita" ? 220 : 160);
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
