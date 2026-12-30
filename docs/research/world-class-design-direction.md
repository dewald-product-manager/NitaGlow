# NitaGlow: World-Class Design, Brand and Build Direction

*Research date: December 2026. Written for the build team (Next.js App Router, Tailwind v4). It follows on from [`sa-beauty-ecommerce-strategy.md`](./sa-beauty-ecommerce-strategy.md) and doesn't repeat its market, compliance or pricing research. Where they overlap, the strategy report decides on positioning, claims and pricing. This document decides on design, UX, brand expression and SEO build.*

**Conventions**
- Every factual claim links to its source. **[Judgement]** marks a design recommendation that comes from synthesis rather than a single source.
- Vendor statistics (Shopify, PowerReviews, Yotpo and others) are labelled as vendor data. They point in a direction. They don't prove a cause.
- Compliance comes first. No "medical-grade", no "treats/cures/heals", no "lightening/whitening/brightening of skin tone", no "clinically proven" without a study, and supplements make low-risk claims only (strategy report §2.3–2.4).

---

## Contents
1. Why Shopify-style stores convert: the patterns and the benchmarks
2. Mobile-first beauty e-commerce for South Africa
3. The best skincare and cosmeceutical sites, and what to borrow
4. The psychology of great design and brand presence
5. Brand identity: NitaGlow
6. SEO and answer-engine visibility
7. Final build spec
8. Sources

---

## 1. Why Shopify-style stores convert

Shopify's conversion edge isn't magic. It comes from **conventions that have been tested at huge scale and repeated by thousands of themes**: a predictable product page, a cart that never takes you off the page, a checkout with very few fields, and accelerated payment. Because shoppers have met these patterns on so many stores, they work with almost no thought (Jakob's law). A custom Next.js build should **copy the conventions and put its creativity into the brand layer**, not into reinventing commerce mechanics. **[Judgement]**

### 1.1 Benchmarks worth knowing

| Area | Benchmark | Source |
|---|---|---|
| Cart abandonment | Average documented rate **70.22%** (50 studies, 2006–2025) | [Baymard](https://baymard.com/blog/cart-abandonment-rate) |
| Top abandonment cause | Extra costs (shipping, fees) shown late: **~40%+** of abandoners | [Baymard reasons](https://baymard.com/blog/cart-abandonment-rate) |
| Checkout length | Average US checkout shows **23.48 form elements** (14.88 fields). Ideal: **12–14 elements (7–8 fields)** | [Baymard checkout benchmark](https://baymard.com/research-articles/ecommerce-checkout-usability-report-and-benchmark) |
| Product page quality | Up to **62%** of leading sites have "mediocre or worse" product page UX. The "buy section" is among the weakest areas | [Baymard PDP 2025](https://baymard.com/blog/current-state-ecommerce-product-page-ux) |
| Product lists | **Two-thirds** of sites are mediocre or worse. **78%** of mobile sites are poor to mediocre | [Baymard product lists](https://baymard.com/research-articles/current-state-product-list-and-filtering) |
| Site search | **58%** of mobile sites are mediocre or worse. Autocomplete is on 80% of sites, but only 19% do it well | [Baymard search 2026](https://baymard.com/research/ecommerce-search) |
| Speed | 0.1s faster mobile site → **+8.4% retail conversions, +9.2% AOV**. Biggest lift is product page → add-to-basket (+9.1%) | [Deloitte/Google, *Milliseconds Make Millions*](https://web.dev/case-studies/milliseconds-make-millions) |
| Core Web Vitals | Rakuten 24 A/B test: **+33% conversion, +53% revenue per visitor** after Core Web Vitals work | [web.dev Rakuten case](https://web.dev/case-studies/rakuten) |
| Accelerated checkout | Shop Pay's presence is associated with about **+5% lower-funnel conversion**, "up to 50%" in the best case vs guest checkout (vendor data) | [Shopify](https://www.shopify.com/enterprise/blog/shopify-checkout) |
| Reviews | 0→5 reviews lifts purchase likelihood by about **270%** | [Spiegel Research Center](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales) |
| Beauty UGC | 97% of beauty shoppers look for customer photos and videos at least sometimes. Visitors who interact with UGC visuals convert about **+104%** (vendor data, correlational) | [PowerReviews](https://powerreviews.com/?p=29452) |

### 1.2 The patterns (what Shopify's Dawn/Horizon themes ship by default, and why)

Shopify's current reference theme, Horizon, ships with a **slide-out cart drawer**, **quick add on product cards** and a **sticky add-to-cart bar that appears once the main form scrolls away**, which is on by default ([Horizon theme listing](https://themes.shopify.com/themes/horizon); [Horizon product page docs mirror](https://www.mintlify.com/Shopify/horizon/features/product-pages)). These are the defaults because they remove a page load at the highest-intent moment.

**Product page anatomy (convention, top to bottom on mobile)**
1. Gallery: swipeable, edge-to-edge, with dot or segmented indicators. On mobile, users "almost universally" swipe, and use dots only as a fallback. They also keep swiping past the last image, so the gallery must stop clearly or loop ([Baymard gestures](https://baymard.com/blog/mobile-image-gestures); [Baymard mobile thumbnails](https://baymard.com/guidelines/2884-thumbnails-in-image-galleries-on-mobile)). On desktop, show every thumbnail: 83% of test users struggled to find thumbnails that were truncated ([Baymard](https://baymard.com/blog/truncating-product-gallery-thumbnails)).
2. Title + function line + star summary (anchor link to reviews).
3. Price + size + price-per-day + BNPL line.
4. Variant selector (SPF shade swatches).
5. Primary CTA + accelerated payment, with delivery promise and free-shipping threshold directly under it.
6. Three to four "what it does" bullets.
7. Accordions: How to use · Key actives · Full ingredients (INCI) · Who it's for / avoid if · Delivery and returns.
8. "Complete the routine" cross-sell.
9. Reviews, filterable.
10. Education block and FAQ.

**Cart**
- Drawer, not page, for adding. Keep a full `/cart` route for deep links and accessibility.
- Free-shipping progress that **states the remaining amount** ("R185 to free delivery"). Baymard recommends that free-shipping messaging change once items are in the cart ([Baymard](https://baymard.com/blog/avoid-banners-only-free-shipping)).
- Show delivery cost estimates **before** checkout, because late extra costs are the number one abandonment cause.
- One relevant cross-sell, not a carousel of ten.

**Checkout**
- Guest checkout by default, with the account offered after purchase.
- Aim for 7–8 fields: email, name, phone (for the courier), address with autocomplete, delivery method (courier / PAXI / Pargo pickup point), then pay.
- Payment logos and BNPL visible **before** the redirect to PayFast. Keep the PayFast hand-off on a branded interstitial ("Taking you to PayFast's secure page…").
- No account wall, no coupon field shouting at the top. Collapse it behind "Have a code?".

**Collection pages**
- Filters on the facts that matter to this catalogue: **concern, skin type, active, range, step (cleanse/treat/moisturise/protect), price**. Allow multiple selections (14% of sites don't), and show the applied filters as removable chips ([Baymard](https://baymard.com/research-articles/current-state-product-list-and-filtering)).
- Product cards: image, range colour index, function line, price, rating, quick add (shade chooser for SPF).

**Search**
- Instant overlay with autocomplete that handles concerns ("pigmentation"), actives ("retinol" → Vitamin A, "niacinamide" → Purify gel cream, which uses nicotinamide) and misspellings ("hyaluronic", "hyleronic"). 69% of sites fail on misspellings ([Baymard](https://baymard.com/research/ecommerce-search)).
- Empty state: suggested concerns and the routine finder, never a dead end.

---

## 2. Mobile-first beauty e-commerce for South Africa

The strategy report found that smartphones drive about 58% of SA online-shopping activity, and 96% of surveyed shoppers use a phone to shop (§1.2). Data is expensive. So **mobile is the primary design surface and desktop is the enhancement**.

### 2.1 Thumb zones and reach
- Hoober's observation of 1,300+ users found **49% use one hand**, 36% cradle the phone, and 15% use two thumbs. Users also change grip often ([Smashing Magazine summary](https://smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users)).
- Touch targets should be **≥ 44×44 px** (about 9–10 mm; [Microsoft Research](https://www.microsoft.com/en-us/research/?p=155150)). Keep at least 8 px between them.
- **Put commerce actions in the bottom third.** Use a sticky add-to-cart bar, a cart drawer that opens from the bottom on mobile, filter and sort buttons in a sticky bottom pill on collection pages, and WhatsApp as a small floating button bottom-left (bottom-right belongs to add-to-cart).
- The header stays minimal: menu · logo · search · cart. Don't use a bottom tab bar on a store with fewer than about 50 SKUs. A sticky contextual bottom CTA does the same job without the visual weight. **[Judgement]**

### 2.2 Performance budget (data-light SA)
| Metric | Target (p75 mobile, field data) | Why |
|---|---|---|
| LCP | **≤ 2.0 s** (Google "good" is ≤ 2.5 s) | Only 48% of mobile sites pass all Core Web Vitals ([Web Almanac via Shoplift](https://www.shoplift.ai/post/core-web-vitals-shopify-optimization)). Beat that comfortably |
| INP | **≤ 150 ms** (good ≤ 200 ms) | Shopify data links lower INP to higher conversion ([Shopify](https://shopify.com/enterprise/blog/store-speed-conversion)) |
| CLS | **≤ 0.05** (good ≤ 0.1) | Image boxes with fixed aspect ratios, font fallback metrics |
| JS shipped per route | **≤ 120 KB gz** first-load | Server Components by default. Client islands only for cart, gallery and finder |
| Homepage weight | **≤ 900 KB** on first view | Data cost |
| Hero image | AVIF/WebP, ≤ 120 KB at 750w, `priority`, `sizes` set | LCP element |
| Fonts | 2 families, variable, subset Latin, `display: swap`, preload 1 file each | Fraunces + Instrument Sans |
| Video | None above the fold on mobile. Poster images only, play on tap | Data cost |

Practical rules: `next/image` with explicit `sizes`. Lazy-load everything below the first viewport. No carousel autoplay. Respect `Save-Data` (serve the low-res variant and skip decorative motion). Prefer CSS transitions over JS animation libraries. Load the reviews widget on interaction or when it scrolls into view.

### 2.3 Mobile checkout
- `inputmode` and `autocomplete` on every field (`email`, `tel`, `postal-code`, `address-line1`). Use a single-column form.
- Courier vs pickup point as two big cards, with price and ETA on each. The strategy report says 80% abandon if their preferred delivery option is missing (§1.4).
- Show the order summary in a collapsible bar at the top with the total always visible.
- Make the error state clear and fixable inline. Validate when the user leaves a field, not on every keystroke.

---

## 3. The best skincare and cosmeceutical sites, and what to borrow

The analysis comes from public site reviews, trade coverage and the brands' own pages. Where design detail is from third-party teardowns, it is labelled.

| Brand | What makes it distinctive | Borrow for NitaGlow |
|---|---|---|
| **Aesop** | Restrained, sans-led type with a serif wordmark. Amber, black and cream palette. Long, unhurried, literary product copy. "Pages feel like rooms". Library of culture content ([font analysis](https://fontalternatives.com/inspiration/aesop-suisse/); [Brand Atelier](https://thebrandatelier.transistor.fm/episodes/aesop-and-the-architecture-of-brand); [Work & Co](https://work.co/clients/aesop)) | **Tone and pacing.** Full-sentence copy, a generous measure, product descriptions that read like a considered note. One editorial "room" per section |
| **SkinCeuticals** | Science authority. Online services hub with 1:1 online consultation, a Routine Finder and an Antioxidant Finder; the US site adds a "SkinConcierge" with live chat with professionals ([UK services](https://www.skinceuticals.co.uk/en_GB/online-services.html); [US](https://skinceuticals.com/skincare-services.html)) | **A named services hub**: "The Consult" (WhatsApp, routine finder, shade finder) presented as a service, not a pop-up |
| **Augustinus Bader** | Founder-scientist story, luxury photography (Magnum photographers credited on one build), a 30+ locale global flagship relaunched in 2026, and subscriptions as a growth lever ([Contra credit](https://contra.com/p/lAlFsBgM-augustinus-bader); [The Industry Beauty](https://theindustry.beauty/augustinus-bader-launches-global-digital-flagship-for-next-phase-of-dtc-growth/); [Figaro Digital](https://figarodigital.co.uk/case-studies/bringing-value-with-growth-driven-design/)) | **Founder authority with documentary photography.** Shoot Dr. Aniali at work in real light, not in a studio pose |
| **Dr. Barbara Sturm** | Doctor-led. Its relaunch focused on **education and service**: 24/7 consultation chat and step-by-step application guides for each routine. Mobile/tablet traffic rose 22% afterwards ([Glossy](https://www.glossy.co/beauty/dr-barbara-sturm-launches-new-website/)) | **Step-by-step "how to apply" per routine**, and consultation as a feature of the site |
| **Paula's Choice** | An ingredient dictionary since 2008, which rates ingredients and drives significant organic traffic. Science-first education ([Well+Good](https://wellandgood.com/?p=1054571); [OptiMonk](https://www.optimonk.com/paulas-choice-marketing-breakdown)) | **An ingredient glossary as an SEO engine.** Each active page links to the products that contain it |
| **The Ordinary / Deciem** | Clinical, almost typographic minimalism. Products named by active. A regimen builder asks about skin type, up to 3 ranked concerns, pregnancy (and excludes actives if relevant), product count and experience with acids, retinoids and vitamin C ([Regimen builder](https://theordinary.com/en-us/regimen-builder.html)) | **The finder's question design**, especially the "experience with actives" and pregnancy safeguard. Ingredient-first naming as a secondary label |
| **Glossier** | Community-born brand. Its 2023 Shopify relaunch was praised for vibe but criticised for usability ("vibes over usability best practices") ([Future Commerce](https://futurecommerce.com/posts/glossiers-controversial-site-redesign-bold-move-or-epic-fail); [Creative Review](https://creativereview.co.uk/glossier-barkas-ecommerce-website-brand)) | **A warning:** brand expression must never hide products or navigation. Keep the commerce conventions in §1 |
| **Rhode** | Very few SKUs. Pastel minimalism. The homepage routes straight to bestsellers, categories and a skin quiz. Sticky CTAs and quick add. Sells an outcome ("glazed skin"), not an ingredient list ([Theacare teardown](https://www.theacare.de/post/how-rhode-skincare-built-a-1b-brand-a-data-backed-digital-strategy-breakdown-for-skincare-marketers); [Commerce-UI](https://commerce-ui.com/insights/top-beauty-stores-on-shopify)) | **Edit hard.** Lead with 4–5 heroes, not 42 SKUs. Name the outcome in plain words ("even tone", "calm skin") |
| **Medik8** | A named philosophy, **CSA** (vitamin C by day, sunscreen, vitamin A at night), since 2009, packaged into kits with footnoted claims ([Medik8 CSA](https://www.medik8.com/pages/philosophy-csa)) | **Name the system.** Vivanté's own C + SPF + A logic becomes "The Daily Three" (see §5). Footnote every claim |
| **Environ** (SA-founded) | The Vitamin A **Step-Up System**: "start low, go slow", with progression guided by a professional ([retailer explainer](https://lasuiteskincare.com/blogs/news/environ-s-vitamin-step-up-system™)). Practitioner-led, with limited direct sale ([trade note](https://www.cosmeticsandtoiletries.com/home/video/22953188/environ-skincaredermaconcepts-smart-vitamin-a-skincare-environs-unique-method)) | **The local reference point for retinoid progression.** Vivanté's 3%→5% and Transform Stage 1→2→3 become "The Vitamin A Path", sold direct with a free consult, which Environ doesn't offer |
| **Tatcha** | Ritual storytelling (the Japanese idea of *bidou*), a "Find Your Ritual" quiz and starter-ritual sets ([Tatcha ritual](https://tatcha.com/pages/skincare-ritual); [ecomm.design](https://ecomm.design/site/tatcha/)) | **Ritual language**, made South African and practical, plus **routine sets** as the default way in |
| **Typology** | French, transparent and restrained. Every design choice repeats one idea. Routine duos and trios ([Theacare](https://www.theacare.de/post/how-typology-built-a-transparent-french-skincare-brand-a-digital-strategy-breakdown-for-skincare-marketers); [Lapa Ninja](https://www.lapa.ninja/post/typology)) | **Disciplined consistency**: one grid, one type scale, one image treatment everywhere |
| **Seed** (supplements) | Clinically studied positioning. Calm, science-editorial site; outcome copy paired with study figures ([Lapa Ninja](https://www.lapa.ninja/post/seed); [Shopify wellness guide](https://www.shopify.com/ph/blog/wellness-websites)) | **For Vitality:** a separate, quieter visual mode (navy range colour), low-risk claims, and a visible SAHPRA disclaimer as part of the design, not hidden small print |
| **Awwwards beauty references** | TrueKind (Awwwards Site of the Day + Developer Award, FWA of the Day) used moodboard-driven motion with meaning ([Codrops case study](https://tympanus.net/codrops/2025/06/25/designing-truekind-a-skincare-brands-journey-through-moodboards-motion-and-meaning/)). Aevi, Koba and Beauty in Stem were 2025–26 skincare nominees and honourable mentions ([Awwwards Aevi](https://www.awwwards.com/sites/aevi); [Koba](https://www.awwwards.com/sites/koba-skincare)) | **Motion that means something:** texture reveals, ingredient "drops", a slow cross-fade between skin tones. **Not** scroll-jacking, which hurts usability and Core Web Vitals |
| **La Roche-Posay / CeraVe** | Dermatologist authority at mass scale. Dominate AI citations: The Ordinary, CeraVe, LRP and Drunk Elephant hold 22% of skincare AI citations ([5W AI Visibility Index](https://5wpr.com/ai-visibility-index/beauty-ai-visibility-index-2026/); [Bizcommunity](https://www.bizcommunity.com/article/the-ordinary-leads-ai-beauty-rankings-as-chanel-and-other-legacy-brands-lose-ground-953354a)) | **Clear ingredient and concern pages are what AI engines cite.** Write them to be quotable |

### 3.1 The pattern behind the winners **[Judgement]**
1. **One named system** (CSA, Step-Up, ritual) makes a range easy to understand and gives people a reason to buy several products.
2. **A visible expert** (Sturm, Bader, Paula Begoun) is the trust anchor for brands people don't yet know.
3. **Education is the product page's second half.** It is also the SEO engine.
4. **Few loud elements.** One accent colour, one image style and one type pairing, used with discipline.
5. **Brand flourish lives in imagery, copy and motion**, while the **commerce mechanics stay conventional**. Glossier's 2023 relaunch shows the cost of reversing this.

---

## 4. The psychology of great design and brand presence

| Principle | Evidence | UI decision for NitaGlow |
|---|---|---|
| **First impressions are near-instant** | People judge visual appeal within **50 ms**, and those judgements match their longer evaluations ([Lindgaard et al. 2006, via Nature](https://www.nature.com/news/2006/060109/full/news060109-13.html)) | The first viewport carries everything: logo, one strong image of real skin, a single plain headline, one primary CTA. No pop-up for the first 30 s or before the first scroll |
| **Looks signal credibility** | In Stanford's study of 2,684 people, "design look" was the most frequent credibility factor, in **46.1%** of comments ([Stanford via ClickZ](https://clickz.com/study-for-site-cred-looks-matter/56564/)) | For an unknown brand, polish is a trust signal. No stock-icon clutter, no mismatched badges, consistent photography |
| **Aesthetic-usability effect** | Attractive interfaces are seen as easier to use, and minor problems get forgiven, but not big ones ([NN/g](https://www.nngroup.com/articles/aesthetic-usability-effect/)) | Beauty buys patience, not a pass. Test usability separately, because beauty can hide problems in testing |
| **Processing fluency** | Things that are easy to perceive and read feel more true, more familiar and more liked (Reber & Schwarz line of research; summarised in [Laws of UX](https://lawsofux.com/aesthetic-usability-effect/index.md)) | High contrast body text (ink #161A33 on #F4F5F9), 16–18 px body, 60–72 character measure, plain words, one idea per section |
| **Choice overload is real but conditional** | The famous jam study found 30% bought from 6 jams vs 3% from 24 ([BPS digest](https://www.bps.org.uk/research-digest/less-always-more-testing-limits-choice-paradox)), but a meta-analysis of 50 experiments found a **mean effect near zero**. It depends on how hard the choice is and how expert the chooser is ([Scheibehenne et al. 2010](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf)) | Skincare choices are hard and most shoppers aren't experts, so **reduce choice where it is hardest**: concern-first entry, 3-step routines, a finder. Keep "Shop all" for experts (Hick's law: fewer options per decision) |
| **Peak-end rule** | Experiences are remembered by their peak and their end ([Laws of UX](https://lawsofux.com/peak-end-rule/); Kahneman 1993) | Design the **peaks**: the add-to-cart moment (a fluid drawer, a routine suggestion) and the routine finder result. Design the **end**: an order confirmation page with a personal routine card, a handwritten-style note in the box, and a day-3 "how to start" WhatsApp message (opt-in) |
| **Social proof** | 0→5 reviews: +270% purchase likelihood ([Spiegel](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)). Beauty shoppers want photos ([PowerReviews](https://powerreviews.com/?p=29452)) | Rating summary next to the title. Review photos in the gallery strip. Filter by skin type and **skin tone** |
| **Authority** | Doctor-founded brands use the founder as the trust anchor (Sturm, Bader) | "Curated by Dr. Aniali" on every PDP, with a portrait, a one-line credential and a link to the full bio with HPCSA registration |
| **Scarcity: use it ethically** | Fake urgency breaks trust and can breach consumer law **[Judgement]** | **Never** use countdown timers or "only 2 left" unless it's real stock. Allowed: a real batch or limited-edition note, real dispatch cut-off ("Order by 14:00 for same-day dispatch") |
| **Colour psychology** | Blue is associated with **competence** in brand personality research ([Labrecque & Milne 2012](https://link.springer.com/doi/10.1007/s11747-010-0245-y)). Colour effects are real but context-dependent and often exaggerated | **Cobalt (#2230B4) as the single action colour**, which signals competence. It is also Precision's glass colour. Range colours are an index, not decoration. Skin-tone shades are used only for SPF shades and imagery |
| **White space and luxury** | The evidence is mixed. White space carries meaning historically ([Pracejus et al. 2006, JCR](https://scholarworks.sjsu.edu/etd_theses/4351)), but one e-commerce test found no effect on perceived price, and minimalism can lower perceived quality for indulgent products ([Twente 2025](https://essay.utwente.nl/essays/107030)) | Use white space for **clarity and focus**, not as a luxury signal by itself. Richness comes from texture photography and type, not emptiness |
| **Motion and perceived quality** | Material guidance: short durations with standard easing feel direct; long durations with emphasised easing feel expressive ([Material](https://m2.material.io/go/design-easing)) | Most UI motion 150–280 ms. Expressive moments 500–700 ms, used rarely (§5.8) |
| **Trust signals for unknown brands** | 86% of SA shoppers won't buy if they distrust delivery or returns (strategy report §1.4) | A trust row under every add-to-cart: delivery ETA · free over R750 · 30-day returns on unopened items · secure PayFast. A real address and company registration in the footer |

---

## 5. Brand identity: NitaGlow

**Architecture (from the strategy report, option B):** Vivanté is the product brand. "Curated by Dr. Aniali" is the authority. **NitaGlow is the house**: the store, the consultation service and the culture. The logo stays exactly as it is: retro soft serif "Glow", script-ish "Nita", and "A Vivanté Distributor" underneath.

### 5.1 Brand idea

**Essence: *Considered skin.***
NitaGlow exists for people who would rather understand their skin than chase it. We bring a medical aesthetic practitioner's way of thinking (assess, choose, step up, protect) into the bathroom, at a fair price, for every South African skin tone.

**Brand soul (what we believe)**
1. **Skin is a practice, not a purchase.** Results come from routine, patience and sun protection, not a single product.
2. **Every tone is the default.** No "for darker skin" afterthoughts. Seven shades is the starting point.
3. **Say less, mean all of it.** Name the active, say what it does, say how long it takes.
4. **Start low, go slow.** We would rather you step up next month than irritate your skin today.
5. **Advice before the sale.** Ask us first. That's free and always will be.

**Culture and rituals**
- **The Daily Three:** cleanse, Vitamin C, SPF by day; Vitamin A by night. It's the house system, like Medik8's CSA, but described in Vivanté's own products and plain words.
- **The Vitamin A Path:** a guided step-up journey (3% → 5%; Transform Stage 1 → 2 → 3) with check-ins at weeks 2, 6 and 12.
- **Sunday Reset:** the weekly Intensive Resurfacing Lotion night, and a content series name.
- **The Consult:** free 10-minute WhatsApp skin consult, presented as a service, not a support channel.
- **Community:** "The Considered" (opt-in WhatsApp channel). Monthly live Q&A with Dr. Aniali. Customer skin journeys shared with consent.

**Manifesto: "Considered Skin" (≤80 words)**
> We don't believe in miracles. We believe in vitamin C in the morning, vitamin A at night, and sunscreen every single day.
> We believe skin changes slowly, and that's fine.
> We believe every South African skin tone deserves to be the first one considered, not the last.
> We believe you should know what's in the bottle, and why.
> Start low. Go slow. Wear your SPF.
> This is considered skin.

### 5.2 Tagline

| Option | Notes |
|---|---|
| **Considered skin, for every tone.** ✅ **Chosen** | Holds the essence and the inclusion promise. Makes no medical claim. Short enough for the header and social bios |
| Expert skin. Every tone. | From the strategy report. Strong, but "expert skin" reads oddly |
| Clinical skincare, guided. | Accurate, but cold |
| Your practitioner, at home. | Good line for the consultation service. Use it as the Consult tagline |

Lock-up: logo + "A Vivanté Distributor" (unchanged), with the tagline used in the hero, meta descriptions and social, not inside the logo.

### 5.3 Voice and tone

**Voice: a calm practitioner who explains things well.** Warm, precise, unhurried, South African.

| Rule | Do | Don't |
|---|---|---|
| Name the active and the amount | "Vitamin C 20% serum for a more even-looking tone." | "A powerful brightening elixir." |
| Give the timeline | "Most people see a difference in 8–12 weeks." | "Instant results!" |
| Say who it's not for | "Not for use during pregnancy. Ask us first." | (silence) |
| Plain verbs | "Use", "start", "step up", "protect" | "Elevate", "unlock", "transform your life", "glow up" |
| Inclusive by default | "Seven shades, Pearl to Tawny." | "Now for darker skin too." |
| Even tone, never lighter | "Helps fade the look of dark marks." | "Lightens", "whitens", "brightens your complexion" |
| Compliance-safe | "Helps skin look smoother." | "Treats acne", "repairs damage", "medical-grade" |
| Local | "Highveld winters", "coastal humidity", "summer UV" | US seasons and spellings ("color", "fall") |
| Honest about side effects | "A little tingling in week 1 is normal. Redness isn't: message us." | Hiding it |
| Short sentences, then a detail | "Start at 3%. Twice a week. Build up." | Paragraph-long claims |

Spelling: South African/British English (colour, moisturise, centre). Currency: **R950**, with no space and no decimals for whole rand.

### 5.4 Content naming system

| Area | Name | URL |
|---|---|---|
| Editorial | **The Journal** | `/journal` |
| Ingredient glossary | **The Actives** | `/actives/[slug]` |
| Concern hubs | **Concerns** | `/concerns/[slug]` |
| Routines | **Routines** (The Daily Three, Even Tone, Clear Start, Barrier Calm, The Vitamin A Path) | `/routines/[slug]` |
| Routine finder | **Find your routine** | `/routine-finder` |
| Shade finder | **Find your shade** | `/spf-shade-finder` |
| Consultation | **The Consult** | `/consult` |
| Founder/practice | **Dr. Aniali** | `/about/dr-aniali` |
| Manifesto | **Considered Skin** | `/about` |
| Supplements | **Vitality** | `/shop/vitality` |

### 5.5 Photography art direction: "Clinical light, human skin"

- **Skin:** real South African faces and bodies, Fitzpatrick I–VI, with melanin-rich skin given at least equal space in hero slots. Visible pores, texture and peach fuzz. **No skin-smoothing retouch**, no lightening grades.
- **Light:** soft north-window daylight or a single large diffused source. Cool-neutral white balance to match the porcelain palette. Gentle shadows.
- **Texture macros:** serum drops on glass, gel cream swirls, SPF swatches across the seven shades laid on skin of matching depth. Shoot on frosted glass or porcelain tile, with cobalt glass reflections.
- **Product:** cool grey-white sweep (#EEF0F5), 4:5 ratio, one hero angle + texture + scale-in-hand + ingredients panel. Consistent 12° top-light.
- **Practitioner:** documentary style, Dr. Aniali consulting and examining skin under a lamp, in a real clinic. Not posed with folded arms.
- **Clinical-meets-sensual:** pair a precise clinical frame (a dropper, a bottle grid) with a warm human frame (a hand on a cheek, morning light on a collarbone).
- **Avoid:** cucumbers on eyes, bathrobes and towels, lab coats on models, before/after without consent and disclosure, any image that implies lighter skin is "after".

### 5.6 Visual system notes (complementing the existing build)
- **Palette:** porcelain #F4F5F9 (bg), ink #161A33 (text), cobalt #2230B4 (action only), plus surface #FFFFFF, line #DCDFEA, muted text #5B6078. Range colours appear as a **4 px index bar** or a small dot, never as large fills, except on range hero bands.
- **Type:** Fraunces for display (opsz high, SOFT 100, weight 500–600 for headlines, *italic for one emphasised word per headline at most*). Instrument Sans for body and UI (400/500/600). Scale: 14 / 16 / 18 / 22 / 28 / 36 / 48 / 64 / 88 (mobile tops out at 48).
- **Grid:** 4-column mobile with 20 px margins. 12-column desktop with a 1280 px max and 24 px gutters. Vertical rhythm on an 8 px base. Section spacing 96–160 px on desktop, 64–96 px on mobile.
- **Radius:** 2 px on inputs and buttons (precise, clinical), 12 px on cards and drawers. Pill shapes only for chips.
- **Iconography:** 1.5 px stroke, rounded joins, 20/24 px. No filled icons except the cart count.

### 5.7 Interaction and CTA system

| Level | Use | Default | Hover (pointer only) | Focus-visible | Active | Loading | Success | Disabled |
|---|---|---|---|---|---|---|---|---|
| **Primary** | Add to cart, Checkout, Get my routine | Cobalt #2230B4 fill, white 15/600 text, 52 px tall (mobile full-width), 2 px radius | Background deepens to #1A2590. A 1 px inner highlight slides left→right over 280 ms | 2 px ink outline, offset 3 px | scale(0.98), 90 ms | Label stays. A thin progress line runs along the bottom edge. `aria-busy` | Label swaps to "Added ✓" for 1.6 s, then back. The cart drawer opens | 40% opacity, cursor not-allowed, with the reason under it ("Choose a shade") |
| **Secondary** | Add routine, View details, Book a consult | 1 px ink outline, transparent, ink text | Fill ink at 6% | Same as primary | scale(0.98) | Same | Same | Same |
| **Tertiary** | Learn more, Read the journal, inline links | Ink text, 1 px underline at 30% opacity, 3 px offset | Underline goes to 100% and animates its width (200 ms) | Outline | none | n/a | n/a | Muted text |
| **Quick add (card)** | On product cards | Round 40 px "+" in porcelain with ink border, bottom-right of the image. On mobile it's always visible | Fills cobalt, icon turns white | Outline | press | Spinner in the circle | Tick, then the drawer opens | Hidden if out of stock; "Notify me" link instead |
| **WhatsApp** | Consult entry | 48 px circle, ink fill, WhatsApp glyph, bottom-left | Expands to show "Ask us" (220 ms) | Outline | press | n/a | n/a | n/a |

**Microcopy library**
- Add to cart → "Add to cart · R950". After adding: "Added. Your cart is R185 from free delivery."
- Out of stock → "Back soon. Want a WhatsApp when it's in?"
- Shade not chosen → "Choose your shade first. Not sure? Find your shade."
- Empty cart → "Nothing here yet. Not sure where to start? Find your routine (2 minutes)."
- Finder result → "Here's where we'd start. You can always ask us before you buy."
- Order confirmed → "Thank you. Your order is with us and goes out within one working day. We'll WhatsApp you the tracking link if you said yes to updates."
- Error (payment) → "That didn't go through, and you haven't been charged. Try again or choose another way to pay."
- 404 → "This page has gone. Your skin's still in good hands: start here."

### 5.8 Motion principles

**"Settle, don't bounce."** Motion should feel like a serum settling into skin: quick to start, slow to finish, no overshoot.

| Token | Value | Use |
|---|---|---|
| `--ease-settle` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default for things entering (ease-out-quint feel) |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Leaving |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | State changes ([Material standard](https://m2.material.io/go/design-easing)) |
| `--dur-instant` | 90 ms | Press feedback |
| `--dur-fast` | 160 ms | Hover colour, underline, chip toggle |
| `--dur-base` | 240 ms | Accordions, tooltips, dropdowns |
| `--dur-drawer` | 320 ms in / 240 ms out | Cart drawer, mobile menu, filter sheet |
| `--dur-reveal` | 600 ms, stagger 60 ms, max 4 items | Section reveal on scroll (opacity 0→1, translateY 12 px→0) |
| `--dur-hero` | 900 ms | First-load hero headline and image cross-fade, once per session |

Rules:
- Animate only `opacity` and `transform` (composite-only). Never `height` without `grid-template-rows` or interpolate-size tricks.
- Exits are about 25% faster than entrances.
- Use hover effects only on `(hover: hover)` devices. Touch gets press states.
- `prefers-reduced-motion: reduce` turns reveals into simple fades ≤ 150 ms and removes parallax and the image hover zoom.
- No scroll-jacking, no smooth-scroll libraries that override native scroll, no autoplaying carousels.
- **Signature moments (rare):** (1) Hero: the headline rises word by word, 40 ms stagger. (2) Product card hover: the image cross-fades to its texture shot (400 ms) and scales 1.03. (3) SPF shade selector: the swatch "fills" the bottle silhouette (500 ms). (4) Add to cart: a small dot travels from the button to the cart icon (450 ms, desktop only), then the drawer opens. (5) Finder result: routine steps draw in as a numbered line (600 ms).

---

## 6. SEO and answer-engine visibility

### 6.1 Information architecture

```
/                                   Home
/shop                               All products (filterable)
/shop/[range]                       Precision, Cleansers, Sublime, Resilience, Transform, Radiance, Purify, Intensive, Tinted SPF, Vitality
/products/[slug]                    42 PDPs (SPF shades = one PDP with variants + canonical)
/concerns/[slug]                    pigmentation-uneven-tone, acne-oily-skin, fine-lines-ageing, sensitive-reactive-skin, dry-dehydrated-skin, dullness
/actives/[slug]                     The Actives glossary (see §7.5)
/routines/[slug]                    the-daily-three, even-tone, clear-start, barrier-calm, vitamin-a-path, + kits
/routine-finder                     Finder (results page noindex; landing indexed)
/spf-shade-finder                   Shade finder
/journal, /journal/[slug]           Articles
/consult                            WhatsApp consult service
/about, /about/dr-aniali            Manifesto, founder bio (HPCSA no.)
/help/shipping, /help/returns, /help/faq, /help/contact
/legal/privacy (POPIA), /legal/terms, /legal/cookies
```

Internal linking rule: **every PDP links to its concerns, its actives and one routine; every active page links to its products and concerns; every concern hub links to its routine and its 3–6 products.** That three-way mesh is what makes topical authority. **[Judgement]**

### 6.2 Structured data (JSON-LD)

| Page | Schema |
|---|---|
| All | `Organization` (name NitaGlow, logo, `sameAs` socials, contactPoint with the WhatsApp number). Add `hasShippingService` / `hasMerchantReturnPolicy` at organisation level; Google added organisation-level shipping policy markup in late 2025 ([Google Search Central](https://developers.google.com/search/blog/2025/11/more-ways-to-share-shipping?hl=en)). `WebSite` with `SearchAction` |
| PDP | `Product` (name, image[], description, sku, gtin if available, brand: Vivanté) → `Offer` (price, priceCurrency ZAR, availability, url, `shippingDetails`, `hasMerchantReturnPolicy` ([Google return policy docs](https://developers.google.com/search/docs/appearance/structured-data/return-policy))). SPF: `ProductGroup` with `hasVariant` + `variesBy: color`. Add `AggregateRating` and `Review` **only once real reviews exist** |
| Range, concern, routine | `CollectionPage` + `ItemList` of products, `BreadcrumbList` |
| Actives, journal | `Article` with `author` (Person: Dr. Aniali, with `hasCredential`/`jobTitle`), `reviewedBy`, `datePublished`/`dateModified`; `BreadcrumbList` |
| About/Dr. Aniali | `Person` + `AboutPage` |
| FAQ blocks | `FAQPage` is still valid schema and helps machine readers, but **don't expect rich results**: Google limited FAQ rich results in 2023 and deprecated them in 2026 ([Google 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes); [Search Engine Land](https://searchengineland.com/faq-schema-rise-fall-seo-today-463993)) |

Also register the shipping and return policy in **Search Console / Merchant Center** (Merchant Center settings take precedence over markup) and submit a free product feed for Google Shopping free listings.

### 6.3 On-page patterns from top beauty sites
- **The H1 names the function, then the brand range.** "Vitamin C 20% Serum · Precision", not "Precision".
- **The first paragraph answers the question directly** in 40–60 words: what it is, who it's for, the key active and %, and how to use it. AI engines and featured snippets lift this paragraph. **[Judgement, supported by]** AI answers mostly cite non-brand sources (only about 25% of citations are brand sites) ([Search Engine Land](https://searchengineland.com/social-discovery-ai-search-visibility-beauty-469035)), so brand pages must be the clearest available answer.
- **Ingredient, concern and comparison content** wins organic beauty traffic ([5WPR](https://5wpr.com/new/seo-and-content-strategy-for-beauty-and-wellness-brands/); Paula's Choice dictionary above).
- **E-E-A-T:** author and reviewer bylines with credentials, "last reviewed" dates, references at the foot of journal and active pages.
- **Unique copy for each SPF shade**: one PDP, with shade-specific alt text ("Vivanté Tinted SPF in Tawny on deep skin").

### 6.4 Answer-engine visibility (ChatGPT, Gemini, Perplexity, AI Overviews)
1. Write **quotable definition sentences** on every active and concern page ("Vitamin C (ascorbic acid) is an antioxidant that helps protect skin from environmental stress and fades the look of dark marks over 8–12 weeks.").
2. Publish a **comparison table** on concern hubs (product · active · % · step · price).
3. Get mentioned where AI engines read: Reddit (r/SouthAfricanBeauty-type communities), YouTube reviews by SA creators, SA beauty press. AI answers draw heavily on Reddit, YouTube and Facebook ([Search Engine Land](https://searchengineland.com/social-discovery-ai-search-visibility-beauty-469035)).
4. Keep an `llms.txt` and a clean `/sitemap.xml`. Don't block GPTBot, Google-Extended or PerplexityBot unless policy requires it.
5. Visibility varies a lot by engine, from 0 to 91 for the same brand in one study ([Meltwater](https://www.meltwater.com/en/blog/ai-visibility-k-beauty)), so track several engines monthly.

### 6.5 Title and meta patterns

| Page type | Title (≤ 60 chars) | Meta description (≤ 155 chars) |
|---|---|---|
| Home | `NitaGlow · Vivanté Skincare South Africa · Every Tone` | `Doctor-curated Vivanté skincare: vitamin C, vitamin A and 7-shade tinted SPF. Free WhatsApp consult. Free delivery over R750.` |
| PDP | `{Function} {Active %} · Vivanté {Range} · R{price}` e.g. `Vitamin C 20% Serum · Vivanté Precision · R950` | `{One-line benefit}. {Key active %}. {Who for}. Curated by Dr. Aniali. Free delivery over R750, SA-wide.` |
| SPF | `Tinted SPF in 7 Shades · Vivanté · South Africa` | `Daily tinted sun protection in seven shades, Pearl to Tawny. Find your shade online or on WhatsApp. R550.` |
| Concern | `{Concern} Skincare Routine · South Africa · NitaGlow` e.g. `Pigmentation & Uneven Tone Routine · NitaGlow` | `What causes {concern}, which actives help, and a 3-step Vivanté routine chosen by a medical aesthetics practitioner.` |
| Active | `{Active}: What It Does, How to Use It · NitaGlow` | `{Active} explained simply: benefits, who it suits, how to start, what not to mix, and the Vivanté products that contain it.` |
| Routine | `{Routine name} · 3-Step Routine · Vivanté` | `{Steps}. Built for {concern}. Save {x}% as a set. Free consult before you buy.` |
| Journal | `{Article title} · The Journal · NitaGlow` | Answer the question in one sentence. |

### 6.6 Priority page list (launch)
1. Home · 2. Shop all · 3–12. 10 range pages · 13–54. 42 PDPs (consolidated to 36 with SPF variants) · 6 concern hubs · 9 active pages · 5 routine pages · routine finder · SPF shade finder · consult · about · Dr. Aniali · shipping · returns · FAQ · contact · privacy · terms · journal index + first 4 articles.

---

## 7. Final build spec (prioritised)

### P0 (launch blockers)
1. Commerce conventions: PDP anatomy, sticky ATC, cart drawer with free-delivery progress, 7–8 field checkout, PayFast hand-off interstitial.
2. Trust row and policy pages (shipping, returns, POPIA privacy), real address and company registration in the footer, Dr. Aniali bio with registration.
3. Concern hubs + routine pages + routine finder.
4. Core Web Vitals budget (§2.2) met on a mid-range Android over throttled 4G.
5. Schema: Organization, Product/Offer/ProductGroup, BreadcrumbList, Article.
6. Compliance copy pass (no prohibited claims; Vitality disclaimers).

### P1 (first 30 days)
Actives glossary · SPF shade finder · reviews with photo upload and skin-tone filter · journal · search overlay with synonyms · "notify me" for stock · WhatsApp opt-in on confirmation.

### P2
Accounts with one-tap reorder · subscriptions for SPF and cleansers · Vitamin A Path tracker · loyalty.

### 7.1 Homepage: section order and copy

| # | Section | Copy (final) | Notes |
|---|---|---|---|
| 0 | Announcement bar | "Free delivery over R750 · Free WhatsApp skin consult" | Static. Dismissible. 32 px |
| 1 | **Hero** | **H1: "Considered skin, for every tone."** Sub: "Vivanté skincare, curated by Dr. Aniali after twenty years in medical aesthetics. Vitamin C by day, vitamin A by night, SPF always." CTA primary: **"Find your routine"** · secondary: **"Shop bestsellers"** | Image: melanin-rich skin in morning window light, with a Precision cobalt bottle. Mobile: image on top (4:5), text below |
| 2 | Concern entry | H2: **"Start with what you see."** Chips/cards: Uneven tone & dark marks · Breakouts & oil · Fine lines · Sensitive & reactive · Dry & tight · Dull skin | Horizontal scroll on mobile, 6-up grid on desktop |
| 3 | Bestsellers (edited) | H2: **"The five we'd start with."** Cards: Vitamin C 20% Serum · Tinted SPF · Vitamin A 3% Serum · Purify Oil-Control Gel Cream · Hydrating Cleanse | Quick add. SPF card has a shade chooser |
| 4 | The Daily Three | H2: **"Three steps. Most of what skin needs."** Body: "Vitamin C in the morning to protect and even out tone. SPF every day, in your shade. Vitamin A at night to renew. That's the core of every Vivanté routine." CTA: **"Build my Daily Three"** | Three numbered columns with range colour index bars |
| 5 | Seven shades | H2: **"Seven shades. Pearl to Tawny."** Sub: "Tinted sun protection made for South African skin, from the fairest to the deepest. Not sure? Send us a photo." CTA: **"Find your shade"** · tertiary: "Ask on WhatsApp" | Swatch row across 7 skin tones; the signature fill animation |
| 6 | Dr. Aniali | H2: **"Curated by a practitioner, not a trend."** Body: "Dr. Aniali has worked in medical aesthetics since 2004. Every product here is one she uses in practice, chosen for what it does and how well it's tolerated." CTA: **"Meet Dr. Aniali"** | Documentary portrait. Credential line. Signature |
| 7 | The Vitamin A Path | H2: **"Start low. Go slow."** Body: "Vitamin A works best when skin builds tolerance. Start at 3%, step up to 5% when your skin is ready, and we'll check in along the way." CTA: **"See the Vitamin A Path"** | Horizontal step line: 3% → 5% → Transform 1·2·3 |
| 8 | Proof | H2: **"In their words."** Real reviews with skin type and tone. While reviews are building: practitioner quotes, clearly labelled | Never label ambassadors as customers |
| 9 | The Actives | H2: **"Know what's in the bottle."** Grid of 6 active tiles: Vitamin A · Vitamin C · Hyaluronic acid · Nicotinamide · Salicylic acid · Iron oxides. CTA: **"Explore the Actives"** | SEO internal links |
| 10 | Journal | H2: **"From the Journal."** 3 articles | |
| 11 | Consult band | H2: **"Ask before you buy."** Body: "Ten minutes on WhatsApp with our skin team. Free, no obligation." CTA: **"Start a consult"** | Ink background, porcelain text |
| 12 | Trust row | Free delivery over R750 · Dispatched in 1 working day · 30-day returns on unopened products · Secure checkout with PayFast · Proudly South African | Icons + 1 line |
| 13 | Footer | See §7.9 | |

### 7.2 PDP anatomy
1. Breadcrumb (Shop › Precision › Vitamin C 20% Serum).
2. Gallery: hero packshot, texture macro, on-skin (2 tones), in-hand scale, ingredients panel, review photos. Swipe + dots on mobile, all thumbnails visible on desktop, pinch zoom.
3. Range index dot + range name (link) · H1 "Vitamin C 20% Serum" · function line "For a more even-looking, brighter tone" · ★ 4.8 (32), linked.
4. Price **R950** · 30 ml · "about R10 a day" · "or 4 × R237.50 with Payflex".
5. Variant (SPF: 7 swatches with names; selected swatch fills the bottle; "Find your shade" link).
6. Primary CTA "Add to cart · R950" + accelerated pay (when available) + trust line: "Free delivery over R750 · Order by 14:00 for same-day dispatch".
7. "Curated by Dr. Aniali" mini card with a one-line reason ("I reach for this for patients with dark marks after breakouts.").
8. Three "What it does" bullets (compliant wording).
9. "Fits into" routine chips: The Daily Three · Even Tone.
10. Accordions: **How to use** (AM/PM, amount, order, frequency, "start with") · **Key actives** (name, %, one-line role, link to the active page) · **Full ingredients** (INCI) · **Good for / Avoid if** (pregnancy, sensitivity, combining with acids) · **What to expect** (week 1 / week 4 / week 12, perception language) · **Delivery & returns**.
11. "Complete the routine": 2–3 products with "Add all · save x%".
12. Reviews: summary, filters (skin type, tone, concern), photo grid, sorting.
13. FAQ (3–5 questions).
14. Sticky bar (mobile): thumbnail · name · price · "Add to cart". Appears once the main CTA leaves the viewport.

### 7.3 Collection page
- Range hero band in the range colour (40 vh desktop, 28 vh mobile) with a one-sentence description and a "Who it's for" line.
- Toolbar: result count · "Filter" (bottom sheet on mobile) · sort (Recommended, Price ↑↓, Newest, Best rated).
- Filters: Concern · Skin type · Active · Step · Range · Price. Multi-select, applied chips, "Clear all".
- Grid: 2-up mobile, 3-up tablet, 4-up desktop. Product card = 4:5 image (texture on hover), range dot, name, function line, price, rating, quick add.
- Insert one editorial tile after row 2 ("New to vitamin A? Start here.") linking to a routine.
- Foot: an SEO intro paragraph (150–250 words) and links to related concerns and actives.

### 7.4 Routine finder
Six steps, one question per screen, a progress bar, back allowed, about 90 seconds.
1. "What would you most like to change?" Choose up to 2 (uneven tone, breakouts, lines, sensitivity, dryness, dullness).
2. "How does your skin feel by midday?" (tight · comfortable · shiny in the T-zone · shiny all over).
3. "How does it react to new products?" (rarely · sometimes · often stings/reddens).
4. "Have you used vitamin A (retinol/retinoids) before?" (never · a little · regularly). Modelled on The Ordinary's experience question.
5. "Are you pregnant, trying, or breastfeeding?" (yes / no / prefer not to say → excludes vitamin A and salicylic acid, with a note to consult a doctor).
6. "How many steps suit you?" (3 · 4–5).
Result: "Here's where we'd start." → AM and PM routine cards, set price with saving, "Add routine", "Send to my WhatsApp", "Ask Dr. Aniali's team first". Store the answers locally only. Opt-in needed to send.

### 7.5 The Actives: glossary structure
**Page template** (`/actives/[slug]`): H1 "{Active}" + alias line · 50-word quotable definition · "What it does" (3 bullets, cosmetic wording) · "Who it suits / who should be careful" · "How to start" · "What not to mix (and what pairs well)" · "How long until you see a difference" · "In Vivanté" (product cards with %) · "Related concerns" · references · reviewed by + date.

**Actives in this catalogue**

| Active | Slug | Vivanté products | Notes for the copy |
|---|---|---|---|
| Vitamin A (retinoids, incl. Granactive Retinoid / hydroxypinacolone retinoate where the INCI confirms it) | `vitamin-a-retinoids` | Precision Vitamin A 3% / 5% Serum and Gel Cream; Transform Stage 1–3; Transform Eye Cream (check INCI) | **"3%/5%" must be explained**: say what the percentage refers to (complex vs pure retinoid), as the strategy report §2.3 warns |
| Vitamin C | `vitamin-c` | Precision Vitamin C 20% / 30% Serum, Vitamin C 20% Gel Cream; Vitality "Vivanté C" (supplement: separate claims) | Name the form (L-ascorbic acid or derivative) from the INCI |
| Hyaluronic acid | `hyaluronic-acid` | Precision Hyaluronic Acid Serum; in creams | Hydration, plumper-looking skin |
| Niacinamide / nicotinamide | `niacinamide` | Purify Oil-Control Gel Cream | Same molecule; use both names for search |
| Salicylic acid (BHA) | `salicylic-acid` | Purify Refining Cleanse; Regulating Spot Treatment (check INCI) | "Helps keep pores clear", not "treats acne" |
| Lactic & glycolic acid (AHAs) | `aha-lactic-glycolic-acid` | Intensive Resurfacing Lotion (check INCI) | Weekly "Sunday Reset"; SPF next day |
| Antioxidants | `antioxidants` | Precision Antioxidant Serum | List the actual antioxidants from the INCI |
| Iron oxides (and SPF filters) | `iron-oxides-spf` | Tinted SPF (7 shades) | Iron oxides give tint and help with visible light. Keep this as an explanation, not a claim, unless test data supports it |
| Collagen (supplement) | `collagen` | Vitality Collagen | Supplement page only; low-risk claims; SAHPRA disclaimer |

*Every percentage and form must be checked against the manufacturer's INCI before publishing.*

### 7.6 Journal: first 10 titles
1. Vitamin A for beginners: how to start without the peeling
2. Dark marks after breakouts: why they happen and what actually helps
3. Tinted SPF on deep skin: finding a shade that disappears
4. Vitamin C in the morning: what it does and how to store it
5. The Daily Three: the routine at the centre of everything we do
6. Niacinamide vs salicylic acid: which one does oily skin need?
7. Highveld winter skin: a barrier-first routine for dry months
8. Melasma and summer: a sensible plan for the South African sun
9. 3% to 5%: when (and how) to step up your vitamin A
10. Sensitive skin and actives: can you have both?

Each has a Dr. Aniali byline or review, a 40–60-word answer at the top, a product block, and references.

### 7.7 Navigation

**Desktop header** (72 px, sticky, condenses to 56 px on scroll, porcelain at 92% with a backdrop blur): logo (left) · **Shop** · **Concerns** · **Routines** · **The Actives** · **Journal** · **Consult** · (right) search · account · cart (count).

- **Shop mega-menu:** column 1, ranges with colour dots (Precision, Cleansers, Sublime, Resilience, Transform, Radiance, Purify, Intensive, Tinted SPF); column 2, by step (Cleanse, Treat, Moisturise, Protect); column 3, Vitality supplements (visually separated); column 4, a feature card ("Find your shade").
- **Concerns menu:** 6 concerns, each with a one-line description, plus a feature card for "Find your routine".

**Mobile:** header 56 px: menu (left) · logo (centre) · search + cart (right). The menu is a full-height sheet from the left with large 56 px rows: Find your routine (highlighted) · Shop › · Concerns › · Routines › · The Actives › · Journal · Consult · Find your shade. Footer of the menu: WhatsApp · account · "Free delivery over R750". Sub-levels slide in and have a back row. Contextual sticky bottom CTA on PDPs (ATC) and collections (Filter · Sort).

### 7.8 Footer
1. Newsletter: "Skin notes, once a month. No spam, unsubscribe any time." (email + POPIA consent checkbox, unticked).
2. Columns: **Shop** (ranges, routines, Vitality) · **Learn** (Concerns, The Actives, Journal, Routine finder, Shade finder) · **Help** (Shipping, Returns, FAQ, Contact, Track order) · **NitaGlow** (Considered Skin, Dr. Aniali, Consult, Stockists).
3. Trust: payment logos (Visa, Mastercard, Instant EFT, SnapScan, Payflex), "Secure checkout by PayFast".
4. Legal: company name and registration number, physical address, © year, Privacy (POPIA), Terms, Cookies. "A Vivanté Distributor." Vitality disclaimer line.
5. The big logo set large at the bottom, in ink at 6% opacity, as a sign-off. **[Judgement]**

### 7.9 Motion spec summary
See §5.8. Implement the tokens as CSS custom properties in the Tailwind v4 `@theme`, e.g. `--ease-settle`, `--duration-drawer`. Reveal with `IntersectionObserver` and `data-reveal` attributes, so no motion library is needed for the basics. Use the View Transitions API for PDP image → gallery continuity where it is supported, falling back to an instant change.

### 7.10 Unsplash / Pexels search queries
Use these to source editorial imagery that fits the art direction. Check every licence, and avoid recognisable people where a model release matters for health-adjacent use.

1. `black woman skincare natural light`
2. `dark skin texture close up`
3. `melanin skin portrait window light`
4. `african woman face serum dropper`
5. `south african woman portrait minimal`
6. `skin texture macro pores`
7. `serum drop glass macro`
8. `cream texture swirl white`
9. `gel texture macro clear`
10. `sunscreen swatch skin tones`
11. `foundation swatches diverse skin`
12. `hands applying cream close up`
13. `blue glass bottle dropper minimal`
14. `porcelain tile bathroom minimal light`
15. `morning light bathroom shelf`
16. `frosted glass shadow abstract`
17. `water ripple macro blue`
18. `dermatologist examining skin`
19. `woman sunlight shoulder collarbone`
20. `man skincare routine mirror`
21. `cape town morning light window`
22. `aloe leaf macro`
23. `minimal still life glass shadows`
24. `diverse women portraits neutral background`
25. `cobalt blue abstract texture`

---

## 8. Sources

**Commerce UX and performance**
- Baymard: [Cart abandonment](https://baymard.com/blog/cart-abandonment-rate) · [Checkout benchmark](https://baymard.com/research-articles/ecommerce-checkout-usability-report-and-benchmark) · [Product page UX](https://baymard.com/blog/current-state-ecommerce-product-page-ux) · [Product lists & filtering](https://baymard.com/research-articles/current-state-product-list-and-filtering) · [Search](https://baymard.com/research/ecommerce-search) · [Mobile gestures](https://baymard.com/blog/mobile-image-gestures) · [Mobile thumbnails](https://baymard.com/guidelines/2884-thumbnails-in-image-galleries-on-mobile) · [Truncated thumbnails](https://baymard.com/blog/truncating-product-gallery-thumbnails) · [Free-shipping messaging](https://baymard.com/blog/avoid-banners-only-free-shipping)
- [Deloitte/Google, Milliseconds Make Millions](https://web.dev/case-studies/milliseconds-make-millions) · [Rakuten 24 Core Web Vitals](https://web.dev/case-studies/rakuten) · [Shopify store speed & conversion](https://shopify.com/enterprise/blog/store-speed-conversion) · [Shoplift on Core Web Vitals](https://www.shoplift.ai/post/core-web-vitals-shopify-optimization)
- [Shopify checkout (Shop Pay figures)](https://www.shopify.com/enterprise/blog/shopify-checkout) · [Horizon theme](https://themes.shopify.com/themes/horizon) · [Horizon product page docs mirror](https://www.mintlify.com/Shopify/horizon/features/product-pages)
- [Spiegel Research Center, reviews](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales) · [PowerReviews beauty UGC](https://powerreviews.com/?p=29452)
- [Smashing Magazine, thumb zone](https://smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users) · [Microsoft Research target size](https://www.microsoft.com/en-us/research/?p=155150)

**Brand and site references**
- Aesop: [fontalternatives](https://fontalternatives.com/inspiration/aesop-suisse/) · [Brand Atelier](https://thebrandatelier.transistor.fm/episodes/aesop-and-the-architecture-of-brand) · [Work & Co](https://work.co/clients/aesop)
- [SkinCeuticals UK services](https://www.skinceuticals.co.uk/en_GB/online-services.html) · [SkinCeuticals US](https://skinceuticals.com/skincare-services.html)
- Augustinus Bader: [Contra](https://contra.com/p/lAlFsBgM-augustinus-bader) · [The Industry Beauty](https://theindustry.beauty/augustinus-bader-launches-global-digital-flagship-for-next-phase-of-dtc-growth/) · [Figaro Digital](https://figarodigital.co.uk/case-studies/bringing-value-with-growth-driven-design/)
- [Glossy, Dr. Barbara Sturm site](https://www.glossy.co/beauty/dr-barbara-sturm-launches-new-website/)
- Paula's Choice: [Well+Good](https://wellandgood.com/?p=1054571) · [OptiMonk](https://www.optimonk.com/paulas-choice-marketing-breakdown)
- [The Ordinary regimen builder](https://theordinary.com/en-us/regimen-builder.html)
- Glossier: [Future Commerce](https://futurecommerce.com/posts/glossiers-controversial-site-redesign-bold-move-or-epic-fail) · [Creative Review](https://creativereview.co.uk/glossier-barkas-ecommerce-website-brand)
- Rhode: [Theacare](https://www.theacare.de/post/how-rhode-skincare-built-a-1b-brand-a-data-backed-digital-strategy-breakdown-for-skincare-marketers) · [Commerce-UI](https://commerce-ui.com/insights/top-beauty-stores-on-shopify)
- [Medik8 CSA](https://www.medik8.com/pages/philosophy-csa) · Environ: [La Suite](https://lasuiteskincare.com/blogs/news/environ-s-vitamin-step-up-system™) · [Cosmetics & Toiletries](https://www.cosmeticsandtoiletries.com/home/video/22953188/environ-skincaredermaconcepts-smart-vitamin-a-skincare-environs-unique-method)
- Tatcha: [Ritual](https://tatcha.com/pages/skincare-ritual) · [ecomm.design](https://ecomm.design/site/tatcha/) · Typology: [Theacare](https://www.theacare.de/post/how-typology-built-a-transparent-french-skincare-brand-a-digital-strategy-breakdown-for-skincare-marketers) · [Lapa Ninja](https://www.lapa.ninja/post/typology) · Seed: [Lapa Ninja](https://www.lapa.ninja/post/seed)
- [Codrops, TrueKind](https://tympanus.net/codrops/2025/06/25/designing-truekind-a-skincare-brands-journey-through-moodboards-motion-and-meaning/) · [Awwwards Aevi](https://www.awwwards.com/sites/aevi) · [Awwwards Koba](https://www.awwwards.com/sites/koba-skincare)

**Psychology**
- [NN/g aesthetic-usability effect](https://www.nngroup.com/articles/aesthetic-usability-effect/) · [Laws of UX: peak-end](https://lawsofux.com/peak-end-rule/) · [Lindgaard 50 ms, Nature](https://www.nature.com/news/2006/060109/full/news060109-13.html) · [Stanford credibility via ClickZ](https://clickz.com/study-for-site-cred-looks-matter/56564/) · [Scheibehenne et al. 2010](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf) · [BPS on choice overload](https://www.bps.org.uk/research-digest/less-always-more-testing-limits-choice-paradox) · [Labrecque & Milne 2012](https://link.springer.com/doi/10.1007/s11747-010-0245-y) · [SJSU white space thesis](https://scholarworks.sjsu.edu/etd_theses/4351) · [Twente minimalism thesis](https://essay.utwente.nl/essays/107030) · [Material easing](https://m2.material.io/go/design-easing)

**SEO and AI search**
- [Google return policy markup](https://developers.google.com/search/docs/appearance/structured-data/return-policy) · [Google shipping policy update (Nov 2025)](https://developers.google.com/search/blog/2025/11/more-ways-to-share-shipping?hl=en) · [Google HowTo/FAQ changes 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes) · [Search Engine Land on FAQ schema](https://searchengineland.com/faq-schema-rise-fall-seo-today-463993)
- [5W Beauty AI Visibility Index](https://5wpr.com/ai-visibility-index/beauty-ai-visibility-index-2026/) · [Bizcommunity on AI beauty rankings](https://www.bizcommunity.com/article/the-ordinary-leads-ai-beauty-rankings-as-chanel-and-other-legacy-brands-lose-ground-953354a) · [Search Engine Land, social discovery & AI visibility](https://searchengineland.com/social-discovery-ai-search-visibility-beauty-469035) · [Meltwater AI visibility](https://www.meltwater.com/en/blog/ai-visibility-k-beauty) · [5WPR beauty SEO](https://5wpr.com/new/seo-and-content-strategy-for-beauty-and-wellness-brands/)
