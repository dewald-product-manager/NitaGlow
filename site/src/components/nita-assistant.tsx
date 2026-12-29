"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { SITE } from "@/data/site";
import { FAQS, type Faq } from "@/data/faq";
import { avoidInPregnancy } from "@/data/safety";
import { LITE_PRODUCTS, getLiteProduct, shortName } from "@/lib/catalog-lite";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { CONFIDENT, matchFaqs, productScore } from "@/lib/nita-match";
import { concernFor } from "@/lib/search";
import { assetsOf } from "@/lib/studio";
import { showToast } from "@/lib/ui-store";
import { ArrowIcon, BagIcon, CheckIcon, DropIcon, WhatsAppIcon } from "./icons";
import { Sheet } from "./sheet";

const SEEN = "nita-intro";

/** The approved monogram: the n and its peach dot are separate layers so the dot can land on its own. */
function NitaMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`nita-mark relative block aspect-[902/645] ${className}`}>
      <Image src="/studio/brand/nita-n.webp" alt="" fill sizes="48px" className="nita-n object-contain" unoptimized />
      <span className="nita-dot absolute left-[83.76%] top-[12.33%] aspect-square w-[17.2%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fbd4b7]" />
    </span>
  );
}

/**
 * Nita, the store's shopping guide. A quiet button that introduces itself once
 * per visit (the n is written in, the dot lands, "Ask Nita" slides out and
 * tucks away), then opens a sheet with the most useful starting points.
 * Questions are matched to the answer bank (src/data/faq.ts): Nita asks
 * "Did you mean…?" and opens the answer once confirmed. Shopping questions
 * get products with Add to bag. With NEXT_PUBLIC_NITA_AI=1 and a Qwen or Kimi
 * key on the server (/api/nita), unmatched questions get an AI answer.
 */
export function NitaAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const fab = useRef<HTMLButtonElement>(null);

  // The intro plays after a 1.1s delay, so a returning visitor's button is made static before it starts.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN)) fab.current?.removeAttribute("data-intro");
      else sessionStorage.setItem(SEEN, "1");
    } catch {
      /* private mode: just play it */
    }
  }, []);

  if (pathname.startsWith("/checkout")) return null;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Ask Nita, your skincare guide"
        onClick={() => setOpen(true)}
        ref={fab}
        data-intro=""
        className="nita-fab group fixed right-4 z-[35] flex items-center bottom-[calc(3.75rem+env(safe-area-inset-bottom,0px)+0.875rem)] [html[data-docked]_&]:bottom-[calc(3.75rem+env(safe-area-inset-bottom,0px)+5.25rem)] lg:bottom-6 lg:right-6"
      >
        <span className="nita-label pointer-events-none absolute right-[calc(100%+0.5rem)] whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[0.8125rem] font-bold text-porcelain shadow-[0_0.5rem_1.25rem_-0.5rem_rgb(57_4_31/0.5)]">
          Ask Nita
        </span>
        <span className="nita-orb grid size-14 place-items-center rounded-full bg-[radial-gradient(at_30%_25%,#fffdf9,#f6ede0_80%)] shadow-[0_0.875rem_1.75rem_-0.75rem_rgb(74_32_18/0.45),0_0_0_1px_rgb(57_4_31/0.07),inset_0_1px_0_#fff] transition-transform duration-200 active:scale-[0.94] lg:size-[3.75rem] [@media(hover:hover)]:group-hover:scale-105">
          <NitaMark className="w-[2.15rem] lg:w-[2.35rem]" />
        </span>
      </button>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        label="Nita, your skincare guide"
        title={
          <span className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-full bg-[radial-gradient(at_30%_25%,#fffdf9,#f3e8d8_80%)] shadow-[0_0_0_1px_rgb(57_4_31/0.08)]">
              <NitaMark className="w-6" />
            </span>
            <span className="leading-tight">
              <span className="display block text-xl">Nita</span>
              <span className="block text-xs text-ink-soft">Your skincare guide</span>
            </span>
          </span>
        }
      >
        <NitaPanel pathname={pathname} onDone={() => setOpen(false)} />
      </Sheet>
    </>
  );
}

function greeting(pathname: string) {
  if (pathname.startsWith("/product/")) {
    const p = getLiteProduct(pathname.split("/")[2] ?? "");
    if (p) return { text: `Questions about ${shortName(p.name)}? Ask me how to use it, what to pair it with, or anything about your skin.`, product: p.name };
  }
  if (pathname.startsWith("/cart")) return { text: "Want to check your routine is complete, or pay in instalments? Ask me." };
  if (pathname === "/vivante-tinted-spf") return { text: "Looking for your shade? Start with the name on your current tube, or ask me." };
  return { text: "Hi, I'm Nita. Ask me about your skin, a product or your order, and I'll help you find what you need." };
}

const POPULAR = ["start-vitamin-a", "vitamin-c-and-a", "breakouts", "pregnancy", "instalments", "delivery-time"];
const FAQ_BY_ID = new Map(FAQS.map((f) => [f.id, f]));
const AI = process.env.NEXT_PUBLIC_NITA_AI === "1";

type Msg =
  | { id: number; from: "you"; text: string }
  | { id: number; from: "nita"; kind: "confirm"; faq: Faq; others: Faq[]; asked: string; settled?: "yes" | "no" }
  | { id: number; from: "nita"; kind: "answer"; faq: Faq }
  | { id: number; from: "nita"; kind: "shop"; text: string; slugs: string[]; related: Faq[]; concern?: string; asked: string }
  | { id: number; from: "nita"; kind: "text"; text: string; slugs?: string[] };

type NewMsg = Msg extends infer M ? (M extends Msg ? Omit<M, "id"> : never) : never;

let indexPromise: Promise<Record<string, string>> | null = null;
const loadIndex = (): Promise<Record<string, string>> => (indexPromise ??= fetch("/api/search-index").then((r) => (r.ok ? r.json() : {}), () => ({})));

function NitaPanel({ pathname, onDone }: { pathname: string; onDone: () => void }) {
  const [q, setQ] = useState("");
  const [thread, setThread] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const nextId = useRef(1);
  const end = useRef<HTMLDivElement>(null);
  const g = greeting(pathname);
  const wa = (text: string) => `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

  // Typeahead: likely questions while typing. Choosing one counts as confirming it.
  const suggestions = useMemo(() => (q.trim().length >= 3 ? matchFaqs(q, 3).filter((m) => m.score >= 0.34) : []), [q]);

  useEffect(() => {
    loadIndex();
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [thread.length, busy]);

  const push = (...m: NewMsg[]) => setThread((t) => [...t, ...m.map((x) => ({ ...x, id: nextId.current++ }) as Msg)]);
  const settle = (id: number, settled: "yes" | "no") => setThread((t) => t.map((m) => (m.id === id && m.from === "nita" && m.kind === "confirm" ? { ...m, settled } : m)));

  const open = (faq: Faq) => push({ from: "nita", kind: "answer", faq });

  /** No confident answer: help them shop, then (optionally) ask the AI. */
  const shop = async (text: string) => {
    setBusy(true);
    const index = await loadIndex();
    const slugs = LITE_PRODUCTS.filter((p) => p.inStock)
      .map((p) => ({ slug: p.slug, s: productScore(index[p.slug] ?? p.name.toLowerCase(), text) }))
      .filter((r) => r.s >= 2)
      .sort((a, b) => b.s - a.s)
      .slice(0, 3)
      .map((r) => r.slug);
    const related = matchFaqs(text, 3).filter((m) => m.score >= 0.3).map((m) => m.faq);
    const concern = concernFor(text)?.id;

    if (AI) {
      try {
        const res = await fetch("/api/nita", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: text, page: pathname }) });
        if (res.ok) {
          const data = (await res.json()) as { text: string; products: string[] };
          if (data.text) {
            push({ from: "nita", kind: "text", text: data.text, slugs: data.products.length ? data.products : slugs });
            setBusy(false);
            return;
          }
        }
      } catch {
        /* fall back to the catalogue below */
      }
    }
    push(
      slugs.length
        ? { from: "nita", kind: "shop", text: "Here's what I'd look at first:", slugs, related, concern, asked: text }
        : { from: "nita", kind: "shop", text: "I don't have an answer for that one yet. Our team can help on WhatsApp, or try one of these:", slugs: [], related: related.length ? related : POPULAR.slice(0, 3).map((id) => FAQ_BY_ID.get(id)!), concern, asked: text },
    );
    setBusy(false);
  };

  const ask = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setQ("");
    push({ from: "you", text: t });
    const [top, ...rest] = matchFaqs(t, 3);
    if (top && top.score >= CONFIDENT) push({ from: "nita", kind: "confirm", faq: top.faq, others: rest.filter((m) => m.score >= 0.4).map((m) => m.faq), asked: t });
    else void shop(t);
  };

  const pick = (faq: Faq) => {
    setQ("");
    push({ from: "you", text: faq.q });
    open(faq);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(q);
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <Bubble>{g.text}</Bubble>

      {thread.length === 0 && !q.trim() && (
        <div className="grid gap-2">
          <p className="text-xs font-bold text-ink-soft">People often ask</p>
          <ul className="flex flex-wrap gap-2">
            {POPULAR.map((id) => {
              const f = FAQ_BY_ID.get(id)!;
              return (
                <li key={id}>
                  <button type="button" onClick={() => pick(f)} className="chip min-h-10 px-3.5 text-left text-[0.8125rem]">
                    {f.q}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-1 grid grid-cols-2 gap-2">
            <Link href="/skin-concerns" onClick={onDone} className="flex min-h-14 items-center gap-2.5 rounded-tile border border-ink/10 bg-paper px-3 py-2.5 text-sm font-bold active:bg-[#f3ebdd]">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f4e7da]"><DropIcon width={16} height={16} /></span>
              Find my routine
            </Link>
            <a href={wa(g.product ? `Hi Nita Glow, I have a question about ${g.product}.` : "Hi Nita Glow, I'd like advice on a Vivanté routine.")} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-2.5 rounded-tile border border-ink/10 bg-paper px-3 py-2.5 text-sm font-bold active:bg-[#f3ebdd]">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e3f1e8] text-[#1f7a4d]"><WhatsAppIcon width={16} height={16} /></span>
              Talk to someone
            </a>
          </div>
        </div>
      )}

      <div aria-live="polite" className="grid gap-4">
        {thread.map((m) => {
          if (m.from === "you") return <p key={m.id} className="max-w-[85%] justify-self-end rounded-[1.25rem_1.25rem_0.375rem_1.25rem] bg-ink px-4 py-2.5 text-[0.9375rem] text-porcelain">{m.text}</p>;
          if (m.kind === "confirm")
            return (
              <div key={m.id} className="grid gap-2">
                <Bubble>
                  Did you mean: <strong className="font-bold">&ldquo;{m.faq.q}&rdquo;</strong>
                </Bubble>
                {!m.settled && (
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => { settle(m.id, "yes"); open(m.faq); }} className="btn btn-primary min-h-11 px-4 text-sm">
                      <CheckIcon width={16} height={16} /> Yes, show me
                    </button>
                    <button type="button" onClick={() => { settle(m.id, "no"); if (!m.others.length) void shop(m.asked); }} className="btn btn-secondary min-h-11 px-4 text-sm">
                      No, something else
                    </button>
                  </div>
                )}
                {m.settled === "no" && m.others.length > 0 && (
                  <div className="grid gap-2">
                    <p className="text-xs font-bold text-ink-soft">Or did you mean</p>
                    {m.others.map((f) => (
                      <button key={f.id} type="button" onClick={() => pick(f)} className="chip min-h-10 justify-start px-3.5 text-left text-[0.8125rem]">{f.q}</button>
                    ))}
                    <button type="button" onClick={() => void shop(m.asked)} className="link justify-self-start text-sm">None of these: show me products</button>
                  </div>
                )}
              </div>
            );
          if (m.kind === "answer")
            return (
              <div key={m.id} className="grid gap-3">
                <Bubble>
                  <span className="block text-xs font-bold text-ink-soft">{m.faq.q}</span>
                  <span className="mt-1 block">{m.faq.a}</span>
                </Bubble>
                {m.faq.products && <ProductRow slugs={m.faq.products} />}
                {m.faq.links && (
                  <ul className="flex flex-wrap gap-x-4 gap-y-1">
                    {m.faq.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={onDone} className="link inline-flex items-center gap-1 text-sm">{l.label} <ArrowIcon width={14} height={14} /></Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          if (m.kind === "shop")
            return (
              <div key={m.id} className="grid gap-3">
                <Bubble>{m.text}</Bubble>
                {m.slugs.length > 0 && <ProductRow slugs={m.slugs} />}
                {m.concern && (
                  <Link href={`/skin-concerns?concern=${encodeURIComponent(m.concern)}`} onClick={onDone} className="link inline-flex items-center gap-1 justify-self-start text-sm">See the full routine for this <ArrowIcon width={14} height={14} /></Link>
                )}
                {m.related.length > 0 && (
                  <div className="grid gap-2">
                    <p className="text-xs font-bold text-ink-soft">Related questions</p>
                    {m.related.map((f) => (
                      <button key={f.id} type="button" onClick={() => pick(f)} className="chip min-h-10 justify-start px-3.5 text-left text-[0.8125rem]">{f.q}</button>
                    ))}
                  </div>
                )}
                <a href={wa(`Hi Nita Glow, ${m.asked}`)} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5 justify-self-start text-sm">
                  <WhatsAppIcon width={16} height={16} /> Ask our team on WhatsApp
                </a>
              </div>
            );
          return (
            <div key={m.id} className="grid gap-3">
              <Bubble>{m.text}</Bubble>
              {m.slugs && m.slugs.length > 0 && <ProductRow slugs={m.slugs} />}
              <p className="text-[0.6875rem] text-muted">AI answer. Check product cautions, and ask a doctor about any skin condition.</p>
            </div>
          );
        })}
        {busy && <Bubble><span className="inline-flex gap-1" aria-label="Nita is looking"><Dot /><Dot d="150ms" /><Dot d="300ms" /></span></Bubble>}
        <div ref={end} />
      </div>

      <form onSubmit={onSubmit} className="sticky bottom-0 -mx-5 -mb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] grid gap-2 bg-porcelain px-5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-3 shadow-[0_-1rem_1rem_-0.5rem_var(--color-porcelain),0_2rem_0_0_var(--color-porcelain)]">
        {suggestions.length > 0 && (
          <div className="grid gap-1.5" role="listbox" aria-label="Did you mean">
            <p className="text-xs font-bold text-ink-soft">Did you mean</p>
            {suggestions.map((s) => (
              <button key={s.faq.id} type="button" role="option" aria-selected={false} onClick={() => pick(s.faq)} className="flex min-h-10 items-center justify-between gap-3 rounded-[0.875rem] border border-ink/10 bg-paper px-3.5 py-2 text-left text-[0.8125rem] active:bg-[#f3ebdd] [@media(hover:hover)]:hover:border-ink/25">
                {s.faq.q}
                <ArrowIcon width={14} height={14} className="shrink-0 text-ink-soft" />
              </button>
            ))}
          </div>
        )}
        <label htmlFor="nita-q" className="sr-only">Ask Nita about a product, ingredient, your skin or your order</label>
        <div className="flex gap-2">
          <input id="nita-q" value={q} onChange={(e) => setQ(e.target.value)} enterKeyHint="send" autoComplete="off" placeholder="e.g. can I use retinol with vitamin C?" className="field min-w-0 flex-1" maxLength={300} />
          <button type="submit" disabled={!q.trim() || busy} className="btn btn-primary shrink-0 px-5 disabled:opacity-40">Ask</button>
        </div>
        <p className="text-[0.6875rem] leading-snug text-ink-soft">Nita is a shopping guide, not a medical service. For a skin condition, pregnancy or a reaction, speak to a doctor.</p>
      </form>
    </div>
  );
}

function Bubble({ children }: { children: React.ReactNode }) {
  return <p className="max-w-[92%] rounded-[1.25rem_1.25rem_1.25rem_0.375rem] bg-[var(--surface,#f6eee2)] px-4 py-3 text-[0.9375rem] leading-relaxed text-ink">{children}</p>;
}

function Dot({ d = "0ms" }: { d?: string }) {
  return <span className="size-1.5 animate-bounce rounded-full bg-ink-soft motion-reduce:animate-none" style={{ animationDelay: d }} />;
}

/** Up to three products with price and a one-tap Add to bag. */
function ProductRow({ slugs }: { slugs: string[] }) {
  const { add, items } = useCart();
  const list = slugs.flatMap((s) => {
    const p = getLiteProduct(s);
    return p && p.inStock ? [p] : [];
  });
  return (
    <ul className="grid gap-2">
      {list.map((p) => {
        const inBag = items.some((i) => i.slug === p.slug);
        return (
          <li key={p.slug} className="flex items-center gap-3 rounded-tile border border-ink/10 bg-paper p-2.5">
            <Link href={`/product/${p.slug}`} className="relative size-14 shrink-0 overflow-hidden rounded-[0.875rem] bg-white">
              <Image src={assetsOf(p.slug).cutout} alt="" fill sizes="56px" className="object-contain object-bottom p-0.5" />
            </Link>
            <span className="min-w-0 flex-1">
              <Link href={`/product/${p.slug}`} className="block text-sm font-bold leading-snug [@media(hover:hover)]:hover:underline">{shortName(p.name)}</Link>
              <span className="block text-xs text-ink-soft">
                {money(p.price)}
                {avoidInPregnancy(p.slug) && " · not for pregnancy"}
              </span>
            </span>
            <button
              type="button"
              onClick={() => {
                add(p.slug, 1, { quiet: true });
                showToast(`${shortName(p.name)} added to your bag`);
              }}
              aria-label={`Add ${shortName(p.name)} to bag`}
              className={`btn min-h-10 shrink-0 px-3 text-xs ${inBag ? "btn-secondary" : "btn-primary"}`}
            >
              {inBag ? <CheckIcon width={14} height={14} /> : <BagIcon width={14} height={14} />}
              {inBag ? "In bag" : "Add"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
