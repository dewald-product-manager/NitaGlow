"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useBrowserValue } from "@/lib/use-browser-value";
import { money } from "@/lib/money";

type SavedOrder = { id: string; total: number; method: string; date?: string; items: { name: string; qty: number }[] };

// Orders placed on this device. Replace with real customer accounts (sign-in,
// saved addresses, reorder) once the order backend is chosen.
export function AccountView() {
  const raw = useBrowserValue(() => localStorage.getItem("nitaglow-orders") ?? "[]", null);
  const orders = useMemo<SavedOrder[] | null>(() => {
    if (raw === null) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }, [raw]);

  if (orders === null) return <div className="mt-10 h-40 animate-pulse rounded-tile bg-paper" aria-busy="true" aria-label="Loading orders" />;

  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold">Orders on this device</h2>
      {orders.length === 0 ? (
        <div className="mt-4 rounded-tile bg-paper p-6">
          <p className="text-ink-soft">You haven&apos;t placed an order on this device yet.</p>
          <Link href="/shop" className="btn btn-primary mt-5">Start shopping</Link>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-tile bg-paper">
          {orders.map((o) => (
            <li key={o.id} className="flex flex-wrap items-start justify-between gap-4 p-5">
              <div>
                <p className="font-semibold">{o.id}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {o.date && new Date(o.date).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}
                  {o.date && ", "}
                  {o.items.reduce((n, i) => n + i.qty, 0)} items, paid by {o.method === "eft" ? "bank transfer" : "PayFast"}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold tabular-nums">{money(o.total)}</span>
                <Link href={`/shipping-details`} className="text-sm underline underline-offset-4">Track</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-8 text-sm text-muted">Full accounts with sign-in, saved addresses and one-click reorder are coming soon.</p>
    </div>
  );
}
