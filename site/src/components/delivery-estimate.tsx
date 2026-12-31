"use client";

import { useState } from "react";
import { SHIPPING } from "@/data/site";
import { estimate } from "@/lib/delivery";
import { money } from "@/lib/money";
import { useBrowserValue } from "@/lib/use-browser-value";
import { PinIcon, TruckIcon } from "./icons";

/**
 * Delivery dates worked out on the shopper's clock, in South African business
 * days (weekends and public holidays skipped, 12:00 dispatch cut-off).
 */
const SHORT: Record<string, string> = { door: "To your door", express: "Express", pudo: "Pudo locker", pargo: "Pargo point" };

export function DeliveryEstimate() {
  // Minutes since epoch: re-read on each render on the client, 0 on the server.
  const minute = useBrowserValue(() => Math.floor(Date.now() / 60000), 0);
  const [method, setMethod] = useState("door");
  const m = SHIPPING.methods.find((x) => x.id === method)!;
  const est = minute ? estimate(method, new Date(minute * 60000)) : null;

  return (
    <div className="rounded-tile border border-ink/10 bg-paper p-4">
      <div className="flex items-start gap-3">
        {m.kind === "point" ? <PinIcon className="mt-0.5 shrink-0" width={20} height={20} /> : <TruckIcon className="mt-0.5 shrink-0" width={20} height={20} />}
        <div className="min-w-0 flex-1 text-sm">
          <p>
            <span className="font-bold">{m.kind === "point" ? "Ready to collect" : "Arrives"} {est ? est.label : "in a few business days"}</span>
            <span className="text-ink-soft"> · {m.label} {money(m.price)}</span>
          </p>
          <p className="mt-0.5 text-ink-soft">{est ? est.cutoffNote : "Ships within one business day"}. Example estimate; your exact date is confirmed at checkout.</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Delivery option">
        {SHIPPING.methods.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={method === x.id} onClick={() => setMethod(x.id)} className="chip min-h-11 px-3.5 text-[0.8125rem]">
            {SHORT[x.id] ?? x.label}
          </button>
        ))}
      </div>
    </div>
  );
}
