"use client";

import { useEffect, useMemo, useState } from "react";
import type { PickupPoint } from "@/lib/orders";
import { PinIcon } from "./icons";

type Locker = { code: string; name: string; address: string };

const PARGO_TOKEN = process.env.NEXT_PUBLIC_PARGO_MAP_TOKEN ?? "";
const PARGO_ORIGIN = "https://map.pargo.co.za";

let lockersPromise: Promise<Locker[]> | null = null;
const loadLockers = () => (lockersPromise ??= fetch("/api/pudo/lockers").then((r) => (r.ok ? r.json() : []), () => []));

/**
 * Choose a Pudo locker or a Pargo pickup point at checkout.
 * - Pudo: searchable list from /api/pudo/lockers (needs PUDO_API_KEY).
 * - Pargo: Pargo's own map in a dialog (needs NEXT_PUBLIC_PARGO_MAP_TOKEN);
 *   it posts the chosen point back to this window.
 * Without those keys the shopper types the locker or store name, and we
 * confirm it by WhatsApp before dispatch.
 */
export function PickupPicker({
  provider,
  near,
  value,
  onChange,
  error,
}: {
  provider: "pudo" | "pargo";
  near: string;
  value: PickupPoint | null;
  onChange: (p: PickupPoint | null) => void;
  error?: string;
}) {
  const label = provider === "pudo" ? "Pudo locker" : "Pargo point";

  if (value && value.provider === provider) {
    return (
      <div className="mt-4 flex items-start gap-3 rounded-tile border border-ink bg-paper p-4">
        <PinIcon width={20} height={20} className="mt-0.5 shrink-0" />
        <span className="min-w-0 flex-1 text-sm">
          <span className="block font-bold">{value.name}</span>
          {value.address && <span className="block text-ink-soft">{value.address}</span>}
          {value.code !== value.name && <span className="block text-xs text-muted">Code {value.code}</span>}
        </span>
        <button type="button" onClick={() => onChange(null)} className="link shrink-0 text-sm">
          Change
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4" id="pickupPoint" tabIndex={-1}>
      {provider === "pudo" ? <PudoList near={near} onChange={onChange} /> : PARGO_TOKEN ? <PargoMap near={near} onChange={onChange} /> : null}
      {(provider === "pargo" && !PARGO_TOKEN) || provider === "pudo" ? <ManualPoint provider={provider} label={label} onChange={onChange} /> : null}
      {error && <p className="mt-1.5 text-sm text-alert" role="alert">{error}</p>}
    </div>
  );
}

function PudoList({ near, onChange }: { near: string; onChange: (p: PickupPoint) => void }) {
  const [all, setAll] = useState<Locker[] | null>(null);
  const [q, setQ] = useState(near);
  useEffect(() => {
    let live = true;
    loadLockers().then((l) => live && setAll(l));
    return () => {
      live = false;
    };
  }, []);
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!all || t.length < 2) return [];
    return all.filter((l) => `${l.name} ${l.address}`.toLowerCase().includes(t)).slice(0, 6);
  }, [all, q]);

  if (!all || all.length === 0) return null;
  return (
    <div className="mb-4">
      <label htmlFor="pudo-search" className="mb-1.5 block text-sm font-medium">Find a locker near you</label>
      <input id="pudo-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Suburb, town or mall" className="field" enterKeyHint="search" autoComplete="off" />
      {hits.length > 0 && (
        <ul className="mt-2 grid gap-2">
          {hits.map((l) => (
            <li key={l.code}>
              <button type="button" onClick={() => onChange({ provider: "pudo", code: l.code, name: l.name, address: l.address })} className="flex w-full items-start gap-3 rounded-tile border border-line bg-paper p-3 text-left text-sm active:bg-[#f3ebdd] [@media(hover:hover)]:hover:border-muted">
                <PinIcon width={18} height={18} className="mt-0.5 shrink-0" />
                <span>
                  <span className="block font-bold">{l.name}</span>
                  <span className="block text-ink-soft">{l.address}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-muted">Can&apos;t find it? Type the locker name below.</p>
    </div>
  );
}

function PargoMap({ near, onChange }: { near: string; onChange: (p: PickupPoint) => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== PARGO_ORIGIN || !e.data || typeof e.data !== "object") return;
      const d = (e.data.data ?? e.data) as Record<string, string>;
      if (!d.pargoPointCode) return;
      onChange({ provider: "pargo", code: d.pargoPointCode, name: d.storeName ?? d.pargoPointCode, address: [d.address1, d.suburb, d.city].filter(Boolean).join(", ") });
      setOpen(false);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open, onChange]);

  const src = `${PARGO_ORIGIN}/?token=${encodeURIComponent(PARGO_TOKEN)}${near ? `&address=${encodeURIComponent(near)}` : ""}`;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-secondary w-full">
        <PinIcon width={18} height={18} /> Choose a Pargo point on the map
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Choose a Pargo point" className="fixed inset-0 z-[60] grid bg-ink/40 p-3 md:place-items-center md:p-8">
          <div className="flex h-full w-full flex-col overflow-hidden rounded-tile bg-porcelain md:h-[80vh] md:max-w-4xl">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="font-bold">Choose a Pargo point</span>
              <button type="button" onClick={() => setOpen(false)} className="link text-sm">Close</button>
            </div>
            <iframe title="Pargo pickup points" src={src} className="min-h-0 w-full flex-1 border-0" allow="geolocation" />
          </div>
        </div>
      )}
    </>
  );
}

function ManualPoint({ provider, label, onChange }: { provider: "pudo" | "pargo"; label: string; onChange: (p: PickupPoint) => void }) {
  const [text, setText] = useState("");
  const find = provider === "pudo" ? "https://www.pudo.co.za/" : "https://pargo.co.za/";
  const save = () => text.trim().length > 2 && onChange({ provider, code: text.trim(), name: text.trim() });
  return (
    <div>
      <label htmlFor={`${provider}-manual`} className="mb-1.5 block text-sm font-medium">{label} name or code</label>
      <div className="flex gap-2">
        <input
          id={`${provider}-manual`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              save();
            }
          }}
          placeholder={provider === "pudo" ? "e.g. Engen Rivonia Road" : "e.g. Clicks Sandton City"}
          className="field min-w-0 flex-1"
          enterKeyHint="done"
        />
        <button type="button" onClick={save} disabled={text.trim().length < 3} className="btn btn-secondary shrink-0 px-4 disabled:opacity-40">Use</button>
      </div>
      <p className="mt-1.5 text-xs text-muted">
        <a href={find} target="_blank" rel="noopener noreferrer" className="link">Find a {label.toLowerCase()}</a>, then enter its name. We confirm it with you before we send your parcel.
      </p>
    </div>
  );
}
