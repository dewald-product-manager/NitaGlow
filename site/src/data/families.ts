/** Products sold in shades, strengths or stages. Client-safe. */
export const FAMILIES: { label: string; kind: "Shade" | "Strength" | "Stage"; slugs: string[]; names: string[] }[] = [
  {
    label: "Tinted SPF",
    kind: "Shade",
    slugs: ["tinted-spf-pearl", "tinted-spf-creme", "tinted-spf-beige", "tinted-spf-honey", "tinted-spf-almond", "tinted-spf-taupe", "tinted-spf-tawny"],
    names: ["Pearl", "Crème", "Beige", "Honey", "Almond", "Taupe", "Tawny"],
  },
  { label: "Vitamin A Serum", kind: "Strength", slugs: ["precision-vitamin-a-3-serum", "precision-vitamin-a-5-serum"], names: ["3%", "5%"] },
  { label: "Vitamin A Gel Cream", kind: "Strength", slugs: ["precision-vitamin-a-3-gel-cream", "precision-vitamin-a-5-gel-cream"], names: ["3%", "5%"] },
  { label: "Vitamin C Serum", kind: "Strength", slugs: ["precision-vitamin-c-20-serum", "precision-vitamin-c-30-serum"], names: ["20%", "30%"] },
  {
    label: "Transform Restoring Cream",
    kind: "Stage",
    slugs: ["transform-restoring-cream-stage-1", "transform-restoring-cream-stage-2", "transform-restoring-cream-stage-3"],
    names: ["Stage 1", "Stage 2", "Stage 3"],
  },
];

export const familyOf = (slug: string) => FAMILIES.find((f) => f.slugs.includes(slug));
