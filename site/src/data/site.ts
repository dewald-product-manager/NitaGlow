// Business details and editorial copy carried over from nitaglow.co.za.

export const SITE = {
  name: "Nita Glow",
  tagline: "Skincare that fits you.",
  url: "https://nitaglow.co.za",
  email: "info@nitaglow.co.za",
  phone: "+27 71 638 0885",
  phoneHref: "tel:+27716380885",
  whatsapp: "https://wa.me/27716380885",
  currency: "ZAR",
};

export const ABOUT = {
  intro: "Nita Glow is a proud distributor of Vivanté Cosmeceutical Products and Vitality Supplements.",
  paragraphs: [
    "Vivanté is a cosmeceutical range that can be customised to suit young, mature, as well as problematic skin types. It contains only medically researched ingredients, expertly combined to offer extensive benefits.",
    "The Vivanté range has been carefully developed to offer focused care to specific skin concerns. Vivanté homecare regimes contain specially selected ingredients to obtain excellent results with a few targeted products. Detailed instructions ensure the correct use of these medically researched ingredients to provide optimal results in the shortest space of time.",
    // Compliance: supplement copy avoids disease claims (SAHPRA). Original
    // listed conditions such as IBS and insulin resistance.
    "Vivanté Vitality is a range of daily supplements to support everyday wellbeing: restful sleep, a calmer mind, gut comfort, collagen and vitamin C, alongside your skincare.",
  ],
};

export const FOUNDER = {
  name: "Dr. Aniali",
  title: "The face behind Vivanté",
  image: "/studio/portraits/dr-aniali-atelier.webp",
  paragraphs: [
    "Dr. Aniali has been a dedicated professional in the field of medical aesthetics since 2004. Her passion for skin rejuvenation has been a driving force throughout her career, leading her to earn certifications in a wide range of cosmeceutical skincare products.",
    "Drawing on her extensive knowledge and years of experience in prescribing cosmeceuticals, she curated the Vivanté skincare range: a meticulously crafted collection of ingredients, selected for their proven effectiveness in skin rejuvenation.",
  ],
};

export type Testimonial = { quote: string; name: string; role: string; product?: string };

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I just want to thank you for your amazing product called Vivanté Sleep. I've been using it regularly for the past couple of months and it does wonders when you have trouble sleeping. I am able to sleep through the night and wake up refreshed and well rested without any of the side effects of sleeping tablets. It works within an hour of taking it, every time I take it. Truly a product that I would recommend.",
    name: "Erika Viljoen",
    role: "Client",
    product: "vivante-sleep",
  },
  {
    quote:
      "I absolutely love the Vivanté range. Its broad spectrum of products satisfies all skin types from dry, sensitive skin to oily or inflamed skin. As a person with problematic skin, I can honestly say there's nothing better than applying a Vivanté product to my skin. My skin craves the vitamins. In my journey with Vivanté I watched my skin improve exponentially. Vivanté definitely improved my confidence, and I would definitely recommend these products to anyone.",
    name: "Amelia",
    role: "Vivanté ambassador",
  },
  {
    quote:
      "Vivanté is a product range that changed my life. I grew up with skin problems, which I was never able to solve until I was introduced to Vivanté. I started using it as part of my daily routine and the change seemed too good to be true. There was consistency of a flawless skin tone and a natural glow. I'm really impressed. Thank you, Vivanté.",
    name: "Rejoice Zandile",
    role: "Vivanté brand ambassador",
  },
  {
    quote:
      "It is wonderful to be associated with Vivanté, a unique and proudly top-quality South African product range. Its name implies energy or liveliness and this range is an affordable elixir of youth. As a stage performer, singer, songwriter and actress with a particularly busy lifestyle, this is my product of choice. It gives me confidence from airport to stage. It is timeless.",
    name: "Helena Hettema",
    role: "Vivanté ambassador",
  },
];

export const NAV = [
  { href: "/skin-concerns", label: "Find your routine" },
  { href: "/actives", label: "The Actives" },
  { href: "/supplements", label: "Vitality" },
  { href: "/about", label: "Considered skin" },
];

/*
  Brand platform (see docs/research/world-class-design-direction.md).
  Nita Glow is the house, Vivanté the product brand, Dr. Aniali the authority.
*/
export const BRAND = {
  essence: "Considered skin",
  tagline: "Skincare that fits you.",
  /** Footer sign-off from the Studio Edit. */
  signoff: "Skincare & vitality, thoughtfully presented.",
  manifesto: [
    "We don't believe in miracles. We believe in vitamin C in the morning, vitamin A at night, and sunscreen every single day.",
    "We believe skin changes slowly, and that's fine.",
    "We believe every South African skin tone deserves to be the first one considered, not the last.",
    "We believe you should know what's in the bottle, and why.",
    "Start low. Go slow. Wear your SPF.",
  ],
  beliefs: [
    { title: "Skin is a practice, not a purchase.", body: "Results come from a routine you keep, patience and daily sun protection. Not from one product." },
    { title: "Every tone is the default.", body: "Seven tinted SPF shades, from Pearl to Tawny, is where we start. Not an afterthought." },
    { title: "Say less, mean all of it.", body: "We name the active, say what it does and tell you how long it takes." },
    { title: "Start low, go slow.", body: "We'd rather you step up next month than irritate your skin today." },
    { title: "Advice before the sale.", body: "Ask us first, on WhatsApp. That's free and always will be." },
  ],
};

export const VITALITY_DISCLAIMER =
  "Vivanté Vitality products are food supplements. They are not intended to diagnose, treat, cure or prevent any disease, and have not been evaluated by SAHPRA. Speak to your doctor before use if you are pregnant, breastfeeding, taking medication or have a medical condition.";

/** Unsplash photography used on the site. Unsplash licence requires credit. */
export const PHOTO_CREDITS = [
  { file: "portrait-profile.jpg", by: "Jessica Felicio", url: "https://unsplash.com/photos/QS9ZX5UnS14" },
  { file: "golden-hour.jpg", by: "Alef Morais", url: "https://unsplash.com/photos/U141ch0kf7w" },
  { file: "ritual-bathroom.jpg", by: "Christian Agbede", url: "https://unsplash.com/photos/DifUB5wLJxQ" },
  { file: "serum-hand.jpg", by: "Denley Photography", url: "https://unsplash.com/photos/4NwEO33xkRA" },
  { file: "texture-gel.jpg", by: "ibnu ihza", url: "https://unsplash.com/photos/GeG4U-lAF10" },
  { file: "texture-cream.jpg", by: "Kelsey Curtis", url: "https://unsplash.com/photos/kD9qprR6HBI" },
  { file: "portrait-warm.jpg", by: "Andriyko Podilnyk", url: "https://unsplash.com/photos/IU-qCwVJuR4" },
  { file: "portrait-closeup.jpg", by: "Good Faces", url: "https://unsplash.com/photos/_AYy-9OqT5o" },
];

export const SHIPPING = {
  // CONFIRM before launch: rates and transit times are placeholders until the
  // live quotes come through Bob Go / The Courier Guy, Pudo and Pargo.
  // kind "point" = the shopper collects from a locker or pickup point and
  // chooses it at checkout (see src/components/pickup-picker.tsx).
  methods: [
    { id: "door", kind: "door", carrier: "The Courier Guy", label: "Delivered to your door", detail: "The Courier Guy, anywhere in South Africa. They SMS you on delivery day.", price: 8500, days: [2, 4] as [number, number] },
    { id: "express", kind: "door", carrier: "The Courier Guy", label: "Express to your door", detail: "Overnight to main centres. Order before 12:00 on a business day.", price: 12500, days: [1, 2] as [number, number] },
    { id: "pudo", kind: "point", carrier: "Pudo", label: "Pudo locker", detail: "Collect from a 24/7 Pudo locker near you with the code we SMS you.", price: 6000, days: [2, 4] as [number, number] },
    { id: "pargo", kind: "point", carrier: "Pargo", label: "Pargo pickup point", detail: "Collect from a Pargo point in a store near you. We SMS you when it's ready.", price: 6500, days: [3, 5] as [number, number] },
  ] as { id: string; kind: "door" | "point"; carrier: string; label: string; detail: string; price: number; days: [number, number] }[],
  provinces: [
    ["EC", "Eastern Cape"],
    ["FS", "Free State"],
    ["GP", "Gauteng"],
    ["KZN", "KwaZulu-Natal"],
    ["LP", "Limpopo"],
    ["MP", "Mpumalanga"],
    ["NC", "Northern Cape"],
    ["NW", "North West"],
    ["WC", "Western Cape"],
  ] as const,
};

export const PAYMENT_METHODS = [
  { id: "payfast", label: "Card, Instant EFT or wallet", detail: "Visa, Mastercard, Instant EFT, Capitec Pay, Apple Pay, Samsung Pay, SnapScan and Zapper, through PayFast." },
  { id: "payjustnow", label: "PayJustNow: 3 interest-free payments", detail: "Pay a third today and the rest over the next two months. No interest when you pay on time." },
  { id: "payflex", label: "Payflex: 4 payments over 6 weeks", detail: "Interest-free. Choose Payflex on PayFast's page to finish." },
  { id: "eft", label: "Direct bank transfer", detail: "We'll email our banking details. Use your order number as the reference; your order ships once payment clears." },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]["id"];

/** PayJustNow splits the total into 3 equal payments; any cents go on the first. */
export function instalments(totalCents: number, n = 3) {
  const each = Math.floor(totalCents / n);
  return { first: totalCents - each * (n - 1), each, n };
}
