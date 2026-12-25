/*
  Product-page guidance built from Vivanté's own how-to-use text in the
  catalogue. Each ramp step paraphrases the label; nothing here adds a claim
  the label doesn't make. CONFIRM: Dr. Aniali to sign off the wording.
*/
import { familyOf, type Product } from "@/lib/catalog";
import { regimesUsing, type Concern } from "@/data/regimes";

export type RampStep = { when: string; what: string };
export type Ramp = { title: string; steps: RampStep[]; pause: string };

const VITAMIN_A: Ramp = {
  title: "Your first weeks with vitamin A",
  steps: [
    { when: "Weeks 1–2", what: "A pea-sized amount every third evening. Cleanse it off the next morning." },
    { when: "Weeks 3–4", what: "Every second evening, if your skin feels comfortable." },
    { when: "After week 4", what: "More often, once any dryness has settled. Finish the bottle before stepping up a strength." },
  ],
  pause: "Some dryness or flaking early on is expected. If you have burning, swelling or redness that doesn't settle, stop and message us.",
};

const RAMPS: Record<string, Ramp> = {
  "precision-vitamin-a-3-serum": VITAMIN_A,
  "precision-vitamin-a-5-serum": VITAMIN_A,
  "precision-vitamin-a-3-gel-cream": VITAMIN_A,
  "precision-vitamin-a-5-gel-cream": VITAMIN_A,
  "precision-vitamin-c-20-serum": {
    title: "Introducing vitamin C",
    steps: [
      { when: "Week 1", what: "Introduce it slowly, once a day, on its own after cleansing." },
      { when: "After week 1", what: "Use it morning or evening, up to twice a day. Wait 10 minutes before moisturiser." },
      { when: "After one bottle", what: "You can move up to the 30% serum." },
    ],
    pause: "A light tingle is normal. If your skin stings or reddens, use it less often and message us.",
  },
  "precision-antioxidant-serum": {
    title: "Introducing the Antioxidant Serum",
    steps: [
      { when: "Week 1", what: "Once a day." },
      { when: "Weeks 2–3", what: "Increase gradually, depending on how sensitive your skin is." },
      { when: "After that", what: "Up to twice a day, on its own, alternating with your other serums." },
    ],
    pause: "If your skin feels sensitive, go back to once a day and message us.",
  },
  "precision-intensive-restoring-serum": {
    title: "Using the Restoring Serum",
    steps: [
      { when: "To start", what: "A pea-sized amount every third evening, spread over the face in four zones." },
      { when: "Ongoing", what: "Sparingly, and no more than twice a week. It's high-potency." },
    ],
    pause: "Overuse can cause dryness and sensitivity. If that happens, pause and message us.",
  },
  "intensive-resurfacing-lotion": {
    title: "Your first weeks with the Resurfacing Lotion",
    steps: [
      { when: "Week 1", what: "Once in the week, a pea-sized amount on a damp cotton pad. Avoid the eyes and lips." },
      { when: "When the tingle fades", what: "Up to twice a week." },
      { when: "After two calm weeks", what: "You can apply it directly, without the cotton pad." },
    ],
    pause: "A mild tingle is expected. If it burns, remove it with lukewarm water and a cleanser, and message us.",
  },
};
const TRANSFORM: Ramp = {
  title: "Introducing Transform",
  steps: [
    { when: "Week 1", what: "Sparingly, once a day. Always start with Stage 1." },
    { when: "Weeks 2–3", what: "More liberally, then morning and evening if your skin isn't dry or sensitive." },
    { when: "Very dry skin", what: "No more than once a day." },
  ],
  pause: "Introduced too fast, Transform can leave skin dry and sensitive. Slow down and message us if it does.",
};
for (const s of ["transform-restoring-cream-stage-1", "transform-restoring-cream-stage-2", "transform-restoring-cream-stage-3"]) RAMPS[s] = TRANSFORM;

export const rampFor = (slug: string): Ramp | undefined => RAMPS[slug];

/** Soft note on the stronger step of a strength family. Never blocks. */
export function stepUpNote(p: Product): { text: string; href: string; cta: string } | undefined {
  const f = familyOf(p.slug);
  if (!f || f.kind === "Shade") return;
  const i = f.slugs.indexOf(p.slug);
  if (i <= 0) return;
  return {
    text: `New to this? Start with ${f.names[0]} unless you've finished a bottle of it.`,
    href: `/product/${f.slugs[0]}`,
    cta: `See ${f.names[0]}`,
  };
}

/** Price per 10 ml, for value comparison. Undefined when size isn't in ml. */
export function pricePer10ml(p: Product): number | undefined {
  const m = p.size?.match(/(\d+(?:[.,]\d+)?)\s*ml/i);
  if (!m) return;
  const ml = Number(m[1].replace(",", "."));
  if (!ml || ml === 10) return;
  return Math.round((p.price / ml) * 10);
}

const CONCERN_WORDS: Record<Concern, string> = {
  Sensitive: "Sensitive skin",
  "Age-prevent": "Preventing early lines",
  "Anti-ageing": "Lines and firmness",
  Pigmentation: "Uneven tone and dark marks",
  Acne: "Breakouts and oil",
};

/** The concerns and skin types whose Vivanté routines use this product. */
export function goodFor(slug: string): { concern: Concern; label: string; skinTypes: string[]; routineId: string }[] {
  const out = new Map<Concern, { concern: Concern; label: string; skinTypes: string[]; routineId: string }>();
  for (const r of regimesUsing(slug)) {
    const e = out.get(r.concern) ?? { concern: r.concern, label: CONCERN_WORDS[r.concern], skinTypes: [], routineId: r.id };
    const t = r.skinType.toLowerCase();
    if (!e.skinTypes.includes(t)) e.skinTypes.push(t);
    out.set(r.concern, e);
  }
  return [...out.values()];
}
