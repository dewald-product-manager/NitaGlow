/*
  Nita's answer bank: the questions cosmeceutical skincare shoppers ask most,
  plus store questions. Nita matches what someone types to the closest
  question here, asks "Did you mean…?", and only shows the answer once they
  confirm. Keep answers cosmetic (how skin looks and feels), never medical.
  CONFIRM: Dr. Aniali to sign off every skincare answer before launch.

  - q:        the question as Nita shows it
  - also:     other ways people ask it (helps matching; add real phrasings from WhatsApp)
  - a:        the answer, 2–4 short sentences
  - products: slugs to show under the answer, with "Add to bag"
  - links:    pages to go deeper
*/

export type Faq = {
  id: string;
  topic: "Vitamin A" | "Vitamin C" | "Routines" | "Skin needs" | "Sun" | "Safety" | "Supplements" | "Orders";
  q: string;
  also: string[];
  a: string;
  products?: string[];
  links?: { href: string; label: string }[];
};

export const FAQS: Faq[] = [
  // Vitamin A
  {
    id: "start-vitamin-a",
    topic: "Vitamin A",
    q: "How do I start using vitamin A (retinol)?",
    also: ["how to use retinol", "first time retinol", "beginner retinol", "how often vitamin a", "introduce retinoid", "start retinol slowly"],
    a: "Start with the 3% strength: a pea-sized amount every third evening for two weeks, then every second evening, then more often once your skin feels comfortable. Use it at night only, follow with moisturiser, and wear SPF every morning.",
    products: ["precision-vitamin-a-3-serum", "precision-vitamin-a-3-gel-cream"],
    links: [{ href: "/actives", label: "Vitamin A explained" }],
  },
  {
    id: "purging",
    topic: "Vitamin A",
    q: "Is it normal for my skin to purge or flake on vitamin A?",
    also: ["purging", "breaking out after retinol", "skin peeling retinol", "flaky skin vitamin a", "retinol dryness", "worse before better", "breakouts new serum"],
    a: "Some dryness, flaking or a few extra breakouts in the first weeks can happen while skin adjusts. Use it less often and add a richer moisturiser. Burning, swelling or a rash is not purging: stop and message us.",
    products: ["sublime-soothing-barrier-cream", "precision-hyaluronic-acid-serum"],
  },
  {
    id: "step-up-strength",
    topic: "Vitamin A",
    q: "When should I move from 3% to 5% vitamin A?",
    also: ["upgrade retinol strength", "stronger retinol", "3 or 5 percent", "which vitamin a strength", "next strength vitamin a", "5% too strong"],
    a: "Finish at least one bottle of the 3% first, and only step up once you can use it most nights without dryness or redness. Stronger isn't always better: steady use matters more than strength.",
    products: ["precision-vitamin-a-5-serum", "precision-vitamin-a-5-gel-cream"],
  },
  {
    id: "serum-vs-gel-cream",
    topic: "Vitamin A",
    q: "What's the difference between the serum and the gel cream?",
    also: ["serum or gel cream", "gel cream vs serum", "which texture", "serum vs cream", "do i need serum and moisturiser"],
    a: "Serums are light and concentrated, and go on before moisturiser. Gel creams combine the active with light hydration, so they suit oily or combination skin, or anyone who wants one step instead of two.",
    links: [{ href: "/vivante-precision", label: "Compare the Precision range" }],
  },
  // Vitamin C
  {
    id: "vitamin-c-when",
    topic: "Vitamin C",
    q: "When should I apply vitamin C, morning or night?",
    also: ["vitamin c morning or evening", "how to use vitamin c", "vitamin c routine", "vit c am pm", "when vitamin c serum"],
    a: "Most people use vitamin C in the morning, after cleansing and before moisturiser and SPF. Introduce it once a day for the first week; a light tingle is normal. Wait about 10 minutes before your moisturiser.",
    products: ["precision-vitamin-c-20-serum", "precision-antioxidant-serum"],
  },
  {
    id: "vitamin-c-and-a",
    topic: "Vitamin C",
    q: "Can I use vitamin C and vitamin A together?",
    also: ["vitamin c with retinol", "mix vitamin c and retinol", "retinol and vitamin c same routine", "combine vitamin a c", "layer c and a"],
    a: "Yes, but not at the same time. The usual way is vitamin C in the morning and vitamin A in the evening, which is gentler on your skin and lets each work at its best.",
    products: ["precision-vitamin-c-20-serum", "precision-vitamin-a-3-serum"],
    links: [{ href: "/skin-concerns", label: "Build a full routine" }],
  },
  {
    id: "vitamin-c-colour",
    topic: "Vitamin C",
    q: "My vitamin C serum changed colour. Is it still okay?",
    also: ["vitamin c turned orange", "serum darker", "vitamin c oxidised", "serum went brown", "vitamin c gone off"],
    a: "Vitamin C can darken as it oxidises, which may make it less effective. Keep the cap closed and store it away from heat and sunlight. If yours has changed noticeably, send us a photo on WhatsApp and we'll check it.",
  },
  {
    id: "20-vs-30",
    topic: "Vitamin C",
    q: "Should I choose the 20% or 30% vitamin C?",
    also: ["vitamin c 20 or 30", "which vitamin c strength", "strongest vitamin c", "30 percent too strong"],
    a: "Start with 20%. Once you've used a full bottle comfortably, you can move to 30% if you want a stronger serum.",
    products: ["precision-vitamin-c-20-serum", "precision-vitamin-c-30-serum"],
  },
  // Routines
  {
    id: "layering-order",
    topic: "Routines",
    q: "In what order should I apply my products?",
    also: ["layering order", "skincare order", "what goes first", "serum before moisturiser", "routine steps", "how to layer"],
    a: "Thinnest to thickest: cleanse, then serum, eye cream, moisturiser, and SPF last in the morning. Give active serums about 10 minutes before the next layer.",
    links: [{ href: "/skin-concerns", label: "See a routine for your skin" }],
  },
  {
    id: "how-many-products",
    topic: "Routines",
    q: "How many products do I actually need?",
    also: ["minimum routine", "simple routine", "basic skincare", "too many products", "where do i start skincare"],
    a: "A good routine can be three steps: a cleanser, a moisturiser and SPF every morning. Add one active at a time, a few weeks apart, so you can see how your skin responds.",
    products: ["vivante-hydrating-cleanse", "sublime-moisture-restoring-cream", "tinted-spf-beige"],
  },
  {
    id: "results-time",
    topic: "Routines",
    q: "How long until I see results?",
    also: ["when will it work", "how long results", "how many weeks", "not seeing results", "time to see difference"],
    a: "Hydration can feel better within days. Changes in tone and texture usually take 8 to 12 weeks of steady use, and vitamin A often closer to three months. Take a photo in the same light every few weeks to compare.",
  },
  {
    id: "acids-with-retinol",
    topic: "Routines",
    q: "Can I use exfoliating acids with vitamin A?",
    also: ["aha with retinol", "salicylic and retinol", "glycolic with vitamin a", "exfoliate on retinol", "bha retinol together", "resurfacing lotion with retinol"],
    a: "Using strong exfoliants on the same night as vitamin A can be too much. Alternate nights, and keep the Intensive Resurfacing Lotion to its own evening. If you use a prescription product, follow your doctor's advice.",
    products: ["intensive-resurfacing-lotion"],
  },
  {
    id: "cleanser-choice",
    topic: "Routines",
    q: "Which cleanser is right for my skin?",
    also: ["best cleanser", "face wash oily skin", "cleanser for dry skin", "foaming or hydrating", "which face wash"],
    a: "Oily or breakout-prone skin usually prefers the Foaming Cleanse or Purify Refining Cleanse. Dry, sensitive or mature skin is happier with the Hydrating Cleanse. Use it morning and evening with lukewarm water.",
    products: ["vivante-foaming-cleanse", "vivante-hydrating-cleanse", "purify-refining-cleanse"],
    links: [{ href: "/vivante-cleansers", label: "Compare cleansers" }],
  },
  // Skin needs
  {
    id: "breakouts",
    topic: "Skin needs",
    q: "What helps with breakouts and oily skin?",
    also: ["acne products", "pimples", "oily skin", "blemishes", "spots", "breakout routine", "large pores"],
    a: "The Purify range is made for oily, breakout-prone skin: a refining cleanser, an oil-control gel cream and a spot treatment. For persistent or painful breakouts, see a doctor or dermatologist.",
    products: ["purify-refining-cleanse", "purify-oil-control-gel-cream", "purify-regulating-spot-treatment"],
    links: [{ href: "/vivante-purify", label: "The Purify range" }],
  },
  {
    id: "pigmentation",
    topic: "Skin needs",
    q: "What helps with dark marks and uneven skin tone?",
    also: ["pigmentation", "dark spots", "melasma", "uneven tone", "brighten skin", "sun spots", "dark marks after pimples"],
    a: "Vitamin C, the Illuminating Serum and steady vitamin A use help even the look of tone over a few months. Daily SPF matters most: without it marks come back. Ask a professional about any mark that changes.",
    products: ["precision-illuminating-serum", "precision-vitamin-c-20-serum", "radiance-illuminating-night-cream"],
    links: [{ href: "/skin-concerns", label: "Pigmentation routine" }],
  },
  {
    id: "sensitive-start",
    topic: "Skin needs",
    q: "I have sensitive skin. What should I start with?",
    also: ["sensitive skin", "redness", "skin reacts to everything", "gentle products", "reactive skin", "barrier damaged"],
    a: "Start with barrier-friendly basics: the Hydrating Cleanse, the Resilience gel cream or Sublime Soothing Barrier Cream, and SPF. Add actives slowly, one at a time, and patch test first.",
    products: ["resilience-rejuvenating-gel-cream", "sublime-soothing-barrier-cream", "vivante-hydrating-cleanse"],
    links: [{ href: "/vivante-resilience", label: "The Resilience range" }],
  },
  {
    id: "lines",
    topic: "Skin needs",
    q: "What helps with fine lines and wrinkles?",
    also: ["anti ageing", "anti aging", "wrinkles", "fine lines", "firming", "mature skin", "loss of elasticity"],
    a: "Vitamin A is the most proven ingredient for the look of fine lines, with hydration and daily SPF alongside it. The Transform range is made for mature skin.",
    products: ["precision-vitamin-a-3-serum", "transform-restoring-cream-stage-1", "precision-hyaluronic-acid-serum"],
    links: [{ href: "/vivante-transform", label: "The Transform range" }],
  },
  {
    id: "dry-skin",
    topic: "Skin needs",
    q: "My skin feels dry and tight. What should I use?",
    also: ["dry skin", "dehydrated skin", "tight skin", "flaky skin", "need moisture", "hyaluronic acid"],
    a: "Pair a hydrating serum such as hyaluronic acid with a richer cream from the Sublime range. Apply the serum to slightly damp skin, then seal it in with moisturiser.",
    products: ["precision-hyaluronic-acid-serum", "sublime-intensive-hydrating-cream", "sublime-moisture-restoring-cream"],
    links: [{ href: "/vivante-sublime", label: "The Sublime range" }],
  },
  {
    id: "eye-cream",
    topic: "Skin needs",
    q: "Which eye cream should I choose?",
    also: ["dark circles", "puffy eyes", "eye wrinkles", "under eye", "crows feet", "best eye cream", "dry skin under eyes", "dry around my eyes", "something for my eyes"],
    a: "Choose by need: Sublime Hydrating Eye Cream for dryness, Resilience Sensitive Eye Gel Cream for delicate skin, and Transform Anti-Ageing Eye Cream for lines. Pat it gently along the eye bone, not on the lids.",
    products: ["sublime-hydrating-eye-cream", "resilience-sensitive-eye-gel-cream", "transform-anti-ageing-eye-cream"],
  },
  // Sun
  {
    id: "spf-daily",
    topic: "Sun",
    q: "Do I need sunscreen every day, even indoors?",
    also: ["spf every day", "sunscreen winter", "sunscreen indoors", "do i need spf", "sun protection daily"],
    a: "Yes. Daylight reaches you through windows and on cloudy days, and vitamin A and exfoliating acids make skin more sensitive to sun. Apply SPF every morning as your last step and reapply when you're outdoors.",
    products: ["tinted-spf-beige"],
    links: [{ href: "/vivante-tinted-spf", label: "Find your Tinted SPF shade" }],
  },
  {
    id: "spf-shade",
    topic: "Sun",
    q: "How do I choose my Tinted SPF shade?",
    also: ["which shade", "tinted spf colour", "shade match", "foundation shade", "tinted sunscreen colour"],
    a: "If you're reordering, match the name on your current tube. If you're new, compare the swatches on the Tinted SPF page in daylight, or WhatsApp us a photo in natural light and we'll suggest a shade.",
    links: [{ href: "/vivante-tinted-spf", label: "See all seven shades" }],
  },
  // Safety
  {
    id: "pregnancy",
    topic: "Safety",
    q: "Which products are safe while pregnant or breastfeeding?",
    also: ["pregnant", "pregnancy safe", "breastfeeding", "retinol pregnancy", "salicylic pregnancy", "safe for pregnancy", "nursing"],
    a: "Leave out vitamin A (retinoids) and salicylic acid products while pregnant or breastfeeding, and check with your doctor before starting any active product or supplement. Each product page lists its cautions.",
    links: [{ href: "/skin-concerns", label: "Routines" }],
  },
  {
    id: "patch-test",
    topic: "Safety",
    q: "How do I patch test a new product?",
    also: ["patch test", "test for allergy", "try on small area", "allergic reaction test"],
    a: "Apply a little behind your ear or on your inner arm once a day for a few days. If you get redness, itching or swelling, don't use it on your face.",
  },
  {
    id: "reaction",
    topic: "Safety",
    q: "My skin reacted to a product. What should I do?",
    also: ["skin burning", "rash", "red after serum", "allergic reaction", "irritation", "stinging skin"],
    a: "Stop using the product, rinse with cool water and use only a plain, gentle moisturiser. For swelling, blistering or anything severe, see a doctor. Then WhatsApp us a photo: we'll help you adjust your routine.",
    links: [{ href: "/returns", label: "Returns and reactions" }],
  },
  // Supplements
  {
    id: "supplements-safe",
    topic: "Supplements",
    q: "Can I take the Vitality supplements with medication?",
    also: ["supplements safe", "supplement with medicine", "vitality supplements pregnancy", "side effects supplements", "can i take supplements"],
    a: "Supplements don't replace a balanced diet. If you're pregnant, breastfeeding, on medication or have a medical condition, check with your doctor or pharmacist before you start. Each label lists its own cautions.",
    links: [{ href: "/supplements", label: "Vitality supplements" }],
  },
  {
    id: "collagen",
    topic: "Supplements",
    q: "How do I take the collagen powder?",
    also: ["collagen", "hydrolysed collagen", "how much collagen", "collagen drink"],
    a: "One scoop a day, stirred into a hot (not boiling) drink until it dissolves.",
    products: ["vivante-collagen"],
  },
  // Orders
  {
    id: "delivery-time",
    topic: "Orders",
    q: "How long does delivery take and what does it cost?",
    also: ["delivery", "shipping cost", "how long shipping", "when will my order arrive", "courier", "delivery fee"],
    a: "To your door with The Courier Guy in 2 to 4 business days, express overnight to main centres, or collect from a Pudo locker or Pargo point. Orders placed before 12:00 on a business day leave the same day.",
    links: [{ href: "/shipping-details", label: "Delivery options and prices" }],
  },
  {
    id: "pickup-points",
    topic: "Orders",
    q: "Can I collect from a Pudo locker or Pargo point?",
    also: ["pudo", "pargo", "locker", "collect", "pickup point", "click and collect"],
    a: "Yes. Choose Pudo locker or Pargo point at checkout and pick the one nearest you. We SMS you a code when your parcel is ready to collect.",
    links: [{ href: "/shipping-details", label: "Delivery options" }],
  },
  {
    id: "track",
    topic: "Orders",
    q: "How do I track my order?",
    also: ["track order", "where is my order", "tracking number", "order status", "parcel late"],
    a: "Enter your order number (it starts with NG-) on the delivery page. You'll also get an SMS from the courier with a tracking link once your parcel leaves us.",
    links: [{ href: "/shipping-details", label: "Track an order" }],
  },
  {
    id: "instalments",
    topic: "Orders",
    q: "Can I pay in instalments?",
    also: ["payjustnow", "payflex", "pay later", "instalments", "installments", "buy now pay later", "split payment", "pay monthly"],
    a: "Yes. PayJustNow splits your order into 3 interest-free payments: one today, then two more over the next two months. Payflex splits it into 4 payments over 6 weeks. Choose either at checkout.",
    links: [{ href: "/checkout", label: "Go to checkout" }],
  },
  {
    id: "payment-methods",
    topic: "Orders",
    q: "How can I pay?",
    also: ["payment methods", "pay by card", "instant eft", "snapscan", "apple pay", "capitec pay", "bank transfer"],
    a: "By card, Instant EFT, Capitec Pay, Apple Pay, Samsung Pay, SnapScan or Zapper through PayFast; in instalments with PayJustNow or Payflex; or by direct bank transfer.",
  },
  {
    id: "returns",
    topic: "Orders",
    q: "Can I return a product?",
    also: ["return", "refund", "exchange", "wrong item", "damaged parcel", "changed my mind"],
    a: "Unopened products can be returned, and we replace or refund anything that arrives damaged or wrong. Message us your order number before sending anything back.",
    links: [{ href: "/returns", label: "Returns and refunds" }],
  },
  {
    id: "authentic",
    topic: "Orders",
    q: "Are your products genuine Vivanté?",
    also: ["authentic", "genuine", "original vivante", "fake", "official stockist"],
    a: "Yes. Every product comes from Vivanté's official South African supply, chosen by Dr. Aniali, and is stored and shipped by us.",
    links: [{ href: "/about", label: "Our story" }],
  },
];
