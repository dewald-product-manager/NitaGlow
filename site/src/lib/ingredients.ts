import { getProduct } from "@/lib/catalog";

/*
  "What's inside" panels (Round 6). Each photo shows only plants that are named
  on the label of the products it is paired with (checked against
  src/data/catalog.json, the published ingredient lists).
  Captions quote the label wording, read from the product data at build time,
  so a panel can never name an ingredient the label doesn't list: if a term
  stops matching, that product drops out of the panel.

  CONFIRM before launch: Vivanté confirms these pairings (docs/ASSET-PROMPTS.md).
  Rules: never beside a product whose label doesn't list the plant; never in a
  hero or product stage; no efficacy or health claims (Vitality especially).
*/

export type IngredientPanel = {
  id: string;
  /** Short editorial headline. */
  title: string;
  image: string;
  /** Describes only what is in the photo. */
  alt: string;
  /** Plain-language names, in label order. */
  plants: string;
  /** Patterns that find the plant terms in a product's ingredient list. */
  terms: RegExp[];
  /** Products whose labels list these plants. */
  products: string[];
  /** Optional line under the plant names. */
  note?: string;
};

export const PANELS = {
  "refining-cleanse": {
    id: "refining-cleanse",
    title: "Aloe vera & chamomile",
    image: "/studio/editorial/ingredient-refining-cleanse.webp",
    alt: "A cut aloe vera leaf, chamomile flowers, witch hazel leaves and tea tree leaves on pale sage stone.",
    plants: "Aloe vera and chamomile flower, with witch hazel and tea tree leaf oil",
    terms: [/aloe/i, /chamomil/i, /hamamelis/i, /melaleuca/i],
    products: ["purify-refining-cleanse"],
  },
  "precision-citrus": {
    id: "precision-citrus",
    title: "Citrus & lemongrass",
    image: "/studio/editorial/ingredient-precision-citrus.webp",
    alt: "Half a pink grapefruit, an orange segment and two stalks of lemongrass on pale lavender stone.",
    plants: "Orange oil, grapefruit and lemongrass",
    terms: [/orange/i, /grapefruit/i, /lemongrass/i],
    products: ["precision-hyaluronic-acid-serum", "precision-illuminating-serum"],
  },
  "spf-sunflower": {
    id: "spf-sunflower",
    title: "Sunflower sprout extract",
    image: "/studio/editorial/ingredient-spf-sunflower.webp",
    alt: "Fresh sunflower sprouts in a small white dish, with a few loose sprouts and seed husks.",
    plants: "Sunflower sprout extract",
    terms: [/sunflower/i],
    products: ["tinted-spf-creme", "tinted-spf-pearl", "tinted-spf-beige", "tinted-spf-honey", "tinted-spf-taupe", "tinted-spf-almond", "tinted-spf-tawny"],
    note: "The same in all seven shades.",
  },
  "eye-lily": {
    id: "eye-lily",
    title: "Madonna lily flower",
    image: "/studio/editorial/ingredient-eye-lily.webp",
    alt: "A white Madonna lily stem with two open flowers and a bud on pale mauve stone.",
    plants: "Madonna lily flower extract",
    terms: [/lilium/i],
    products: ["sublime-hydrating-eye-cream", "resilience-sensitive-eye-gel-cream", "transform-anti-ageing-eye-cream"],
  },
  "fruit-enzymes": {
    id: "fruit-enzymes",
    title: "Papaya & pineapple",
    image: "/studio/editorial/ingredient-fruit-enzymes.webp",
    alt: "A slice of ripe papaya with seeds and a wedge of pineapple on pale sand stone.",
    plants: "Papaya and pineapple extract",
    terms: [/papaya/i, /pineapple/i],
    products: ["vivante-hydrating-cleanse", "purify-regulating-spot-treatment"],
  },
  jojoba: {
    id: "jojoba",
    title: "Jojoba",
    image: "/studio/editorial/ingredient-jojoba.webp",
    alt: "Jojoba seeds, a jojoba branch with grey-green leaves and a small glass dish of golden oil.",
    plants: "Jojoba oil",
    terms: [/jojoba/i],
    products: ["radiance-illuminating-night-cream", "intensive-resurfacing-lotion", "transform-restoring-cream-stage-1", "transform-restoring-cream-stage-2", "transform-restoring-cream-stage-3", "purify-oil-control-gel-cream", "resilience-rejuvenating-gel-cream", "precision-vitamin-a-3-serum", "precision-vitamin-a-5-serum", "precision-vitamin-c-20-serum", "precision-vitamin-c-30-serum", "precision-vitamin-c-20-gel-cream"],
  },
  "gut-health": {
    id: "gut-health",
    title: "Turmeric, ginger & botanicals",
    image: "/studio/editorial/ingredient-gut-health.webp",
    alt: "Fresh ginger root, a cut turmeric root, a sprig of peppermint, a sprig of thyme and black peppercorns on sand stone.",
    plants: "Curcumin (from turmeric), ginger root, peppermint leaf, thyme and black pepper",
    terms: [/curcumin/i, /ginger/i, /peppermint/i, /thyme/i, /black pepper/i],
    products: ["vivante-gut-health"],
  },
} satisfies Record<string, IngredientPanel>;

export type PanelId = keyof typeof PANELS;

/** The label wording for this panel's plants in one product, or [] if none match. */
export function labelTerms(slug: string, panel: IngredientPanel): string[] {
  const html = getProduct(slug)?.ingredients ?? "";
  const parts = html
    .replace(/<\/(?:li|p)>/gi, ",")
    .replace(/<[^>]+>/g, " ")
    .split(/,|;/)
    .map((s) => s.replace(/\s+/g, " ").replace(/\s+\d+(?:\.\d+)?\s*(?:mg)?$/i, "").replace(/\.$/, "").trim())
    .filter(Boolean);
  const found: string[] = [];
  for (const term of panel.terms) {
    const hit = parts.find((part) => term.test(part));
    if (hit && !found.includes(hit)) found.push(hit);
  }
  return found;
}

/** Panel for a product page, if the product's label lists the pictured plants. */
export function panelForProduct(slug: string): IngredientPanel | undefined {
  return Object.values(PANELS).find((panel) => panel.products.includes(slug) && labelTerms(slug, panel).length > 0);
}

/** Panel for a range page. Only ranges where the pictured plants are on the labels of the products named. */
export const RANGE_PANEL: Partial<Record<string, PanelId>> = {
  "vivante-purify": "refining-cleanse",
  "vivante-precision": "precision-citrus",
  "vivante-tinted-spf": "spf-sunflower",
  "vivante-radiance": "jojoba",
  "vivante-intensive": "jojoba",
  // Eye creams only: the panel lists just the eye cream in each of these ranges.
  "vivante-sublime": "eye-lily",
  "vivante-resilience": "eye-lily",
  "vivante-transform": "eye-lily",
};
