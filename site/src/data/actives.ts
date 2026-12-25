/*
  The Actives: a plain-language glossary of the active ingredients in the
  Vivanté range. Ingredient forms are taken from the product INCI lists in
  src/data/catalog.json. Wording is cosmetic ("helps skin look…"), never
  medical. CONFIRM with the manufacturer before publishing percentages beyond
  those already printed in product names.
*/

export type Active = {
  slug: string;
  name: string;
  aka: string;
  /** Quotable definition, about 40–60 words. */
  definition: string;
  does: string[];
  start: string;
  careful: string;
  pairs: string;
  timeline: string;
  products: string[];
  image?: string;
};

export const ACTIVES: Active[] = [
  {
    slug: "vitamin-a",
    name: "Vitamin A",
    aka: "Retinoids · Hydroxypinacolone retinoate · Retinol",
    definition:
      "Vitamin A is the most studied ingredient for skin that looks smoother and more even over time. Vivanté's Precision Vitamin A uses hydroxypinacolone retinoate, a retinoid ester that tends to be gentler on skin than older forms of retinol.",
    does: [
      "Helps skin look smoother, with fine lines appearing softer",
      "Helps fade the look of dark marks and uneven texture",
      "Supports skin's natural renewal while you sleep",
    ],
    start:
      "Start with a pea-sized amount of the 3% serum or gel cream every third evening. After one to two weeks, use it every second evening, and more often once any dryness settles. Finish a bottle of 3% before moving to 5%.",
    careful:
      "Not for use during pregnancy or breastfeeding. Some dryness or flaking in the first weeks is common; redness or stinging that doesn't settle is not. Message us.",
    pairs: "Pairs well with a rich moisturiser. Use SPF every morning. Use exfoliating acids on a different night, and other serums on other days.",
    timeline: "Most people notice a difference in 8 to 12 weeks.",
    products: [
      "precision-vitamin-a-3-serum",
      "precision-vitamin-a-5-serum",
      "precision-vitamin-a-3-gel-cream",
      "precision-vitamin-a-5-gel-cream",
      "radiance-illuminating-night-cream",
    ],
    image: "/images/editorial/serum-hand.jpg",
  },
  {
    slug: "vitamin-c",
    name: "Vitamin C",
    aka: "Tetrahexyldecyl ascorbate · Ascorbic acid",
    definition:
      "Vitamin C is the morning antioxidant. The Precision Vitamin C serums use tetrahexyldecyl ascorbate, an oil-soluble form of vitamin C in a jojoba base, which is more stable than pure ascorbic acid and comfortable on most skin types.",
    does: [
      "Helps protect skin from the look of daily environmental stress",
      "Helps skin tone look more even and brighter",
      "Works alongside your SPF in the morning",
    ],
    start: "Use after cleansing, morning or evening, and wait 10 minutes before moisturiser. Introduce it over a week. Finish a bottle of 20% before moving to 30%.",
    careful: "Patch test first if your skin is reactive. Store away from heat and direct sun.",
    pairs: "Vitamin C by day and vitamin A by night is a classic pairing. Use one serum per application, never layered.",
    timeline: "Tone looks more even in 6 to 12 weeks of daily use.",
    products: ["precision-vitamin-c-20-serum", "precision-vitamin-c-30-serum", "precision-vitamin-c-20-gel-cream"],
    image: "/images/editorial/golden-hour.jpg",
  },
  {
    slug: "hyaluronic-acid",
    name: "Hyaluronic acid",
    aka: "Sodium hyaluronate",
    definition:
      "Hyaluronic acid is a humectant: it draws water into the surface of the skin and holds it there. Skin looks plumper and feels more comfortable straight away, which makes it the easy companion to every stronger active.",
    does: ["Hydrates and plumps the look of fine, dry lines", "Helps skin feel comfortable while using vitamin A", "Suits every skin type, including oily and sensitive"],
    start: "Use on its own after cleansing, once or twice a day, and wait 10 minutes before moisturiser. Vivanté serums are used one at a time, never layered.",
    careful: "Very few people react to it. In very dry air, always follow with a cream.",
    pairs: "Alternate it with your other serums rather than layering them.",
    timeline: "You feel it at once. Skin looks better hydrated within days.",
    products: ["precision-hyaluronic-acid-serum", "sublime-intensive-hydrating-cream", "resilience-rejuvenating-gel-cream"],
    image: "/images/editorial/texture-gel.jpg",
  },
  {
    slug: "niacinamide",
    name: "Niacinamide",
    aka: "Nicotinamide · Vitamin B3",
    definition:
      "Niacinamide, also listed as nicotinamide, is a form of vitamin B3. It is one of the most versatile actives: it helps support the skin barrier, helps skin look less shiny and helps tone look more even, and it is well tolerated by most skin.",
    does: ["Helps balance the look of oil and shine", "Supports a comfortable, resilient skin barrier", "Helps tone look more even"],
    start: "Found in several Vivanté creams and serums, so it is easy to use morning and evening.",
    careful: "Well tolerated. If you notice flushing, use it once a day.",
    pairs: "Pairs well with salicylic acid for oily skin, and with vitamin A.",
    timeline: "Shine and comfort improve in 4 to 8 weeks.",
    products: ["purify-oil-control-gel-cream", "precision-illuminating-serum", "precision-intensive-restoring-serum", "sublime-moisture-restoring-cream"],
  },
  {
    slug: "salicylic-acid",
    name: "Salicylic acid",
    aka: "BHA · Beta hydroxy acid",
    definition:
      "Salicylic acid is an oil-soluble exfoliant, so it can work inside the pore rather than only on the surface. It helps keep pores clear and skin feeling fresh, which is why it sits at the centre of the Purify range for oily and breakout-prone skin.",
    does: ["Helps keep pores clear", "Helps skin look less oily and congested", "Smooths the look of rough texture"],
    start: "Begin with the Purify Refining Cleanse (2% salicylic acid) once a day, then add the gel cream.",
    careful: "Not recommended during pregnancy without your doctor's advice. Can be drying: moisturise and wear SPF.",
    pairs: "Pairs with niacinamide. Use vitamin A on a different part of the routine if your skin is reactive.",
    timeline: "Skin feels clearer in 4 to 6 weeks.",
    products: ["purify-refining-cleanse", "purify-oil-control-gel-cream", "purify-regulating-spot-treatment"],
  },
  {
    slug: "aha",
    name: "Lactic and glycolic acid",
    aka: "AHAs · Alpha hydroxy acids",
    definition:
      "Alpha hydroxy acids loosen the dull surface layer so fresher skin shows through. Lactic acid is the gentler, more hydrating one; glycolic acid is smaller and works faster. Vivanté combines both in the Intensive Resurfacing Lotion, our once-a-week Sunday Reset.",
    does: ["Helps skin look smoother and brighter", "Helps fade the look of dark marks", "Helps your serums absorb into a fresher surface"],
    start: "Use the Intensive Resurfacing Lotion one evening a week. Skip vitamin A that night.",
    careful: "Tingling is normal; burning is not. Always wear SPF the next day and the days after.",
    pairs: "Follow with hyaluronic acid and a soothing cream.",
    timeline: "Skin looks brighter the next morning. Texture improves over 4 to 8 weeks.",
    products: ["intensive-resurfacing-lotion", "vivante-hydrating-cleanse"],
    image: "/images/editorial/texture-cream.jpg",
  },
  {
    slug: "antioxidants",
    name: "Antioxidants",
    aka: "Alpha lipoic acid · Glutathione · Green tea",
    definition:
      "Antioxidants help defend skin against the look of daily stress from sun, pollution and heat. The Precision Antioxidant Serum combines alpha lipoic acid, glutathione and green tea extract in a light, fast-absorbing base.",
    does: ["Helps protect against the look of environmental stress", "Helps skin look fresher and more radiant", "Supports your morning SPF"],
    start: "Use in the morning under moisturiser and SPF, or alternate with vitamin C.",
    careful: "Patch test if your skin is reactive.",
    pairs: "Pairs with SPF, hyaluronic acid and vitamin A at night.",
    timeline: "Radiance improves in 4 to 8 weeks.",
    products: ["precision-antioxidant-serum"],
  },
  {
    slug: "peptides",
    name: "Peptides",
    aka: "Signal peptides",
    definition:
      "Peptides are short chains of amino acids, the building blocks of skin proteins. In skincare they help skin look firmer and smoother. They are gentle, which makes them a good choice for the eye area and for skin that can't take much vitamin A.",
    does: ["Helps skin look firmer", "Softens the look of lines, including around the eyes", "Gentle enough for sensitive skin"],
    start: "Found in the Transform creams, the eye creams and the Illuminating Serum. Use morning and evening.",
    careful: "Very well tolerated.",
    pairs: "Pairs with everything.",
    timeline: "Firmness improves over 8 to 12 weeks.",
    products: ["transform-restoring-cream-stage-1", "transform-anti-ageing-eye-cream", "precision-illuminating-serum", "resilience-sensitive-eye-gel-cream"],
  },
  {
    slug: "spf-iron-oxides",
    name: "SPF and iron oxides",
    aka: "Broad-spectrum filters · Tinted mineral pigments",
    definition:
      "Sunscreen is the step that protects everything else you do. The Vivanté Tinted SPF combines broad-spectrum UV filters with iron oxides, the mineral pigments that give the tint. Seven shades, from Pearl to Tawny, are made to blend into South African skin.",
    does: ["Helps protect skin from UV, the main cause of visible ageing and dark marks", "Evens the look of tone with a sheer tint", "Replaces a separate base on most days"],
    start: "Apply generously every morning as the last step of your routine, and reapply when you are outdoors.",
    careful: "Use daily, all year, including on cloudy Highveld winter days.",
    pairs: "The essential partner to vitamin A, vitamin C and acids.",
    timeline: "Every day you wear it counts.",
    products: ["tinted-spf-pearl", "tinted-spf-creme", "tinted-spf-beige", "tinted-spf-honey", "tinted-spf-almond", "tinted-spf-taupe", "tinted-spf-tawny"],
  },
];
