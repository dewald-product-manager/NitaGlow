// Skin care regimes transcribed from nitaglow.co.za/skin-concerns.
// Product names in the source are mapped to catalog slugs. Where the source
// is ambiguous it is marked with a `// CONFIRM:` comment for the client.

export type Step = {
  /** Catalog slug. Omit for generic steps such as sunscreen. */
  product?: string;
  /** Link to a range instead of a single product (e.g. sunscreen). */
  range?: string;
  label: string;
  note?: string;
  /** Stronger or alternative versions of the same step. */
  alternatives?: string[];
  caution?: string;
};

export type EveningBlock =
  | { kind: "steps"; steps: Step[] }
  | { kind: "alternate"; intro: string; steps: Step[] }
  | { kind: "cycle"; intro: string; nights: { label: string; steps: Step[] }[] };

export type Supplement = { time: "Breakfast" | "Snack" | "Dinner"; product: string; label: string; dose: string };

export type Regime = {
  id: string;
  concern: Concern;
  skinType: string;
  /** Distinguishes two regimes for the same concern and skin type. */
  variant?: string;
  image: string;
  morning: Step[];
  /** Shown when the source has no morning steps. */
  morningMissing?: boolean;
  supplements: Supplement[];
  evening: EveningBlock[];
  intensive?: Step;
};

export type Concern = "Sensitive" | "Age-prevent" | "Anti-ageing" | "Pigmentation" | "Acne";

export const CONCERNS: { id: Concern; summary: string }[] = [
  { id: "Sensitive", summary: "Redness, reactivity and a weakened barrier." },
  { id: "Age-prevent", summary: "Keep skin firm and even before lines set in." },
  { id: "Anti-ageing", summary: "Soften the look of lines and help skin look firmer." },
  { id: "Pigmentation", summary: "Uneven tone, dark marks and dullness." },
  { id: "Acne", summary: "Breakouts, congestion and excess oil." },
];

const WAIT = "Wait 10 minutes for optimal penetration.";
const VIT_A_CAUTION = "Do not use during pregnancy or breastfeeding. Rinse off thoroughly the following morning.";

// Reusable steps
const s = {
  hydratingCleanse: { product: "vivante-hydrating-cleanse", label: "Hydrating Cleanse" },
  foamingCleanse: { product: "vivante-foaming-cleanse", label: "Foaming Cleanse" },
  purifyCleanse: { product: "purify-refining-cleanse", label: "Purify Refining Cleanse" },
  spotTx: { product: "purify-regulating-spot-treatment", label: "Purify Regulating Spot Treatment", note: "Apply to inflamed pimples." },
  ha: { product: "precision-hyaluronic-acid-serum", label: "Precision Hyaluronic Acid Serum", note: WAIT },
  vitC: { product: "precision-vitamin-c-20-serum", label: "Precision Vitamin C Serum", alternatives: ["precision-vitamin-c-30-serum"] },
  vitCGel: { product: "precision-vitamin-c-20-gel-cream", label: "Precision Vitamin C Gel Cream" },
  vitA: { product: "precision-vitamin-a-3-serum", label: "Precision Vitamin A Serum", alternatives: ["precision-vitamin-a-5-serum"], caution: VIT_A_CAUTION },
  vitAGel: { product: "precision-vitamin-a-3-gel-cream", label: "Precision Vitamin A Gel Cream", alternatives: ["precision-vitamin-a-5-gel-cream"], caution: VIT_A_CAUTION },
  antiox: { product: "precision-antioxidant-serum", label: "Precision Antioxidant Serum" },
  restoring: { product: "precision-intensive-restoring-serum", label: "Precision Intensive Restoring Serum" },
  illuminating: { product: "precision-illuminating-serum", label: "Precision Illuminating Serum" },
  resEye: { product: "resilience-sensitive-eye-gel-cream", label: "Resilience Sensitive Eye Gel Cream" },
  resGel: { product: "resilience-rejuvenating-gel-cream", label: "Resilience Rejuvenating Gel Cream" },
  subEye: { product: "sublime-hydrating-eye-cream", label: "Sublime Hydrating Eye Cream" },
  subIntensive: { product: "sublime-intensive-hydrating-cream", label: "Sublime Intensive Hydrating Cream" },
  subMoisture: { product: "sublime-moisture-restoring-cream", label: "Sublime Moisture Restoring Cream" },
  subBarrier: { product: "sublime-soothing-barrier-cream", label: "Sublime Soothing Barrier Cream" },
  // CONFIRM: the source names a "Resilience Repairing Cream", which is not in the catalog.
  // The Sublime Soothing Barrier Cream is labelled "soothing barrier repair cream" on pack.
  repairing: { product: "sublime-soothing-barrier-cream", label: "Sublime Soothing Barrier Cream" },
  trEye: { product: "transform-anti-ageing-eye-cream", label: "Transform Anti-Ageing Eye Cream" },
  trStage1: { product: "transform-restoring-cream-stage-1", label: "Transform Restoring Cream Stage 1" },
  oilControl: { product: "purify-oil-control-gel-cream", label: "Purify Oil-Control Gel Cream" },
  nightCream: { product: "radiance-illuminating-night-cream", label: "Radiance Illuminating Night Cream", caution: VIT_A_CAUTION },
  sunscreen: { range: "vivante-tinted-spf", label: "Tinted SPF sunscreen", note: "Choose your shade." },
} satisfies Record<string, Step>;

const w = (step: Step, note = WAIT): Step => ({ ...step, note });
const resurfacing = (note: string): Step => ({ product: "intensive-resurfacing-lotion", label: "Intensive Resurfacing Lotion", note });

const SUPP_SENSITIVE: Supplement[] = [
  { time: "Breakfast", product: "vivante-gut-health", label: "Vitality Gut Health", dose: "1 scoop in a glass of water or in a smoothie" },
  { time: "Snack", product: "vivante-collagen", label: "Vitality Hydrolysed Collagen", dose: "1 scoop in a smoothie, morning or afternoon" },
  { time: "Snack", product: "vivante-c", label: "Vitality C", dose: "2 capsules with a morning or afternoon snack" },
];
const SUPP_AGEING: Supplement[] = SUPP_SENSITIVE.slice(1);
const SUPP_ACNE: Supplement[] = [
  { time: "Breakfast", product: "vivante-acne-control", label: "Vitality Acne Control", dose: "1 capsule with food" },
  { time: "Snack", product: "vivante-c", label: "Vitality C", dose: "2 capsules with a morning or afternoon snack" },
  { time: "Dinner", product: "vivante-acne-control", label: "Vitality Acne Control", dose: "1 capsule with food" },
];
const SUPP_C: Supplement[] = [SUPP_SENSITIVE[2]];

export const REGIMES: Regime[] = [
  {
    id: "sensitive-dry",
    concern: "Sensitive",
    skinType: "Dry",
    image: "/images/regimes/sensitive-dry.jpg",
    morning: [s.hydratingCleanse, s.ha, s.resEye, w(s.subIntensive), s.sunscreen],
    supplements: SUPP_SENSITIVE,
    evening: [{ kind: "steps", steps: [s.hydratingCleanse, w(s.vitC), s.resEye, s.subMoisture] }],
  },
  {
    id: "sensitive-normal",
    concern: "Sensitive",
    skinType: "Normal",
    image: "/images/regimes/sensitive-normal.jpg",
    morning: [s.hydratingCleanse, s.ha, s.resEye, w(s.resGel), s.sunscreen],
    supplements: SUPP_SENSITIVE,
    evening: [{ kind: "steps", steps: [s.hydratingCleanse, w(s.vitC), s.resEye, s.repairing] }],
  },
  {
    id: "sensitive-very-dry",
    concern: "Sensitive",
    skinType: "Very dry and flaky",
    image: "/images/regimes/sensitive-very-dry.jpg",
    morning: [s.hydratingCleanse, s.ha, s.resEye, w(s.subMoisture), s.sunscreen],
    supplements: SUPP_SENSITIVE,
    evening: [{ kind: "steps", steps: [s.hydratingCleanse, w(s.vitC), s.subEye, s.subBarrier] }],
  },
  {
    id: "sensitive-oily",
    concern: "Sensitive",
    skinType: "Oily",
    image: "/images/regimes/sensitive-oily.jpg",
    morning: [s.foamingCleanse, s.resEye, w(s.vitCGel), s.sunscreen],
    supplements: SUPP_SENSITIVE,
    evening: [{ kind: "steps", steps: [s.foamingCleanse, { ...s.ha, note: undefined }, s.resEye] }],
  },
  {
    id: "age-prevent-normal",
    concern: "Age-prevent",
    skinType: "Normal",
    image: "/images/regimes/age-prevent-normal.jpg",
    morning: [],
    // CONFIRM: the source page lists no morning steps for this regime.
    morningMissing: true,
    supplements: SUPP_AGEING,
    evening: [
      { kind: "steps", steps: [s.foamingCleanse] },
      { kind: "alternate", intro: "Alternate between these serums, one each night.", steps: [s.vitA, s.antiox, w(s.vitC)] },
      { kind: "steps", steps: [s.trEye, s.trStage1] },
    ],
    intensive: resurfacing("1 to 2 times per week in the evening."),
  },
  {
    id: "age-prevent-dry",
    concern: "Age-prevent",
    skinType: "Dry",
    image: "/images/regimes/age-prevent-dry.jpg",
    morning: [s.hydratingCleanse, s.ha, s.subEye, w(s.repairing), s.sunscreen],
    supplements: SUPP_AGEING,
    evening: [
      { kind: "steps", steps: [s.hydratingCleanse] },
      { kind: "alternate", intro: "Alternate between these serums, one each night.", steps: [s.vitA, s.antiox, s.vitC, w(s.restoring)] },
      { kind: "steps", steps: [s.trEye, s.subIntensive] },
    ],
    intensive: resurfacing("Once a week in the evening, once dryness of the skin has improved."),
  },
  {
    id: "age-prevent-very-dry",
    concern: "Age-prevent",
    skinType: "Very dry",
    image: "/images/regimes/age-prevent-very-dry.jpg",
    morning: [s.hydratingCleanse, s.ha, s.subEye, w(s.repairing), s.sunscreen],
    supplements: SUPP_AGEING,
    evening: [
      { kind: "steps", steps: [s.hydratingCleanse] },
      { kind: "alternate", intro: "Alternate between these serums, one each night.", steps: [s.vitA, s.antiox, s.vitC, w(s.restoring)] },
      { kind: "steps", steps: [s.trEye, s.subMoisture] },
    ],
    intensive: resurfacing("Once a week in the evening, once dryness of the skin has improved."),
  },
  {
    // Listed on the source page as a second "Age-Prevent, Normal" regime;
    // its photo is titled "Anti-ageing Normal".
    id: "anti-ageing-normal",
    concern: "Anti-ageing",
    skinType: "Normal",
    image: "/images/regimes/anti-ageing-normal.jpg",
    morning: [s.hydratingCleanse, s.ha, s.subEye, w(s.resGel), s.sunscreen],
    supplements: SUPP_AGEING,
    evening: [
      { kind: "steps", steps: [s.hydratingCleanse] },
      { kind: "alternate", intro: "Alternate between these serums, one each night.", steps: [s.vitA, s.vitC, w(s.antiox)] },
      {
        kind: "steps",
        steps: [
          s.trEye,
          {
            ...s.trStage1,
            label: "Transform Restoring Cream",
            note: "Gradually progress from Stage 1 to Stage 3.",
            alternatives: ["transform-restoring-cream-stage-2", "transform-restoring-cream-stage-3"],
          },
        ],
      },
    ],
    intensive: resurfacing("1 to 2 times per week in the evening."),
  },
  {
    // CONFIRM: a third "Age-Prevent, Normal" regime on the source page, built
    // around a four-night cycle. It has no photo of its own.
    id: "anti-ageing-night-cycle",
    concern: "Anti-ageing",
    skinType: "Normal",
    variant: "Four-night cycle",
    image: "/images/regimes/age-prevent-dry.jpg",
    morning: [s.hydratingCleanse, s.ha, s.subEye, w(s.subIntensive), s.sunscreen],
    supplements: SUPP_AGEING,
    evening: [
      { kind: "steps", steps: [s.hydratingCleanse] },
      {
        kind: "cycle",
        intro: "Work through this cycle, then repeat it.",
        nights: [
          { label: "Night 1", steps: [s.trEye, s.nightCream] },
          { label: "Night 2", steps: [w(s.vitC), s.trEye, s.subMoisture] },
          { label: "Night 3", steps: [w(s.antiox), s.trEye, s.subMoisture] },
          { label: "Night 4", steps: [w(s.restoring), s.trEye, s.subMoisture] },
        ],
      },
    ],
    intensive: resurfacing("Once a week in the evening, once dryness of the skin has improved."),
  },
  {
    id: "pigmentation-oily",
    concern: "Pigmentation",
    skinType: "Oily",
    image: "/images/regimes/pigmentation-oily.jpg",
    morning: [s.purifyCleanse, w(s.illuminating), s.resEye, w(s.oilControl), s.sunscreen],
    supplements: SUPP_ACNE,
    evening: [
      { kind: "steps", steps: [s.purifyCleanse] },
      { kind: "alternate", intro: "Alternate between these, one serum or gel cream each night.", steps: [s.vitAGel, s.vitCGel, s.illuminating, { ...s.ha, note: undefined }] },
    ],
    intensive: resurfacing("1 to 2 times per week at night."),
  },
  {
    id: "pigmentation-dry",
    concern: "Pigmentation",
    skinType: "Dry",
    image: "/images/regimes/pigmentation-dry.jpg",
    morning: [s.hydratingCleanse, w(s.illuminating), s.subEye, w(s.subIntensive), s.sunscreen],
    supplements: SUPP_C,
    evening: [
      { kind: "steps", steps: [s.hydratingCleanse] },
      {
        kind: "cycle",
        intro: "Work through this cycle, then repeat it.",
        nights: [
          { label: "Night 1", steps: [s.subEye, s.nightCream] },
          { label: "Night 2", steps: [w(s.vitC), s.subEye, s.subIntensive] },
          { label: "Night 3", steps: [w(s.antiox), s.subEye, s.subIntensive] },
        ],
      },
    ],
    intensive: resurfacing("Once a week in the evening, once dryness of the skin has improved."),
  },
  {
    id: "pigmentation-very-dry",
    concern: "Pigmentation",
    skinType: "Very dry",
    image: "/images/regimes/pigmentation-very-dry.jpg",
    morning: [s.hydratingCleanse, w(s.illuminating), s.subEye, w(s.subMoisture), s.sunscreen],
    supplements: SUPP_C,
    evening: [
      { kind: "steps", steps: [s.hydratingCleanse] },
      {
        kind: "cycle",
        intro: "Work through this cycle, then repeat it.",
        nights: [
          { label: "Night 1", steps: [s.subEye, s.nightCream] },
          { label: "Night 2", steps: [w(s.vitC), s.subEye, s.subMoisture] },
          { label: "Night 3", steps: [w(s.antiox), s.subEye, s.subMoisture] },
        ],
      },
    ],
    intensive: resurfacing("Once a week in the evening, once dryness of the skin has improved."),
  },
  {
    id: "acne-oily",
    concern: "Acne",
    skinType: "Oily",
    image: "/images/regimes/acne-oily.jpg",
    morning: [s.purifyCleanse, s.spotTx, { ...s.ha, note: `Apply to the entire face. ${WAIT}` }, s.resEye, w(s.oilControl), s.sunscreen],
    supplements: SUPP_ACNE,
    evening: [
      { kind: "steps", steps: [s.purifyCleanse] },
      { kind: "alternate", intro: "Alternate between these, one serum or gel cream each night.", steps: [s.vitAGel, s.vitCGel, s.antiox] },
      { kind: "steps", steps: [s.resEye] },
    ],
    intensive: resurfacing("1 to 2 times per week in the evening."),
  },
  {
    id: "acne-oily-t-zone",
    concern: "Acne",
    skinType: "Oily T-zone, dry cheeks",
    image: "/images/regimes/acne-oily-t-with-dry-cheeks.jpg",
    morning: [
      s.purifyCleanse,
      s.spotTx,
      { ...s.ha, note: `Apply to the entire face. ${WAIT}` },
      s.resEye,
      { ...s.oilControl, note: "Apply to the T-zone." },
      { ...s.resGel, note: `Apply to the cheeks. ${WAIT}` },
      s.sunscreen,
    ],
    supplements: SUPP_ACNE,
    evening: [
      { kind: "steps", steps: [s.foamingCleanse, s.spotTx] },
      { kind: "alternate", intro: "Alternate between these, one serum or gel cream each night.", steps: [s.vitAGel, s.vitCGel, w(s.antiox)] },
      { kind: "steps", steps: [s.resEye, { ...s.oilControl, note: "Apply to the T-zone." }, { ...s.resGel, note: "Apply to the cheeks." }] },
    ],
    intensive: resurfacing("Once a week in the evening."),
  },
];

/** Every distinct product a regime uses, in order of first appearance. */
export function regimeProducts(r: Regime): string[] {
  const out: string[] = [];
  const add = (st?: Step) => st?.product && !out.includes(st.product) && out.push(st.product);
  r.morning.forEach(add);
  for (const b of r.evening) {
    if (b.kind === "cycle") b.nights.forEach((n) => n.steps.forEach(add));
    else b.steps.forEach(add);
  }
  add(r.intensive);
  r.supplements.forEach((x) => !out.includes(x.product) && out.push(x.product));
  return out;
}

/** Regimes that use a product, directly or as a stronger alternative. */
export function regimesUsing(slug: string): Regime[] {
  const uses = (st?: Step) => !!st && (st.product === slug || !!st.alternatives?.includes(slug));
  return REGIMES.filter(
    (r) =>
      r.morning.some(uses) ||
      uses(r.intensive) ||
      r.supplements.some((x) => x.product === slug) ||
      r.evening.some((b) => (b.kind === "cycle" ? b.nights.some((n) => n.steps.some(uses)) : b.steps.some(uses))),
  );
}

export const regimeTitle = (r: Regime) => `${r.concern} routine for ${r.skinType.toLowerCase()} skin${r.variant ? ` (${r.variant.toLowerCase()})` : ""}`;
export const regimeChip = (r: Regime) => (r.variant ? `${r.skinType}, ${r.variant.toLowerCase()}` : r.skinType);
