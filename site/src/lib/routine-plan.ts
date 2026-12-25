/*
  "How to use these together": turns whatever is in the cart into a morning
  and evening order, using where each product appears in the Vivanté regimes
  (src/data/regimes.ts). Adds plain-language notes for combinations that need
  care. Client-safe.
*/
import { REGIMES, type Step } from "@/data/regimes";
import { getLiteProduct } from "@/lib/catalog-lite";

type Usage = { am: number[]; pm: number[]; weekly: boolean };

const USAGE: Record<string, Usage> = {};
const usageOf = (slug: string) => (USAGE[slug] ??= { am: [], pm: [], weekly: false });

for (const r of REGIMES) {
  const mark = (steps: Step[], when: "am" | "pm") =>
    steps.forEach((s, i) => {
      for (const slug of [s.product, ...(s.alternatives ?? [])]) if (slug) usageOf(slug)[when].push(i / Math.max(steps.length - 1, 1));
    });
  mark(r.morning, "am");
  for (const b of r.evening) {
    if (b.kind === "cycle") b.nights.forEach((n) => mark(n.steps, "pm"));
    else mark(b.steps, "pm");
  }
  if (r.intensive?.product) usageOf(r.intensive.product).weekly = true;
}


/** Fallback position (0 = first, 1 = last) from the product name. */
function guessPosition(name: string): number {
  const n = name.toLowerCase();
  if (n.includes("cleanse")) return 0;
  if (n.includes("serum")) return 0.35;
  if (n.includes("eye")) return 0.6;
  if (n.includes("spf")) return 1;
  return 0.8;
}

const RETINOID = /vitamin-a|transform-anti-ageing-eye|radiance-illuminating-night/;
const ACID = /intensive-resurfacing|purify-regulating|purify-refining/;
const isSpf = (slug: string) => slug.startsWith("tinted-spf");

export type RoutinePlan = {
  morning: string[];
  evening: string[];
  /** Extra active serums: Vivanté serums are never layered, so these alternate. */
  alternate: string[];
  weekly: string[];
  supplements: string[];
  notes: { text: string; href?: string; cta?: string }[];
};

/** Active serums (and their gel-cream versions): one per application. */
const isActive = (slug: string) => slug.startsWith("precision-");
const isVitA = (slug: string) => slug.startsWith("precision-vitamin-a");
const isVitC = (slug: string) => slug.startsWith("precision-vitamin-c");

export function planRoutine(slugs: string[]): RoutinePlan {
  const morning: [string, number][] = [];
  const evening: [string, number][] = [];
  const alternate: string[] = [];
  const weekly: string[] = [];
  const supplements: string[] = [];
  const actives: string[] = [];

  for (const slug of slugs) {
    const p = getLiteProduct(slug);
    if (!p) continue;
    if (p.range === "supplements") {
      supplements.push(slug);
      continue;
    }
    const u = USAGE[slug];
    if (u?.weekly && !u.am.length && !u.pm.length) {
      weekly.push(slug);
      continue;
    }
    if (isActive(slug)) {
      actives.push(slug);
      continue;
    }
    if (isSpf(slug)) {
      morning.push([slug, 2]);
      continue;
    }
    const pos = guessPosition(p.name);
    // Night-only products: retinoids, and anything the regimes only use at night
    const nightOnly = RETINOID.test(slug) || (u && u.pm.length > 0 && u.am.length === 0);
    if (!nightOnly) morning.push([slug, pos]);
    evening.push([slug, pos]);
  }

  // One active per application, following the label directions:
  // vitamin A only at night, vitamin C by day, the rest fill free slots.
  let am: string | null = null;
  let pm: string | null = null;
  const ordered = [...actives].sort((x, y) => Number(isVitA(y)) - Number(isVitA(x)) || Number(isVitC(y)) - Number(isVitC(x)));
  for (const slug of ordered) {
    if (isVitA(slug)) {
      if (!pm) pm = slug;
      else alternate.push(slug);
    } else if (!am) am = slug;
    else if (!pm) pm = slug;
    else alternate.push(slug);
  }
  if (am) morning.push([am, 0.3]);
  if (pm) evening.push([pm, 0.3]);

  const sorted = (xs: [string, number][]) => xs.sort((a, b) => a[1] - b[1]).map(([s]) => s);

  const notes: RoutinePlan["notes"] = [];
  const hasRetinoid = slugs.some((s) => RETINOID.test(s));
  const hasAcid = slugs.some((s) => ACID.test(s));
  const hasSpf = slugs.some(isSpf);
  if (actives.length > 0) {
    notes.push({ text: "Use one Vivanté serum at a time, never layered. Wait 10 minutes before your moisturiser, and 10 more before SPF." });
  }
  if (alternate.length > 0) {
    notes.push({ text: "You have more serums than routine slots: alternate them day by day." });
  }
  if (slugs.filter(isVitA).length > 1) {
    notes.push({ text: "Start vitamin A at 3%, every third evening. Move to 5% only after finishing a bottle of 3%." });
  }
  if (hasRetinoid && slugs.includes("intensive-resurfacing-lotion")) {
    notes.push({ text: "Use the Intensive Resurfacing Lotion on a night when you skip vitamin A, not on the same night." });
  }
  if ((hasRetinoid || hasAcid) && !hasSpf) {
    notes.push({
      text: "Vitamin A and exfoliating acids make skin more sensitive to the sun. Wear SPF every morning.",
      href: "/vivante-tinted-spf",
      cta: "Choose your SPF shade",
    });
  }
  if (hasRetinoid || slugs.some((s) => s.startsWith("purify-"))) {
    notes.push({ text: "Vitamin A and salicylic acid aren't recommended during pregnancy or breastfeeding. Ask us if you're unsure." });
  }

  return { morning: sorted(morning), evening: sorted(evening), alternate, weekly, supplements, notes };
}
