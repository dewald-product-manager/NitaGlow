"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useBrowserValue } from "@/lib/use-browser-value";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { SITE } from "@/data/site";
import { CheckIcon } from "@/components/icons";
import { RoutinePlan } from "@/components/routine-plan";

type LastOrder = { id: string; total: number; method: "payfast" | "payflex" | "payjustnow" | "eft"; email: string; firstName: string; items: { slug?: string; name: string; qty: number; lineTotal: number }[] };

export function OrderComplete() {
  const { clear, ready } = useCart();
  const orderId = useBrowserValue(() => new URLSearchParams(window.location.search).get("order"), null);
  const demo = useBrowserValue(() => new URLSearchParams(window.location.search).get("demo"), null);
  const savedRaw = useBrowserValue(() => sessionStorage.getItem("nitaglow-last-order"), null);
  const order = useMemo(() => {
    try {
      const saved = JSON.parse(savedRaw ?? "null") as LastOrder | null;
      return saved && saved.id === orderId ? saved : null;
    } catch {
      return null;
    }
  }, [savedRaw, orderId]);

  const slugs = order?.items.flatMap((i) => (i.slug ? [i.slug] : [])) ?? [];

  // Keep a local order history for the account page.
  useEffect(() => {
    if (!order) return;
    try {
      const history = JSON.parse(localStorage.getItem("nitaglow-orders") ?? "[]") as LastOrder[];
      if (!history.some((o) => o.id === order.id)) localStorage.setItem("nitaglow-orders", JSON.stringify([{ ...order, date: new Date().toISOString() }, ...history].slice(0, 20)));
    } catch {}
  }, [order]);

  // Returning from PayFast: the cart can be cleared now.
  useEffect(() => {
    if (ready && order) clear();
  }, [ready, order, clear]);

  return (
    <div>
      <span className="order-confirmation grid size-14 place-items-center rounded-full bg-ok text-white">
        <CheckIcon width={28} height={28} />
      </span>
      <h1 className="display mt-6 text-[clamp(2.5rem,5vw,4rem)]">
        {order ? `Thank you, ${order.firstName}.` : "Thank you for your order."}
      </h1>
      {orderId && (
        <p className="mt-3 text-lg text-ink-soft">
          Your order number is <strong className="text-ink">{orderId}</strong>.
        </p>
      )}

      {demo === "payjustnow" && (
        <p className="mt-6 rounded-tile border border-line bg-paper p-4 text-sm" role="status">
          Preview only: PayJustNow isn&apos;t connected to this store yet, so nothing was charged and this order won&apos;t ship.
        </p>
      )}
      {order?.method === "eft" ? (
        <div className="mt-8 rounded-tile bg-paper p-6">
          <h2 className="font-semibold">Next step: pay by bank transfer</h2>
          <p className="mt-2 text-ink-soft">
            We&apos;ll email our banking details to <strong className="text-ink">{order.email}</strong>. Pay {money(order.total)} and use{" "}
            <strong className="text-ink">{order.id}</strong> as your payment reference. We dispatch your order as soon as the payment clears.
          </p>
        </div>
      ) : (
        <p className="mt-6 text-ink-soft">
          Your order is in. {order ? <>We&apos;ll email your confirmation to <strong className="text-ink">{order.email}</strong></> : "We'll email your confirmation"} and let you know when your order is with the courier.
        </p>
      )}

      {order && (
        <div className="mt-8 rounded-tile border border-line p-6">
          <h2 className="font-semibold">Your order</h2>
          <ul className="mt-3 divide-y divide-line text-sm">
            {order.items.map((i) => (
              <li key={i.name} className="flex justify-between gap-4 py-2.5">
                <span>{i.qty} × {i.name}</span>
                <span className="shrink-0 whitespace-nowrap tabular-nums">{money(i.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t border-line pt-3 font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{money(order.total)}</span>
          </p>
        </div>
      )}

      {slugs.length > 0 && (
        <section className="mt-10" aria-labelledby="use-heading">
          <h2 id="use-heading" className="display text-2xl">While you wait: how to use what you ordered</h2>
          <p className="mt-2 text-ink-soft">Save this page or take a screenshot. Start one new product at a time, and introduce actives slowly.</p>
          <div className="mt-5">
            <RoutinePlan slugs={slugs} title={null} />
          </div>
        </section>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/actives" className="btn btn-primary">Learn what&apos;s in your products</Link>
        <Link href="/shop" className="btn btn-secondary">Continue shopping</Link>
      </div>
      <p className="mt-6 text-sm text-ink-soft">
        Questions about your order? Email <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a> or{" "}
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp us</a>.
      </p>
    </div>
  );
}
