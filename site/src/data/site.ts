// Business details and editorial copy carried over from nitaglow.co.za.

export const SITE = {
  name: "NitaGlow",
  tagline: "A Vivanté distributor",
  url: "https://nitaglow.co.za",
  email: "info@nitaglow.co.za",
  phone: "+27 71 638 0885",
  phoneHref: "tel:+27716380885",
  whatsapp: "https://wa.me/27716380885",
  currency: "ZAR",
};

export const ABOUT = {
  intro: "NitaGlow is a proud distributor of Vivanté Cosmeceutical Products and Vitality Supplements.",
  paragraphs: [
    "Vivanté is a cosmeceutical range that can be customised to suit young, mature, as well as problematic skin types. It contains only medically researched ingredients, expertly combined to offer extensive benefits.",
    "The Vivanté range has been carefully developed to offer focused care to specific skin concerns. Vivanté homecare regimes contain specially selected ingredients to obtain excellent results with a few targeted products. Detailed instructions ensure the correct use of these medically researched ingredients to provide optimal results in the shortest space of time.",
    "Vivanté Vitality offers targeted solutions to daily concerns, such as stress, insomnia, ageing, constipation, irritable bowel syndrome, leaking gut, insulin resistance, weight gain and problematic skin.",
  ],
};

export const FOUNDER = {
  name: "Dr. Aniali",
  title: "The face behind Vivanté",
  image: "/images/site/dr-aniali.jpg",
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
      "I was told about Dr Aniali by a friend and decided to consult her as I struggled to lose weight. Dr Aniali started me on the Weight Loss and Sleep regimen after a comprehensive consultation. I could feel an immediate change in my energy levels. I consistently lost weight, a total of 10kg over a 6-month period, and dropped nearly two dress sizes.",
    name: "Nelia Maritz",
    role: "Client",
    product: "vivante-weight-loss",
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
  { href: "/shop", label: "Shop all" },
  { href: "/vivante-precision", label: "Precision" },
  { href: "/skin-concerns", label: "Skin concerns" },
  { href: "/supplements", label: "Supplements" },
  { href: "/about", label: "About" },
];

export const SHIPPING = {
  // The live store has no shipping rates configured; orders are confirmed
  // with the customer. Set real rates here once agreed.
  methods: [
    { id: "courier", label: "Courier delivery", detail: "Door-to-door anywhere in South Africa. We confirm the delivery date once your order is placed.", price: 0 },
  ],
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
  { id: "payfast", label: "Card or Instant EFT", detail: "Pay securely with PayFast. You'll be taken to PayFast to finish paying." },
  { id: "eft", label: "Direct bank transfer", detail: "We'll email our banking details. Use your order number as the payment reference; your order ships once payment clears." },
] as const;
