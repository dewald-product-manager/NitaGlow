import { ACTIVES } from "@/data/actives";
import { CONCERNS } from "@/data/regimes";
import { FAQS, type Faq } from "@/data/faq";
import { LITE_PRODUCTS } from "@/lib/catalog-lite";
import { matchFaqs, tokens } from "@/lib/nita-match";
import { learnedSuggestionScores } from "@/lib/nita-learning";
import { learnedLibrary, popularBoost } from "@/lib/nita-shared";
import type { MatrixAction } from "@/lib/nita-suggest-types";
export type { MatrixAction } from "@/lib/nita-suggest-types";

export type NitaSuggestion = { id: string; label: string; query: string; faq?: Faq; kind: "answer" | "question" | "product" };

const skinTypes = ["oily", "dry", "very dry", "combination", "normal", "sensitive"];
const categories = ["cleanser", "serum", "moisturiser", "SPF", "eye cream", "starter set"];
export const MATRIX_SKIN_TYPES = ["Any skin type", ...skinTypes];
export const MATRIX_CONCERNS = [{ id: "any", label: "Any main concern" }, ...CONCERNS.map(({ id }) => ({ id, label: id }))];
export type MatrixFocus = { id: string; label: string; kind: "any" | "category" | "ingredient" | "product"; slug?: string };
export const MATRIX_FOCI: MatrixFocus[] = [
  { id: "any", label: "General guidance", kind: "any" },
  ...categories.map((label) => ({ id: `category-${label}`, label, kind: "category" as const })),
  ...ACTIVES.map((active) => ({ id: `ingredient-${active.slug}`, label: active.name, kind: "ingredient" as const })),
  ...LITE_PRODUCTS.filter((product) => product.inStock).map((product) => ({ id: `product-${product.slug}`, label: product.name, kind: "product" as const, slug: product.slug })),
];
export const MATRIX_ACTIONS: { id: MatrixAction; label: string }[] = [
  { id: "overview", label: "Learn about it" },
  { id: "routine", label: "Build a routine" },
  { id: "howto", label: "How to use it" },
  { id: "cycle", label: "Frequency and cycles" },
  { id: "pair", label: "Ingredient combinations" },
  { id: "compare", label: "Compare options" },
  { id: "value", label: "Find the best value" },
  { id: "find", label: "Find products" },
  { id: "add", label: "Add an item" },
  { id: "open", label: "Open a product" },
  { id: "checkout", label: "Go to checkout" },
];
export const MATRIX_STYLES = [
  { id: "balanced", label: "Balanced", instruction: "Give a clear, practical answer." },
  { id: "quick", label: "Quick answer", instruction: "Keep the answer brief and lead with the key point." },
  { id: "steps", label: "Step by step", instruction: "Use short numbered steps where useful." },
  { id: "minimal", label: "Simple routine", instruction: "Prefer the smallest practical routine and explain what can wait." },
  { id: "budget", label: "Budget aware", instruction: "Prioritise value and show comparable unit prices when available." },
  { id: "gentle", label: "Gentle and cautious", instruction: "Prioritise gradual introduction, comfort and relevant cautions." },
] as const;
export type MatrixStyle = (typeof MATRIX_STYLES)[number]["id"];
// For pairing, each focus can pair with another focus (or the general "other product" option).
const productFocusCount = MATRIX_FOCI.filter((focus) => focus.kind === "product").length;
const otherFocusCount = MATRIX_FOCI.length - productFocusCount;
export const MATRIX_PATH_COUNT = MATRIX_SKIN_TYPES.length * MATRIX_CONCERNS.length * (
  MATRIX_STYLES.length * (MATRIX_FOCI.length * (MATRIX_ACTIONS.length - 4 + MATRIX_FOCI.length) + otherFocusCount * 2)
  + MATRIX_FOCI.length + productFocusCount * 2
);

export function matrixQuestion(skin: string, concern: string, focus: MatrixFocus, action: MatrixAction, pairFocus?: MatrixFocus, style: MatrixStyle = "balanced") {
  const skinText = skin === "Any skin type" ? "my skin" : `${skin} skin`;
  const concernText = concern === "Any main concern" ? "my main concern" : concern.toLowerCase();
  const subject = focus.kind === "any" ? "products and ingredients" : focus.label;
  const context = `for ${skinText} and ${concernText}`;
  const preference = MATRIX_STYLES.find((option) => option.id === style)?.instruction;
  const withPreference = (prompt: string) => preference ? `${prompt} ${preference}` : prompt;
  const prompts: Record<Exclude<MatrixAction, "add" | "open" | "checkout">, string> = {
    overview: `Explain ${subject} and whether it may suit ${skinText} with ${concernText}.`,
    routine: `Build a practical morning and evening routine ${context}, including ${subject}.`,
    howto: `How should I use ${subject} ${context}? Include the order and any cautions.`,
    cycle: `How often should I use ${subject} ${context}, and what should I alternate it with?`,
    pair: pairFocus && pairFocus.kind !== "any"
      ? `Can I use ${subject} with ${pairFocus.label} ${context}? If not together, how should I alternate them?`
      : `Can I combine ${subject} with other ingredients or products ${context}?`,
    compare: `Compare suitable ${subject} options ${context}, including the differences that matter.`,
    value: `What is the best value ${subject} ${context}? Compare price and size where possible.`,
    find: `Find in-stock ${subject} options ${context} and explain which one you would start with.`,
  };
  if (action === "add") return focus.kind === "product"
    ? `Add ${focus.label} to my bag.`
    : withPreference(`Find a suitable ${subject} ${context}, then help me add the right product to my bag.`);
  if (action === "open") return focus.kind === "product"
    ? `Open the product page for ${focus.label}.`
    : withPreference(`Find a product page for ${subject} ${context}.`);
  if (action === "checkout") return "Take me to checkout.";
  const prompt = prompts[action];
  return withPreference(prompt);
}
const intents = [
  (skin: string, concern: string) => `What routine suits ${skin} skin with ${concern}?`,
  (skin: string, concern: string) => `Which products help ${skin} skin look better when it is ${concern}?`,
  (skin: string, concern: string) => `How should I build a morning and evening routine for ${skin} skin and ${concern}?`,
  (skin: string, concern: string) => `What should I avoid combining for ${skin} skin with ${concern}?`,
];
const questionBank: NitaSuggestion[] = [
  ...FAQS.map((faq) => ({ id: `faq-${faq.id}`, label: faq.q, query: faq.q, faq, kind: "answer" as const })),
  ...ACTIVES.flatMap((active) => [
    { id: `active-${active.slug}`, label: `How do I use ${active.name}?`, query: `How do I use ${active.name}?`, kind: "question" as const },
    { id: `pair-${active.slug}`, label: `What can I use with ${active.name}?`, query: `What can I use with ${active.name}, and what should I alternate?`, kind: "question" as const },
    { id: `cycle-${active.slug}`, label: `How often should I use ${active.name}?`, query: `How often should I use ${active.name}, and how can I build up gradually?`, kind: "question" as const },
  ]),
  ...ACTIVES.flatMap((active, index) => ACTIVES.slice(index + 1).flatMap((other) => [
    `Can I use ${active.name} with ${other.name}?`,
    `How should I combine or alternate ${active.name} and ${other.name}?`,
  ].map((query, i) => ({ id: `pair-${active.slug}-${other.slug}-${i}`, label: query, query, kind: "question" as const })))),
  ...["eczema", "rosacea", "psoriasis", "dermatitis", "a sudden rash", "an allergic reaction"].map((condition) => {
    const query = `I have ${condition}; can you recommend skincare?`;
    return { id: `condition-${condition}`, label: query, query, kind: "question" as const };
  }),
  ...CONCERNS.flatMap(({ id, summary }) => skinTypes.flatMap((skin) => intents.map((make, i) => {
    const query = make(skin, summary.toLowerCase());
    return { id: `combo-${id}-${skin}-${i}`, label: query, query, kind: "question" as const };
  }))),
  ...CONCERNS.flatMap(({ id, summary }) => skinTypes.flatMap((skin) => categories.flatMap((category) => [
    `Which ${category} suits ${skin} skin with ${summary.toLowerCase()}?`,
    `Can you recommend a ${category} for ${skin} skin with ${summary.toLowerCase()}?`,
    `What is the best value ${category} for ${skin} skin with ${summary.toLowerCase()}?`,
    `How do I use a ${category} in a routine for ${skin} skin and ${summary.toLowerCase()}?`,
    `Should I choose a ${category} for ${skin} skin with ${summary.toLowerCase()}?`,
    `What should I look for in a ${category} for ${skin} skin with ${summary.toLowerCase()}?`,
  ].map((query, i) => ({ id: `category-${id}-${skin}-${category}-${i}`, label: query, query, kind: "question" as const }))))),
  ...LITE_PRODUCTS.filter((p) => p.inStock).map((p) => ({ id: `product-${p.slug}`, label: `Tell me about ${p.name}`, query: `Tell me about ${p.name}`, kind: "product" as const })),
];

const overlap = (q: Set<string>, c: Set<string>) => {
  let shared = 0;
  for (const token of q) if (c.has(token)) shared++;
  return shared / Math.max(1, q.size) * 0.72 + shared / Math.max(1, c.size) * 0.28;
};
const indexedBank = questionBank.map((item) => {
  const haystack = `${item.label} ${item.query}`.toLowerCase();
  return { item, haystack, concepts: tokens(haystack), words: haystack.split(/\s+/) };
});

// Questions learned from shoppers (server library), indexed once per update.
let learnedIndex: { source: string[]; items: typeof indexedBank } = { source: [], items: [] };
function learnedBank() {
  const source = learnedLibrary();
  if (source !== learnedIndex.source) {
    learnedIndex = {
      source,
      items: source.map((query) => {
        const item: NitaSuggestion = { id: `learned-${query.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 80)}`, label: query, query, kind: "question" };
        const haystack = query.toLowerCase();
        return { item, haystack, concepts: tokens(haystack), words: haystack.split(/\s+/) };
      }),
    };
  }
  return learnedIndex.items;
}

/** Ranked predictive questions from approved FAQ, active and catalogue data plus compositional routine/value questions. */
export function suggestNita(query: string, limit = 6): NitaSuggestion[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const queryConcepts = tokens(q);
  const learnedScores = learnedSuggestionScores(q);
  const parts = q.split(/\s+/).filter((part) => part.length > 1);
  const faqMatches = matchFaqs(q, 4).filter((m) => m.score >= 0.3).map(({ faq, score }) => ({
    id: `faq-${faq.id}`, label: faq.q, query: faq.q, faq, kind: "answer" as const, score: score + (faq.q.toLowerCase().startsWith(q) ? 0.2 : 0) + (learnedScores.get(`faq-${faq.id}`) ?? 0),
  }));
  const ranked = [...indexedBank, ...learnedBank()].map(({ item, haystack, concepts, words }) => {
    const prefix = haystack.startsWith(q) || parts.some((part) => words.some((word) => word.startsWith(part)));
    return { ...item, score: overlap(queryConcepts, concepts) + (prefix ? 0.52 : 0) + (learnedScores.get(item.id) ?? 0) };
  }).filter((item) => item.score >= 0.34);
  return [...faqMatches, ...ranked].map((item) => ({ ...item, score: item.score + popularBoost(item.id) })).sort((a, b) => b.score - a.score).filter((item, index, all) => all.findIndex((x) => x.id === item.id) === index).slice(0, limit)
    .map(({ score: _score, ...item }) => item);
}
