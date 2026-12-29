/*
  Product search that understands how people actually describe skincare:
  "retinol" finds the vitamin A serums, "sunscreen" finds Tinted SPF,
  "pimples" finds Purify. Client-safe: the index is built on the server and
  passed in as plain strings.
*/

const strip = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^a-z0-9%]+/g, " ")
    .trim();

/** Each group: words people type → terms that appear in our product data. */
const SYNONYMS: [string[], string[]][] = [
  [["retinol", "retinoid", "retinoids", "retinal", "retin", "tretinoin", "vit a", "vita"], ["vitamin a", "retino"]],
  [["vit c", "vitc", "ascorbic", "vitamin-c"], ["vitamin c", "ascorb"]],
  [["niacinamide", "nicotinamide", "b3", "vitamin b3"], ["niacinamide", "nicotinamide"]],
  [["sunscreen", "sunblock", "sun", "spf", "uv", "sunblock"], ["spf"]],
  [["acne", "pimple", "pimples", "breakout", "breakouts", "spots", "blemish", "blemishes", "oily", "oil"], ["acne", "purify", "salicylic", "oil control"]],
  [["bha", "salicylic"], ["salicylic"]],
  [["aha", "glycolic", "lactic", "exfoliant", "exfoliate", "peel", "resurfacing"], ["glycolic", "lactic", "resurfacing"]],
  [["pigmentation", "dark spots", "dark marks", "melasma", "uneven", "hyperpigmentation", "brightening", "tone"], ["pigmentation", "vitamin c", "illuminating", "radiance"]],
  [["wrinkles", "lines", "ageing", "aging", "anti aging", "anti-aging", "firming", "mature"], ["ageing", "vitamin a", "transform", "peptide"]],
  [["dry", "dehydrated", "hydration", "hydrating", "moisture"], ["hydrat", "moisture", "dry"]],
  [["sensitive", "redness", "reactive", "rosacea", "calm", "soothing", "barrier"], ["sensitive", "sooth", "barrier", "calm", "resilience"]],
  [["hyaluronic", "ha"], ["hyalur"]],
  [["moisturiser", "moisturizer", "cream", "lotion"], ["cream", "lotion"]],
  [["cleanser", "face wash", "facewash", "wash", "cleansing"], ["cleanse"]],
  [["eye", "eyes", "dark circles", "puffy"], ["eye"]],
  [["serum", "serums"], ["serum"]],
  [["foundation", "tint", "tinted", "coverage", "base"], ["tinted"]],
  [["supplement", "supplements", "vitamins", "capsules", "pills"], ["vitality", "capsule"]],
  [["sleep", "insomnia"], ["sleep"]],
  [["stress", "anxiety"], ["calm"]],
  [["gut", "digestion", "bloating"], ["gut"]],
];

/** Primary text (name, active, range) ranks above secondary (ingredients, concerns). */
export function buildSearchText(primary: (string | null | undefined)[], secondary: (string | null | undefined)[] = []): string {
  return `${strip(primary.filter(Boolean).join(" "))} | ${strip(secondary.filter(Boolean).join(" "))}`;
}

/** Turns a query into groups of alternatives; every group must match. */
function expand(query: string): string[][] {
  let q = ` ${strip(query)} `;
  const groups: string[][] = [];
  // Multi-word phrases first, so "dark spots" isn't split into "dark" + "spots"
  for (const [words, terms] of [...SYNONYMS].sort((a, b) => Math.max(...b[0].map((w) => w.length)) - Math.max(...a[0].map((w) => w.length)))) {
    for (const w of words) {
      if (q.includes(` ${w} `)) {
        groups.push([w, ...terms]);
        q = q.replace(` ${w} `, " ");
      }
    }
  }
  // "vitamin c", "vit a": the single letter is the whole point, so keep it as a phrase.
  q = q.replace(/ vit(?:amin)?\s?([ac]) /g, (_, l: string) => {
    groups.push(l === "c" ? ["vitamin c", "ascorb", "tetrahexyldecyl"] : ["vitamin a", "retin"]);
    return " ";
  });
  for (const token of q.split(" ").filter((t) => t.length > 1)) groups.push([token]);
  return groups;
}

/** 0 = no match. Higher = better: each query part scores 2 in primary text, 1 in secondary. */
export function score(searchText: string, query: string): number {
  if (!query.trim()) return 1;
  const [primary, secondary = ""] = searchText.split(" | ");
  let total = 0;
  for (const alts of expand(query)) {
    if (alts.some((a) => primary.includes(a))) total += 2;
    else if (alts.some((a) => secondary.includes(a))) total += 1;
    else return 0;
  }
  return total;
}

/** Queries that describe a skin concern: offer the full routine, not just products. */
export const CONCERN_QUERIES: { id: string; title: string; words: string[] }[] = [
  { id: "Acne", title: "Looking for help with breakouts?", words: ["acne", "pimple", "breakout", "blemish", "spots", "oily"] },
  { id: "Pigmentation", title: "Looking to even out your tone?", words: ["pigment", "dark spot", "dark mark", "melasma", "uneven", "brighten"] },
  { id: "Anti-ageing", title: "Looking to soften lines?", words: ["wrinkle", "lines", "ageing", "aging", "firm", "mature"] },
  { id: "Sensitive", title: "Looking after sensitive skin?", words: ["sensitive", "redness", "reactive", "rosacea", "irritat"] },
];

export function concernFor(query: string) {
  const q = query.toLowerCase();
  if (q.trim().length < 3) return undefined;
  return CONCERN_QUERIES.find((c) => c.words.some((w) => q.includes(w)));
}
