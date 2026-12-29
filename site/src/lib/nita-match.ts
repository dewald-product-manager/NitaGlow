/*
  Matches free-text questions to Nita's answer bank (src/data/faq.ts) and to
  products, without an AI model. It understands skincare synonyms ("retinol"
  = vitamin A, "pimples" = breakouts), ignores filler words, and forgives
  small typos ("retinal", "vitamn"). Client-safe and fast: ~40 FAQs, ~40 products.
*/
import { FAQS, type Faq } from "@/data/faq";

const STOP = new Set(
  "a an and are am be can could do does for from get got have how i i'm im in is it its me my of on or should so that the them there this to use using what when where which who why will with would you your about any after before but by if into just much need really want".split(" "),
);

/** Word → concept, so different phrasings meet on the same token. */
const CONCEPTS: [string, string[]][] = [
  ["vitamina", ["retinol", "retinoid", "retinoids", "retinal", "retinoate", "tretinoin", "vitamin a", "vit a"]],
  ["vitaminc", ["vitamin c", "vit c", "ascorbic", "vitc"]],
  ["hyaluronic", ["hyaluronic", "ha", "hyaluronic acid"]],
  ["spf", ["spf", "sunscreen", "sunblock", "sun", "uv", "suncream"]],
  ["breakout", ["acne", "pimple", "pimples", "breakout", "breakouts", "blemish", "blemishes", "spots", "zits"]],
  ["oily", ["oily", "oil", "greasy", "shiny", "pores"]],
  ["pigment", ["pigmentation", "pigment", "dark spots", "dark marks", "melasma", "uneven", "hyperpigmentation", "sunspots", "sun spots"]],
  ["lines", ["wrinkles", "wrinkle", "lines", "ageing", "aging", "anti ageing", "anti aging", "mature", "firming", "crows feet"]],
  ["dry", ["dry", "dehydrated", "tight", "flaky", "moisture"]],
  ["sensitive", ["sensitive", "redness", "reactive", "rosacea", "irritated", "barrier"]],
  ["pregnant", ["pregnant", "pregnancy", "breastfeeding", "nursing", "expecting"]],
  ["reaction", ["reaction", "rash", "burning", "burn", "stinging", "allergic", "allergy", "itchy", "swelling"]],
  ["purge", ["purge", "purging", "peeling", "flaking"]],
  ["exfoliant", ["aha", "bha", "glycolic", "salicylic", "lactic", "exfoliant", "exfoliate", "exfoliating", "acid", "acids", "peel", "resurfacing"]],
  ["cleanser", ["cleanser", "cleanse", "face wash", "facewash", "wash"]],
  ["moisturiser", ["moisturiser", "moisturizer", "cream", "lotion"]],
  ["eye", ["eye", "eyes", "under eye", "dark circles", "puffy"]],
  ["order", ["order", "parcel", "package"]],
  ["delivery", ["delivery", "deliver", "shipping", "ship", "courier", "arrive", "postage"]],
  ["track", ["track", "tracking", "where is"]],
  ["collect", ["pudo", "pargo", "locker", "collect", "pickup", "pick up"]],
  ["instalment", ["payjustnow", "payflex", "instalments", "installments", "instalment", "installment", "pay later", "split", "monthly", "bnpl"]],
  ["pay", ["pay", "payment", "card", "eft", "snapscan", "zapper", "apple pay", "capitec"]],
  ["return", ["return", "returns", "refund", "exchange", "damaged", "wrong item"]],
  ["supplement", ["supplement", "supplements", "capsules", "vitality", "pills"]],
  ["together", ["together", "mix", "combine", "layer", "with", "same time", "alongside"]],
  ["order-steps", ["order of", "first", "layering", "steps", "apply", "put", "put on"]],
  ["results", ["results", "work", "weeks", "long until", "difference"]],
  ["strength", ["strength", "stronger", "percent", "%", "3%", "5%", "20%", "30%", "upgrade"]],
];

const PHRASES = CONCEPTS.flatMap(([c, ws]) => ws.filter((w) => w.includes(" ")).map((w) => [w, c] as const)).sort((a, b) => b[0].length - a[0].length);
const WORDS = new Map(CONCEPTS.flatMap(([c, ws]) => ws.filter((w) => !w.includes(" ")).map((w) => [w, c] as const)));
const isConcept = (t: string) => CONCEPTS.some(([c]) => c === t);

const norm = (s: string) =>
  ` ${s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9% ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

/** Very light stemming: "breakouts" → "breakout", "serums" → "serum". */
const stem = (w: string) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);

/** One edit apart (for typos in longer words). */
function near(a: string, b: string) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

/** Text → set of tokens: concepts first (phrases, then words, typo-tolerant), then remaining content words. */
export function tokens(text: string): Set<string> {
  let s = norm(text);
  const out = new Set<string>();
  for (const [p, c] of PHRASES) {
    if (s.includes(` ${p} `)) {
      out.add(c);
      s = s.replaceAll(` ${p} `, " ");
    }
  }
  for (const raw of s.split(" ")) {
    if (!raw || STOP.has(raw)) continue;
    const w = stem(raw);
    const c = WORDS.get(raw) ?? WORDS.get(w) ?? [...WORDS.entries()].find(([k]) => near(k, w))?.[1];
    if (c) out.add(c);
    else if (w.length > 2) out.add(w);
  }
  return out;
}

/** Concepts weigh double: "retinol pregnancy" should beat a question that merely shares "skin". */
const weight = (t: string) => (isConcept(t) ? 2 : 1);

function similarity(q: Set<string>, f: Set<string>) {
  if (!q.size || !f.size) return 0;
  let shared = 0;
  for (const t of q) if (f.has(t) || [...f].some((x) => !isConcept(x) && !isConcept(t) && near(x, t))) shared += weight(t);
  const wq = [...q].reduce((n, t) => n + weight(t), 0);
  const wf = [...f].reduce((n, t) => n + weight(t), 0);
  // Mostly "how much of the question did this cover", a little "how specific is the FAQ".
  return 0.75 * (shared / wq) + 0.25 * (shared / wf);
}

// Pre-tokenise the bank once.
const BANK = FAQS.map((f) => ({ f, forms: [f.q, ...f.also].map(tokens) }));

export type FaqMatch = { faq: Faq; score: number };

/** Best-first FAQ matches. score: 0–1. */
export function matchFaqs(text: string, limit = 3): FaqMatch[] {
  const q = tokens(text);
  if (!q.size) return [];
  return BANK.map(({ f, forms }) => ({ faq: f, score: Math.max(...forms.map((t) => similarity(q, t))) }))
    .filter((m) => m.score > 0.2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** Above this, Nita asks "Did you mean…?" for the top match. */
export const CONFIDENT = 0.5;

/**
 * Loose product match for shopping questions: unlike the search box (every
 * word must match), a sentence like "something for dry skin under my eyes"
 * still finds eye creams for dryness. searchText comes from /api/search-index.
 */
export function productScore(searchText: string, text: string): number {
  const q = tokens(text);
  const [primary, secondary = ""] = searchText.split(" | ");
  const p = ` ${primary} `;
  const s2 = ` ${secondary} `;
  const terms = (t: string) => (isConcept(t) ? CONCEPTS.find(([c]) => c === t)![1].map(norm).map((x) => x.trim()) : [t]);
  let score = 0;
  for (const t of q) {
    const alts = terms(t);
    if (alts.some((a) => p.includes(a))) score += 2 * weight(t);
    else if (alts.some((a) => s2.includes(a))) score += weight(t);
  }
  return score;
}
