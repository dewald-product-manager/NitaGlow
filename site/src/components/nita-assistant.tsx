"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { SITE } from "@/data/site";
import { FAQS, type Faq } from "@/data/faq";
import { avoidInPregnancy } from "@/data/safety";
import { LITE_PRODUCTS, getLiteProduct, shortName } from "@/lib/catalog-lite";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { CONFIDENT, matchFaqs, productScore } from "@/lib/nita-match";
import { concernFor } from "@/lib/search";
import { planRoutine } from "@/lib/routine-plan";
import { assetsOf } from "@/lib/studio";
import { showToast } from "@/lib/ui-store";
import { ArrowIcon, BagIcon, CheckIcon, DropIcon, WhatsAppIcon } from "./icons";
import { Sheet } from "./sheet";
import { GLINT_PATH, N_PATH, PEACH } from "./logo";

const SEEN = "nita-intro";

/**
 * The Nita Glow monogram, reversed for the plum button: ivory n, peach glint.
 * The n and the glint are separate layers so the intro can write the n and
 * then let the glint land on its shoulder.
 */
function NitaMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`nita-mark relative block aspect-[106/88] ${className}`}>
      <svg viewBox="-3 -3 106 88" className="nita-n absolute inset-0 size-full" focusable="false">
        <path fill="#FBF8F2" d={N_PATH} />
      </svg>
      <svg viewBox="4 34 10 19" className="nita-dot absolute left-[76.7%] top-[3.4%] w-[11.3%]" focusable="false">
        <path fill={PEACH} d={GLINT_PATH} />
      </svg>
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
        <span className="nita-orb grid size-14 place-items-center rounded-full bg-[radial-gradient(at_32%_24%,#5a1438,#39041f_70%)] shadow-[0_0.875rem_1.75rem_-0.75rem_rgb(57_4_31/0.6),0_0_0_1px_rgb(251_248_242/0.5),inset_0_1px_0_rgb(255_255_255/0.12)] transition-transform duration-200 active:scale-[0.94] lg:size-[3.75rem] [@media(hover:hover)]:group-hover:scale-105">
          <NitaMark className="w-[1.9rem] translate-x-[0.06rem] lg:w-[2.05rem]" />
        </span>
      </button>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        label="Nita, your skincare guide"
        title={
          <span className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-full bg-[radial-gradient(at_32%_24%,#5a1438,#39041f_70%)]">
              <NitaMark className="w-[1.4rem]" />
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
const normalActionText = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9% ]+/g, " ").replace(/\s+/g, " ").trim();
function namedProducts(text: string) {
  const q = normalActionText(text);
  return LITE_PRODUCTS.filter((p) => p.inStock).filter((p) => [p.name, p.name.replace(/^Vivant[eé]\s+/i, ""), p.name.replace(/^Precision\s+/i, "")]
    .some((name) => { const normalized = normalActionText(name); return normalized.length >= 9 && q.includes(normalized); })).map((p) => p.slug);
}
function directBagRequest(text: string) {
  const q = text.trim();
  if (/\b(?:add|put|place|include)\b.{0,90}\b(?:to|in)\s+(?:my\s+)?(?:bag|cart)\b/i.test(q)) return true;
  if (/^(?:what|which|should|do|does|is|are|how)\b/i.test(q)) return false;
  return /^(?:(?:please\s+)?(?:buy|purchase)|(?:i want to|i'd like to|can you|could you|please)\s+(?:buy|purchase|add|put|place|include))\b/i.test(q);
}

type Msg =
  | { id: number; from: "you"; text: string }
  | { id: number; from: "nita"; kind: "confirm"; faq: Faq; others: Faq[]; asked: string; settled?: "yes" | "no" }
  | { id: number; from: "nita"; kind: "answer"; faq: Faq }
  | { id: number; from: "nita"; kind: "shop"; text: string; slugs: string[]; related: Faq[]; concern?: string; asked: string }
  | { id: number; from: "nita"; kind: "text"; text: string; slugs?: string[]; bundle?: string[] };

type NewMsg = Msg extends infer M ? (M extends Msg ? Omit<M, "id"> : never) : never;

let indexPromise: Promise<Record<string, string>> | null = null;
const loadIndex = (): Promise<Record<string, string>> => (indexPromise ??= fetch("/api/search-index").then((r) => (r.ok ? r.json() : {}), () => ({})));

function NitaPanel({ pathname, onDone }: { pathname: string; onDone: () => void }) {
  const router = useRouter();
  const cart = useCart();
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
        const context = thread.flatMap<{ role: "user" | "assistant"; content: string }>((m) => {
          if (m.from === "you") return [{ role: "user" as const, content: m.text }];
          if (m.kind === "answer") return [{ role: "assistant" as const, content: m.faq.a }];
          if (m.kind === "text") return [{ role: "assistant" as const, content: `${m.text}${m.slugs?.length ? ` Products: ${m.slugs.join(", ")}.` : ""}${m.bundle?.length ? ` Suggested set: ${m.bundle.join(", ")}.` : ""}` }];
          if (m.kind === "shop") return [{ role: "assistant" as const, content: `${m.text}${m.slugs.length ? ` Products: ${m.slugs.join(", ")}.` : ""}` }];
          return [];
        }).slice(-6);
        const bag = cart.items.map((item) => ({ slug: item.slug, qty: item.qty }));
        const res = await fetch("/api/nita", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: text, page: pathname, context, bag }) });
        if (res.ok) {
          const data = (await res.json()) as { text: string; products: string[]; bundle?: string[]; action?: "add_bundle" | null };
          if (data.text) {
            const bundle = Array.isArray(data.bundle) ? data.bundle : [];
            if (data.action === "add_bundle" && bundle.length) {
              const already = new Set(cart.items.map((item) => item.slug));
              const toAdd = bundle.filter((slug) => !already.has(slug));
              push({ from: "nita", kind: "text", text: toAdd.length ? `${data.text} Added ${toAdd.length === 1 ? "the item" : `${toAdd.length} items`} to your bag.` : `${data.text} Those items are already in your bag.`, slugs: data.products, bundle });
              if (toAdd.length) {
                onDone();
                cart.addMany(toAdd);
              }
            } else {
              push({ from: "nita", kind: "text", text: data.text, slugs: data.products, bundle });
            }
            setBusy(false);
            return;
          }
        }
      } catch {
        /* fall back to the catalogue below */
      }
    }
    const exactRequestedProducts = namedProducts(text);
    const safetyContext = [text, ...thread.slice(-4).flatMap((m) => m.from === "you" ? [m.text] : [])].join(" ");
    const safetyRelated = /\b(?:pregnan|breastfeed|trying to conceiv|medication|prescription|rash|swelling|burning|allerg|eczema|rosacea|reaction|cure|treat my)\b/i.test(safetyContext);
    if (exactRequestedProducts.length && !safetyRelated && directBagRequest(text)) {
      const already = new Set(cart.items.map((item) => item.slug));
      const toAdd = exactRequestedProducts.filter((slug) => !already.has(slug));
      push({ from: "nita", kind: "text", text: toAdd.length ? `Added ${toAdd.length === 1 ? "the product" : `${toAdd.length} products`} you named to your bag. You can review the items or go to checkout.` : "The product you named is already in your bag. You can review it or go to checkout.", slugs: exactRequestedProducts, bundle: exactRequestedProducts });
      if (toAdd.length) {
        onDone();
        cart.addMany(toAdd);
      }
      setBusy(false);
      return;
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
    if (/\b(?:take me to|go to|open|show me|send me to)\s+(?:the\s+)?checkout\b|\bcheckout\s+now\b/i.test(t)) {
      if (cart.count > 0) {
        onDone();
        router.push("/checkout");
      } else {
        push({ from: "nita", kind: "text", text: "Your bag is empty, so there is nothing to check out yet. Ask me to build a routine or suggest a product, and I can add a set to your bag." });
      }
      return;
    }
    if (/\b(?:open|show|view|go to)\s+(?:my\s+)?(?:bag|cart)\b/i.test(t)) {
      onDone();
      router.push("/cart");
      return;
    }
    if (directBagRequest(t)) {
      void shop(t);
      return;
    }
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

      {cart.count > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-tile border border-ink/10 bg-paper px-3.5 py-3 text-sm">
          <span className="font-semibold">Your bag · {cart.count} {cart.count === 1 ? "item" : "items"}</span>
          <span className="flex gap-3">
            <Link href="/cart" onClick={onDone} className="link">Review bag</Link>
            <Link href="/checkout" onClick={onDone} className="link font-bold">Checkout</Link>
          </span>
        </div>
      )}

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
              {m.bundle && m.bundle.length > 0 && <BundlePanel slugs={m.bundle} onDone={onDone} />}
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

function BundlePanel({ slugs, onDone }: { slugs: string[]; onDone: () => void }) {
  const { addMany, items } = useCart();
  const products = [...new Set(slugs)].flatMap((slug) => {
    const p = getLiteProduct(slug);
    return p?.inStock ? [p] : [];
  });
  if (!products.length) return null;

  const plan = planRoutine(products.map((p) => p.slug));
  const alreadyInBag = new Set(items.map((item) => item.slug));
  const toAdd = products.filter((p) => !alreadyInBag.has(p.slug));
  const total = toAdd.reduce((sum, p) => sum + p.price, 0);
  const steps = [
    { label: "Morning", slugs: plan.morning },
    { label: "Evening", slugs: plan.evening },
    { label: "Alternate", slugs: plan.alternate },
    { label: "Weekly", slugs: plan.weekly },
    { label: "Supplements", slugs: plan.supplements },
  ].filter((group) => group.slugs.length > 0);
  const name = (slug: string) => {
    const p = getLiteProduct(slug);
    return p ? shortName(p.name) : slug;
  };

  return (
    <section className="grid gap-3 rounded-tile border border-ink/10 bg-paper p-3.5" aria-label="Suggested product set">
      <div>
        <p className="text-sm font-bold">Your suggested set</p>
        <p className="mt-0.5 text-xs text-ink-soft">Review the items and routine order before adding them.</p>
      </div>
      <ul className="grid gap-1.5 text-sm">
        {products.map((p) => <li key={p.slug} className="flex justify-between gap-3"><span>{shortName(p.name)}</span><span className="shrink-0 text-ink-soft">{money(p.price)}</span></li>)}
      </ul>
      {steps.length > 0 && (
        <div className="grid gap-2 border-t border-ink/10 pt-3 sm:grid-cols-2">
          {steps.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">{group.label}</p>
              <p className="mt-1 text-xs leading-relaxed">{group.slugs.map(name).join(" → ")}</p>
            </div>
          ))}
        </div>
      )}
      {plan.notes.slice(0, 3).map((note) => <p key={note.text} className="rounded-xl bg-white/70 px-3 py-2 text-xs leading-relaxed">{note.text}</p>)}
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={!toAdd.length} onClick={() => addMany(toAdd.map((p) => p.slug))} className="btn btn-primary min-h-11 px-4 disabled:opacity-60">
          {toAdd.length ? `Add ${toAdd.length === products.length ? "set" : "remaining items"} · ${money(total)}` : "Set is in your bag"}
        </button>
        {items.length > 0 && <Link href="/checkout" onClick={onDone} className="btn btn-secondary min-h-11 px-4">Go to checkout</Link>}
      </div>
    </section>
  );
}
