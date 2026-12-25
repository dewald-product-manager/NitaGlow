// Each range is colour-coded after its own packaging (Precision's cobalt glass,
// Sublime's aubergine label, and so on). The colour is used as a quiet index
// throughout the store: swatches, range filters and routine steps.

export type Range = {
  slug: string;
  name: string;
  short: string;
  description: string;
  color: string;
  /** Text colour that stays legible on top of `color`. */
  onColor: string;
};

export const RANGES: Range[] = [
  {
    slug: "vivante-precision",
    name: "Precision",
    short: "Targeted serums",
    description:
      "Concentrated vitamin A, vitamin C, antioxidant, hyaluronic acid and restoring serums and gel creams. The active core of every Vivanté regime.",
    color: "#2230B4",
    onColor: "#FFFFFF",
  },
  {
    slug: "vivante-cleansers",
    name: "Cleansers",
    short: "Morning and evening",
    description: "Gentle hydrating and foaming cleansers that prepare the skin for serums without stripping it.",
    color: "#1E9FDB",
    onColor: "#0B1B2B",
  },
  {
    slug: "vivante-sublime",
    name: "Sublime",
    short: "Hydration for dry skin",
    description: "Rich hydrating, moisture-restoring and barrier creams for dry, very dry and flaky skin.",
    color: "#3E2A5C",
    onColor: "#FFFFFF",
  },
  {
    slug: "vivante-resilience",
    name: "Resilience",
    short: "Calm for sensitive skin",
    description: "Lightweight gel creams that soothe and rejuvenate sensitive and reactive skin.",
    color: "#C9968D",
    onColor: "#2A1512",
  },
  {
    slug: "vivante-transform",
    name: "Transform",
    short: "Staged anti-ageing",
    description: "A three-stage restoring cream and an anti-ageing eye cream that build tolerance and results over time.",
    color: "#2B2C31",
    onColor: "#FFFFFF",
  },
  {
    slug: "vivante-radiance",
    name: "Radiance",
    short: "Illuminating night care",
    description: "An illuminating night cream for uneven tone, pigmentation and dullness.",
    color: "#D2B020",
    onColor: "#2A2205",
  },
  {
    slug: "vivante-purify",
    name: "Purify",
    short: "Oily and acne-prone skin",
    description: "A salicylic acid cleanser, nicotinamide gel cream and spot treatment for oily, congested and acne-prone skin.",
    color: "#2F7D3E",
    onColor: "#FFFFFF",
  },
  {
    slug: "vivante-intensive",
    name: "Intensive",
    short: "Weekly resurfacing",
    description: "An intensive homecare resurfacing lotion that stimulates cell renewal to brighten and smooth the skin.",
    color: "#C4212B",
    onColor: "#FFFFFF",
  },
  {
    slug: "vivante-tinted-spf",
    name: "Tinted SPF",
    short: "Daily sun protection, seven shades",
    description: "Tinted broad-spectrum sun protection in seven shades, from Pearl to Tawny, to finish every morning routine.",
    color: "#DF5A2C",
    onColor: "#FFFFFF",
  },
  {
    slug: "supplements",
    name: "Vitality",
    short: "Supplements",
    description:
      "Vivanté Vitality supplements for daily concerns: stress, sleep, ageing, gut health, insulin resistance, weight gain and problematic skin.",
    color: "#22344A",
    onColor: "#FFFFFF",
  },
];

export const RANGE_BY_SLUG = Object.fromEntries(RANGES.map((r) => [r.slug, r])) as Record<string, Range>;

/** Tinted SPF shade swatches, matched to the shade names. */
export const SPF_SHADES: Record<string, string> = {
  "tinted-spf-pearl": "#F1DCCB",
  "tinted-spf-creme": "#E8C9AE",
  "tinted-spf-beige": "#D9B293",
  "tinted-spf-honey": "#C99366",
  "tinted-spf-almond": "#B07A52",
  "tinted-spf-taupe": "#8E6A55",
  "tinted-spf-tawny": "#7A4E33",
};
