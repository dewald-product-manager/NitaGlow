import type { MatrixAction } from "@/lib/nita-suggest-types";
import { ACTIVES } from "@/data/actives";
import { LITE_PRODUCTS } from "@/lib/catalog-lite";

const KEY = "nita-local-learning-v1";
type Learning = {
  version: 1;
  aliases: Record<string, { suggestionId: string; uses: number }>;
  actions: Partial<Record<MatrixAction, number>>;
};
const EMPTY: Learning = { version: 1, aliases: {}, actions: {} };
const STOP = new Set("a an and are can do for from how i in is it my of on or should the to use what when which with your".split(" "));
const SENSITIVE = /\b(?:acne|allerg|burn|dermatitis|eczema|itch|melasma|medication|pregnan|prescription|psoriasis|rash|reaction|rosacea|swell|sensitive|skin|condition|breastfeed|nurs|diagnos|treat|cure)\w*\b/i;
const VOCABULARY = new Set([
  "glow brightening brightness texture smoothness dryness dry dehydrated hydration hydrate oily oil shine pores lines wrinkles spots marks uneven tone value budget cheaper affordable price routine morning evening night cycle frequency layering combine pairing compare serum cream gel cleanser moisturiser moisturizer sunscreen sunblock spf eye supplement starter set",
  ...ACTIVES.flatMap((active) => [active.name, active.aka]),
  ...LITE_PRODUCTS.map((product) => product.name),
].join(" ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter(Boolean));

function read(): Learning {
  if (typeof window === "undefined") return EMPTY;
  try {
    const value = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as Partial<Learning> | null;
    if (value?.version !== 1 || !value.aliases || !value.actions) return EMPTY;
    return value as Learning;
  } catch {
    return EMPTY;
  }
}

function write(value: Learning) {
  if (typeof window === "undefined") return;
  try { window.localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* storage can be unavailable */ }
}

function signature(text: string) {
  if (text.length > 120 || /@|\d{7,}/.test(text) || SENSITIVE.test(text)) return "";
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z% ]/g, " ").split(/\s+/).filter((word) => word.length > 2 && !STOP.has(word) && VOCABULARY.has(word)).slice(0, 4).join(" ");
}

/** Persist a short, non-sensitive vocabulary cue and the suggestion the shopper selected. */
export function learnSuggestionSelection(typed: string, suggestionId: string) {
  const cue = signature(typed);
  if (!cue || !suggestionId) return;
  const value = read();
  const previous = value.aliases[cue];
  value.aliases[cue] = { suggestionId, uses: previous?.suggestionId === suggestionId ? previous.uses + 1 : 1 };
  const entries = Object.entries(value.aliases).sort((a, b) => b[1].uses - a[1].uses).slice(0, 80);
  value.aliases = Object.fromEntries(entries);
  write(value);
}

/** Boost a previously selected interpretation when the shopper reuses that vocabulary. */
export function learnedSuggestionScores(query: string) {
  const cue = signature(query);
  const scores = new Map<string, number>();
  if (!cue) return scores;
  const aliases = read().aliases;
  for (const [key, value] of Object.entries(aliases)) {
    if (cue === key || cue.startsWith(`${key} `)) scores.set(value.suggestionId, Math.min(0.9, 0.45 + Math.log2(value.uses + 1) * 0.12));
  }
  return scores;
}

export function rememberMatrixAction(action: MatrixAction) {
  const value = read();
  value.actions[action] = (value.actions[action] ?? 0) + 1;
  write(value);
}

const SUPPORTED: MatrixAction[] = ["routine", "howto", "cycle", "pair", "compare", "value", "find", "overview"];

/** This shopper’s most used action; with no history yet, what most shoppers use (shared), else a routine. */
export function preferredMatrixAction(shared?: Partial<Record<string, number>>): MatrixAction {
  const actions = read().actions;
  const source: Partial<Record<string, number>> = Object.values(actions).some((n) => (n ?? 0) > 0) ? actions : shared ?? {};
  return [...SUPPORTED].sort((a, b) => (source[b] ?? 0) - (source[a] ?? 0))[0] ?? "routine";
}

export function clearNitaLearning() {
  if (typeof window === "undefined") return;
  try { window.localStorage.removeItem(KEY); } catch { /* storage can be unavailable */ }
}
