/*
  Studio Edit art direction: every product has an individually styled
  colour-studio scene, a neutral studio shot, a grounded cutout for niche tiles,
  and a matte-refined label view. Every range has a tonal family and a
  skin-first hero portrait. Client-safe (no catalogue body copy).
*/
import studio from "@/data/studio.json";

export type Family = "sea" | "mineral" | "lilac" | "rose" | "sand";

export type StudioMeta = {
  asset: string;
  name: string;
  short: string;
  kind: string;
  stage: string;
  format: string;
  why: string;
  what: string;
  tags: string;
  compare: string[];
};

const META = studio as Record<string, StudioMeta>;

export const studioOf = (slug: string): StudioMeta | undefined => META[slug];

/** Image set for a product. */
export function assetsOf(slug: string) {
  const a = META[slug]?.asset ?? slug;
  return {
    /** 960×1120 coloured editorial scene */
    scene: `/studio/still-life/${a}.webp`,
    /** 960×1120 neutral studio */
    studio: `/studio/studio/${a}.webp`,
    /** 600×700 transparent, grounded, for niche tiles */
    cutout: `/studio/catalogue/${a}.webp`,
    /** 540×880 transparent hero pack */
    hero: `/studio/hero-products/${a}.webp`,
    /** 960×1120 transparent campaign pack with cast shadow, for feature scenes */
    campaign: `/studio/campaign/${a}.webp`,
    /** tall transparent label view */
    label: `/studio/label-clean/${a}.webp`,
  };
}

export type RangeArt = {
  key: string;
  family: Family;
  /** Hero portrait for the range page (square; range portraits are 2048×2048). */
  portrait: string;
  /** Portrait used for this range on the homepage explorer. */
  homePortrait?: string;
  /** One line from the Studio Edit range brief. */
  line: string;
};

export const RANGE_ART: Record<string, RangeArt> = {
  "vivante-cleansers": { key: "cleansers", family: "sea", portrait: "/studio/human/hero-cleansers.webp", homePortrait: "/studio/human/hero-home-cleansers.webp", line: "Three ways to wash the day away. Choose by how your skin feels." },
  "vivante-precision": { key: "precision", family: "mineral", portrait: "/studio/human/hero-precision.webp", homePortrait: "/studio/human/hero-home-precision.webp", line: "From water-based gel creams to oil-based serums. Compare the same ingredient in different textures." },
  "vivante-purify": { key: "purify", family: "sea", portrait: "/studio/human/hero-purify.webp", homePortrait: "/studio/human/hero-home-purify.webp", line: "A cleanser, a gel cream and a targeted serum for oily skin." },
  "vivante-radiance": { key: "radiance", family: "sand", portrait: "/studio/human/hero-radiance.webp", homePortrait: "/studio/human/hero-home-radiance.webp", line: "Meet the night cream in the golden pump." },
  "vivante-resilience": { key: "resilience", family: "rose", portrait: "/studio/human/hero-resilience.webp", homePortrait: "/studio/human/hero-home-resilience.webp", line: "Light gel creams for the face and the delicate skin around the eyes." },
  "vivante-sublime": { key: "sublime", family: "lilac", portrait: "/studio/human/hero-sublime.webp", homePortrait: "/studio/human/hero-home-sublime.webp", line: "Face and eye creams for dry skin, from a pump to a richer jar." },
  "vivante-tinted-spf": { key: "tinted-spf", family: "sand", portrait: "/studio/human/hero-tinted-spf.webp", homePortrait: "/studio/human/hero-home-tinted-spf.webp", line: "Seven named shades of SPF 50. Check the name on your current bottle to find it again." },
  "vivante-transform": { key: "transform", family: "mineral", portrait: "/studio/human/hero-transform.webp", homePortrait: "/studio/human/hero-home-transform.webp", line: "Find your numbered Restoring Cream or browse eye care." },
  "vivante-intensive": { key: "intensive", family: "rose", portrait: "/studio/human/hero-intensive.webp", homePortrait: "/studio/human/hero-home-intensive.webp", line: "A closer look at Resurfacing Lotion." },
  supplements: { key: "vitality", family: "sand", portrait: "/studio/human/hero-vitality.webp", line: "Vitality formulas. Compare ingredients, pack size and price." },
};

/** Sampled outer tones of each range's homepage portrait, for seamless backdrops. */
export const PORTRAIT_EDGE: Record<string, [string, string]> = {
  "vivante-cleansers": ["#93bcb1", "#9ac2b7"],
  "vivante-precision": ["#a3a8d4", "#a0a4d2"],
  "vivante-purify": ["#b5c6b3", "#afbfac"],
  "vivante-radiance": ["#e6b678", "#d6a465"],
  "vivante-resilience": ["#d3a4a6", "#cea0a2"],
  "vivante-sublime": ["#b197bc", "#ab91b6"],
  "vivante-tinted-spf": ["#ed957a", "#ee977b"],
  "vivante-transform": ["#ab96b2", "#b3a0bc"],
  "vivante-intensive": ["#b65e57", "#b55e56"],
};

/** The signature pack shown as each range's icon. */
export const RANGE_ICON: Record<string, string> = {
  "vivante-precision": "precision-vitamin-c-20-serum",
  "vivante-cleansers": "vivante-hydrating-cleanse",
  "vivante-sublime": "sublime-moisture-restoring-cream",
  "vivante-resilience": "resilience-rejuvenating-gel-cream",
  "vivante-transform": "transform-restoring-cream-stage-1",
  "vivante-radiance": "radiance-illuminating-night-cream",
  "vivante-purify": "purify-refining-cleanse",
  "vivante-intensive": "intensive-resurfacing-lotion",
  "vivante-tinted-spf": "tinted-spf-honey",
  supplements: "vivante-collagen",
};

export type Cutout = { src: string; w: number; h: number };
/** `soft`: the back piece is a purpose-shot, out-of-focus branch, so it is placed as is (no blur or tilt in code). */
export type Still = { back: Cutout; front: Cutout; soft?: boolean };

/**
 * Botanical still life for each range hero, chosen to suit the product type in
 * the strip. Decorative mood only, never presented as ingredients (camomile and
 * aloe on cleansers match the Aloe & Chamomile cleanser).
 */
export const RANGE_STILL: Record<string, Still> = {
  // Aloe & Chamomile cleanser
  "vivante-cleansers": { back: { src: "/studio/botanical/sa/aloe-ferox.webp", w: 900, h: 818 }, front: { src: "/studio/botanical/sa/camomile-flower.webp", w: 631, h: 900 } },
  // vitamin C serums
  "vivante-precision": { back: { src: "/studio/botanical/serum-eucalyptus.webp", w: 900, h: 600 }, front: { src: "/studio/botanical/slice.webp", w: 589, h: 617 } },
  // cooling, oil-control gels
  "vivante-purify": { back: { src: "/studio/botanical/cleanser-sprig.webp", w: 900, h: 600 }, front: { src: "/studio/botanical/sa/cucumber-slice.webp", w: 863, h: 900 } },
  // golden night cream
  "vivante-radiance": { back: { src: "/studio/botanical/sa/protea-bud.webp", w: 764, h: 900 }, front: { src: "/studio/botanical/sa/marula-half.webp", w: 841, h: 900 } },
  // calm, sensitive skin
  "vivante-resilience": { back: { src: "/studio/botanical/serum-eucalyptus.webp", w: 900, h: 600 }, front: { src: "/studio/botanical/sa/camomile-flower.webp", w: 631, h: 900 } },
  // rich creams for dry skin
  "vivante-sublime": { back: { src: "/studio/botanical/leaf.webp", w: 639, h: 591 }, front: { src: "/studio/botanical/blossom.webp", w: 621, h: 621 } },
  // daily tinted SPF
  "vivante-tinted-spf": { back: { src: "/studio/botanical/spf-camellia.webp", w: 900, h: 600 }, front: { src: "/studio/botanical/spf-sunflower-sprout.webp", w: 900, h: 600 } },
  // restoring creams
  "vivante-transform": { back: { src: "/studio/botanical/sa/buchu-sprig.webp", w: 883, h: 900 }, front: { src: "/studio/botanical/sa/baobab-pod.webp", w: 478, h: 900 } },
  // resurfacing lotion
  "vivante-intensive": { back: { src: "/studio/botanical/sa/rooibos-sprig.webp", w: 796, h: 900 }, front: { src: "/studio/botanical/pink.webp", w: 619, h: 590 } },
  // Vitality formulas
  supplements: { back: { src: "/studio/botanical/sa/rooibos-sprig.webp", w: 796, h: 900 }, front: { src: "/studio/botanical/sa/baobab-pod.webp", w: 478, h: 900 } },
};
export const SHOP_STILL: Still = { soft: true, back: { src: "/studio/botanical/soft/protea.webp", w: 1280, h: 1920 }, front: { src: "/studio/botanical/sa/camomile-flower.webp", w: 631, h: 900 } };

/** One whole photograph for a range hero. */
export type Scene = { src: string; w: number; h: number; alt: string };

/*
  Range still lifes (Brand and Range Studio, Dec 2026): AI-generated editorial
  scenes made from the catalogue packshots, 3:2. Used whole in the range hero,
  never cropped or overlaid; product names sit in a linked row beside them.
  CONFIRM before launch: brand approval, labels checked against the physical
  packs, and each botanical checked against the pictured products'
  ingredients (they are mood only; only aloe and camomile are confirmed, for
  the cleanser). Keep real packshots for cards, product pages and checkout.
*/
const scene = (file: string, alt: string): Scene => ({ src: `/studio/range/${file}.webp`, w: 1920, h: 1280, alt });
export const RANGE_SCENE: Record<string, Scene> = {
  "vivante-cleansers": scene("cleansers", "Hydrating Cleanse and Foaming Cleanse on a sea-glass plinth with aloe and camomile"),
  "vivante-precision": scene("precision", "Precision Vitamin C 20% Serum, Hyaluronic Acid Serum and Vitamin C 20% Gel Cream on a lavender plinth with orange and eucalyptus"),
  "vivante-purify": scene("purify", "Purify Refining Cleanse, Oil Control Gel Cream and Spot Treatment on a sage plinth with green leaves and cucumber"),
  "vivante-radiance": scene("radiance", "Radiance Illuminating Night Cream on an apricot plinth with a protea bud and marula"),
  "vivante-resilience": scene("resilience", "Resilience gel creams on a blush plinth with small white flowers"),
  "vivante-sublime": scene("sublime", "Sublime creams on a mauve plinth with a white lily"),
  "vivante-tinted-spf": scene("tinted-spf", "Three Tinted SPF 50 tubes on a coral plinth with a camellia"),
  "vivante-transform": scene("transform", "Transform restoring creams and eye cream on a stone plinth with green sprigs and a baobab pod"),
  "vivante-intensive": scene("intensive", "Intensive Resurfacing Lotion on a terracotta plinth with grapefruit and rooibos"),
  supplements: scene("vitality", "Vitality C, Hydrolysed Collagen and Calm on a sand plinth with rooibos and a baobab pod"),
};

/** Leaf light per range: right for serums and creams, left for cleansers and Vitality, canopy otherwise. */
export const RANGE_LIGHT: Record<string, "left" | "right" | "crown"> = {
  "vivante-precision": "right",
  "vivante-sublime": "right",
  "vivante-transform": "right",
  "vivante-purify": "left",
  "vivante-cleansers": "left",
  "vivante-radiance": "left",
  supplements: "left",
};

/** Sampled outer tones of each category portrait, keyed by image path. */
export const HERO_EDGE: Record<string, [string, string]> = {
  "/studio/human/hero-all.webp": ["#f2e3d7", "#f6e7dc"],
  "/studio/human/hero-skincare.webp": ["#b1ba9e", "#a8b195"],
  "/studio/human/hero-cleansers.webp": ["#9fc6c3", "#c4e7e4"],
  "/studio/human/hero-serums.webp": ["#adcae4", "#adcae6"],
  "/studio/human/hero-moisturisers.webp": ["#bea1ba", "#bfa1b8"],
  "/studio/human/hero-eyes.webp": ["#d2ae9e", "#dab7a6"],
  "/studio/human/hero-precision.webp": ["#a9a1cb", "#b1a9d2"],
  "/studio/human/hero-purify.webp": ["#9ca488", "#bac2ab"],
  "/studio/human/hero-radiance.webp": ["#d08651", "#f9ba80"],
  "/studio/human/hero-resilience.webp": ["#ba8080", "#dfabab"],
  "/studio/human/hero-sublime.webp": ["#87607c", "#b189a5"],
  "/studio/human/hero-tinted-spf.webp": ["#c66a57", "#e88e75"],
  "/studio/human/hero-transform.webp": ["#918e92", "#9e9ba0"],
  "/studio/human/hero-intensive.webp": ["#874945", "#ab6762"],
  "/studio/human/hero-vitality.webp": ["#bc957c", "#d3ad93"],
};

export const familyOfRange = (range: string): Family => RANGE_ART[range]?.family ?? "sand";
export const famClass = (range: string) => `fam-${familyOfRange(range)}`;

/** Product types for browsing, in the order shoppers look for them. */
export const PRODUCT_TYPES = [
  { id: "cleansers", label: "Cleansers", kinds: ["Cleansers"], portrait: "/studio/human/hero-cleansers.webp", cutout: "vivante-hydrating-cleanse" },
  { id: "serums", label: "Serums", kinds: ["Serums"], portrait: "/studio/human/hero-serums.webp", cutout: "precision-vitamin-c-20-serum" },
  { id: "moisturisers", label: "Moisturisers", kinds: ["Creams", "Lotion"], portrait: "/studio/human/hero-moisturisers.webp", cutout: "sublime-moisture-restoring-cream" },
  { id: "eye-care", label: "Eye care", kinds: ["Eye care"], portrait: "/studio/human/hero-eyes.webp", cutout: "resilience-sensitive-eye-gel-cream" },
  { id: "spf", label: "Tinted SPF", kinds: ["SPF 50"], portrait: "/studio/human/hero-tinted-spf.webp", cutout: "tinted-spf-honey" },
  { id: "supplements", label: "Supplements", kinds: ["Supplements"], portrait: "/studio/human/hero-vitality.webp", cutout: "vivante-calm" },
] as const;

export type ProductTypeId = (typeof PRODUCT_TYPES)[number]["id"];

export function typeOf(slug: string): ProductTypeId | undefined {
  const kind = META[slug]?.kind;
  return PRODUCT_TYPES.find((t) => (t.kinds as readonly string[]).includes(kind ?? ""))?.id;
}

/** Short card subtitle: the key ingredient or texture, not marketing. */
export function cardNote(slug: string): string {
  const m = META[slug];
  if (!m) return "";
  if (m.kind === "SPF 50") return "SPF 50 · " + m.format.replace(/^Shade · /, "") + " tint";
  const what = m.what.split(/,| and /)[0]?.trim();
  return what && what.length < 34 ? what : m.format.split(" · ")[0];
}

/** Products the Studio Edit groups for side-by-side comparison. */
export const compareSetOf = (slug: string) => [slug, ...(META[slug]?.compare ?? [])];

const TYPE_HREF: Record<string, string> = {
  spf: "/vivante-tinted-spf",
  supplements: "/supplements",
};
/** Where a product type lives: its own collection, or the shop filtered by type. */
export const typeHref = (id: string) => TYPE_HREF[id] ?? `/shop?type=${id}`;

/** Skin goals for the shop filter: each lists the products made for it. */
export const GOALS: { id: string; label: string; slugs: string[] }[] = [
  { id: "dry", label: "Dry skin", slugs: ["sublime-intensive-hydrating-cream", "sublime-moisture-restoring-cream", "sublime-soothing-barrier-cream", "sublime-hydrating-eye-cream", "vivante-hydrating-cleanse"] },
  { id: "sensitive", label: "Sensitive skin", slugs: ["resilience-rejuvenating-gel-cream", "resilience-sensitive-eye-gel-cream", "sublime-intensive-hydrating-cream", "sublime-moisture-restoring-cream", "vivante-hydrating-cleanse"] },
  { id: "combination", label: "Combination skin", slugs: ["vivante-foaming-cleanse", "precision-hyaluronic-acid-serum", "purify-oil-control-gel-cream"] },
  { id: "oily", label: "Oily skin", slugs: ["purify-refining-cleanse", "purify-oil-control-gel-cream", "purify-regulating-spot-treatment", "vivante-acne-control"] },
  { id: "hydration", label: "Hydration", slugs: ["precision-hyaluronic-acid-serum", "sublime-intensive-hydrating-cream", "sublime-moisture-restoring-cream", "sublime-soothing-barrier-cream", "vivante-hydrating-cleanse"] },
  { id: "vitamin-c", label: "Vitamin C", slugs: ["precision-vitamin-c-20-serum", "precision-vitamin-c-30-serum", "precision-vitamin-c-20-gel-cream", "vivante-c"] },
  { id: "vitamin-a", label: "Vitamin A", slugs: ["precision-vitamin-a-3-serum", "precision-vitamin-a-5-serum", "precision-vitamin-a-3-gel-cream", "precision-vitamin-a-5-gel-cream"] },
];

/** Budget ceilings for the filter, in cents. */
export const BUDGETS = [40000, 60000, 80000, 100000];

/**
 * Illustrative texture study for a product's format (gel, cream, foam...).
 * Only where the format is known from the catalogue; never a photo of the formula.
 */
export function textureOf(slug: string): { src: string; label: string } | null {
  const t = (file: string, label: string) => ({ src: `/studio/texture/${file}.webp`, label });
  if (slug.startsWith("tinted-spf-")) return t("tinted-spf", "A creamy tinted fluid");
  if (slug.endsWith("-gel-cream")) return t("aqueous-hydrating-gel", "A light, water-based gel cream");
  if (slug === "precision-hyaluronic-acid-serum") return t("aqueous-serum-droplets", "A watery serum");
  if (/^precision-vitamin-[ac]-\d+-serum$/.test(slug)) return t("lipid-serum", "An oil-based serum");
  if (slug === "vivante-foaming-cleanse") return t("microfoam-cleanser", "A soft, fine foam");
  if (slug === "intensive-resurfacing-lotion") return t("lightweight-emulsion", "A light lotion");
  if (slug.endsWith("-eye-cream")) return t("lightweight-emulsion", "A light eye cream");
  if (slug.endsWith("-cream") || slug.startsWith("transform-restoring-cream")) return t("rich-restorative-cream", "A rich, cushioning cream");
  return null;
}
