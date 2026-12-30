# NitaGlow: Friction and Delight

**What people hate about buying skincare online, what the best beauty sites do that people love, and what NitaGlow should build**

Prepared December 2026 for the NitaGlow redesign (Next.js 16 / React 19 / Tailwind v4, CSS plus IntersectionObserver motion, no animation library).

This report adds to two earlier ones: `sa-beauty-ecommerce-strategy.md` (market, regulation, pricing, personas) and `world-class-design-direction.md` (Shopify patterns, brand identity, motion principles, SEO, P0–P2 spec). It does not repeat their market sizing, claims guidance, brand voice or SEO material. It goes further on two things: **friction**, meaning the specific moments where shoppers give up, distrust the site or buy the wrong thing, and **delight**, meaning the components and interactions that remove those moments in a way people notice.

---

## How this research was done, and its limits

- **Sources.** I used Baymard Institute's public health-and-beauty and checkout research, Hellopeter scorecards for South African retailers and couriers, Trustpilot (UK domain) pages for global beauty retailers, the Which? counterfeit investigation, Spiegel Research Center work on reviews, the FTC reviews rule, the DHL e-commerce reports, Eskom and ICASA releases, browser-support trackers, and design write-ups. Every claim below links to its source.
- **What I could not get.** Reddit threads would not load directly. The quotes I use from Reddit come from Refinery29's compilation of named Reddit users. The Mumsnet thread "Why is shopping online for skincare so bad" returned HTTP 403, so I cite only its title. Trustpilot's `.com` domain did not resolve, so I used `uk.trustpilot.com`, whose figures cover the same company profiles.
- **Paywalls.** Most of Baymard's detailed beauty guidelines are paywalled. I quote only the public summaries.
- **How to read the figures.** Trustpilot and Hellopeter "AI summaries" are machine-generated and not fact-checked. I treat them as signals, not measurements, and label them where I use them.
- **Nothing is invented.** Where a number is not verified, the text says so. Every NitaGlow suggestion marked **NOW** uses data already in `site/src/data/catalog.json`: names, sizes, prices, how-to-use text, cautions and the shade, strength and stage families. Suggestions marked **OWNER** need something only the business can supply, such as real reviews, photographs, policy numbers or courier rates.

---

## 1. Executive summary

1. **"Which one is for me?" is the main friction, and the site has the data to answer it.** Baymard found that shoppers judge beauty products by whether the *reviewer's* skin profile matches theirs, more than by the star rating ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)). NitaGlow's catalogue already holds step-by-step usage rules, strength ladders (Vitamin A 3% to 5%, Vitamin C 20% to 30%, Transform Stage 1 to 3) and cautions. Turned into an interface, these answer the question better than most big retailers do.
2. **Shade anxiety is real and has a name.** Baymard calls it "shade anxiety": without a link from swatch to real skin, shoppers abandon or leave for social media ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)). People with deeper skin are underserved. One study found only 9% of 343 mainstream foundation shades suited dark skin ([Cosmetics & Toiletries](https://www.cosmeticsandtoiletries.com/formulas-products/article/21836736/color-corrected-perfectly-tuning-to-black-skin-tones)). Seven tinted SPF shades with iron oxides is a real advantage. Today it is shown as seven packshots.
3. **The "universal tint" and white-cast problem is the opening for the SPF range.** Editors repeatedly report that single-shade tints look "too pale or the wrong undertone" on deeper skin ([Who What Wear](https://www.whowhatwear.com/uk/best-spfs-for-dark-skin); [Colorescience](https://www.colorescience.com/blogs/blog/tinted-sunscreen-for-dark-skin-tones-how-to-find-a-shade-that-is-not-ashy)). NitaGlow should lead with "seven shades, Pearl to Tawny", backed by real swatches on real skin.
4. **Fear of reactions is the barrier most specific to cosmeceuticals.** Purging and breakouts look "nearly identical"; the difference is timing and location ([NBC Select](https://www.nbcnews.com/select/shopping/skin-purging-vs-breakouts-rcna261398); [Lab Muffin](https://labmuffin.com/purging-vs-breakouts-ditch-skincare/)). Vivanté's own instructions already give a ramp: every third evening, then every second, then more often after 2 to 4 weeks. A "first 6 weeks" calendar built from that text is honest, cheap and rare.
5. **Counterfeit and expiry fears are strong in South Africa and should be addressed head-on.** Which? judged at least two-thirds of the marketplace cosmetics it bought likely to be fake ([Which?](https://www.which.co.uk/news/article/at-least-two-thirds-of-cosmetics-we-bought-from-online-marketplaces-are-likely-counterfeits-a6DmA3P3BjhV)). Takealot faces local counterfeit allegations ([Techpoint Africa](https://techpoint.africa/news/takealot-faces-countefeit-allegations); [Briefly](https://briefly.co.za/people/213087-mama-woman-fumes-face-reacts-online-skincare-products-sa-astonished)). "Authorised distributor, curated by the practitioner" is a trust promise worth designing around.
6. **Surprise costs and slow or uncertain delivery cause most abandoned carts.** Baymard's abandonment reasons: extra costs 40%, slow delivery 20%, distrust with card details 19%, forced account 18%, can't see the total up front 12% ([Baymard](https://baymard.com/lists/cart-abandonment-rate)). In South Africa, delivery and logistics is the most common complaint category against Dis-Chem on Hellopeter, where the company's TrustIndex is 2.4 ([Hellopeter](https://www.hellopeter.com/dis-chem)). Couriers average 3.2/5 there ([Hellopeter](https://www.hellopeter.com/industries/transportation-logistics/couriers-delivery)).
7. **Small personal touches turn into five-star reviews.** Faithful to Nature has a Hellopeter TrustIndex of 8.5 and an NPS of 90. Reviewers single out handwritten notes and quick, cheap delivery ([Hellopeter](https://www.hellopeter.com/faithful-to-nature)). Free gifts and samples come up again and again in Cult Beauty praise ([Trustpilot](https://uk.trustpilot.com/review/www.cultbeauty.co.uk)), and Baymard's participants said "I love free samples!" ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)).
8. **Reviews matter most, and are trusted least.** Five reviews are linked to a 270% higher purchase likelihood than none, and the lift is larger for higher-priced items ([Spiegel](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)). Shoppers also say outright, "Marketing teams go through brand's reviews, we know this" ([Refinery29](https://www.refinery29.com/en-gb/2022/05/10986516/buying-makeup-online-reddit-testers)). NitaGlow needs a review system that collects skin type and tone, shows low ratings too, and is never seeded.
9. **Motion should explain, not decorate.** Auto-rotating carousels hide content ([NN/g via Yale](https://usability.yale.edu/usability-best-practices/hero-imagescarousels)). Mobile data is still a cost: about R20.50/GB on one 2025 measure ([ITWeb](https://www.itweb.co.za/article/sas-1gb-data-prices-still-higher-than-african-counterparts/P3gQ2MGAXBRvnRD1)). The interactions worth having are the ones that change a decision: shade ladder, strength stepper, AM/PM toggle, ramp calendar, add-to-cart feedback and shared-element page transitions. All can be built with CSS and small client components.
10. **Load-shedding is no longer a design driver.** By late November 2026 Eskom reported more than 550 consecutive days without load-shedding ([SAnews](https://www.sanews.gov.za/node/85844)), though local "load reduction" continues. Design for courier reliability and data cost instead. This updates the earlier strategy report.

---

## 2. Friction map

Severity is my judgement of how often the problem occurs multiplied by how much revenue or trust it costs, for a specialist cosmeceutical store with 42 SKUs and no reviews yet. NOW means it can be built honestly today. OWNER means it needs input from the business.

| # | Friction point | Evidence | Severity | NitaGlow solution |
|---|---|---|---|---|
| 1 | **"I don't know which product suits my skin, or where to start."** | Mumsnet thread titled "Why is shopping online for skincare so bad" ([Mumsnet](https://www.mumsnet.com/talk/style_and_beauty/5384043-why-is-shopping-online-for-skincare-so-bad)); Baymard: reviewers' "specific beauty profiles matter more than the overall star rating" ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)); r/SkincareAddiction asks posters to state skin type first ([wiki mirror](https://reddit.rtrace.io/r/SkincareAddiction/wiki/postingguidelines)) | High | Add a "Start here" path to every PDP and collection page, made of three entry points: concern (existing finder), "new to actives" starter, and "already using retinoids" step-up. Show a **"Good for / Not for"** strip on each PDP using cautions and range data. NOW |
| 2 | **Shade anxiety on tinted SPF** | "Missing bridges between swatches and real complexions cause 'shade anxiety', which leads to abandonment or detours to social media" ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)); "I want to see how it looks on someone who looks similar to me first" ([Refinery29](https://www.refinery29.com/en-gb/2022/05/10986516/buying-makeup-online-reddit-testers)) | High | **Shade ladder** component: seven chips from Pearl to Tawny, each with a depth and undertone descriptor and a real arm swatch plus a face photo for each shade. Until photos exist, add a "WhatsApp us a daylight selfie, we'll match you" CTA in the selector. Ladder and CTA NOW; photos and descriptors OWNER |
| 3 | **Deeper skin is underserved; "universal" tints look ashy** | Only 9% of 343 foundation shades suited dark skin ([Cosmetics & Toiletries](https://www.cosmeticsandtoiletries.com/formulas-products/article/21836736/color-corrected-perfectly-tuning-to-black-skin-tones)); universal tints are "often too pale or have the wrong undertone" ([Who What Wear](https://www.whowhatwear.com/uk/best-spfs-for-dark-skin)); ashiness linked to too little iron oxide ([Colorescience](https://www.colorescience.com/blogs/blog/tinted-sunscreen-for-dark-skin-tones-how-to-find-a-shade-that-is-not-ashy)) | High | Lead the SPF page with "Seven shades. Pearl to Tawny. Iron oxides for UV-A and visible light" (both facts are in the catalogue copy). Show the deepest shades first or in the centre, not last. NOW (copy and order); OWNER (photos) |
| 4 | **Shade names say nothing** | Fantasy names and codes "without descriptors leave users unsure"; complexion products should show level and undertone (Standard #3180) ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)) | High | Under each name ("Honey", "Taupe"), show depth and undertone, for example "Medium-deep · warm". OWNER must confirm the descriptors; do not guess them from names |
| 5 | **Only packshots and cut-outs** | Beauty is "the second most visually driven industry" Baymard studies; few cut-out images "will cause some users to abandon" ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)); 42% of users try to judge size from images ([Baymard in-scale](https://baymard.com/blog/in-scale-product-images)) | High | PDP gallery order: packshot, then texture macro, then in-hand (for scale), then on-skin. Shoot one in-hand image per pack size (10 ml, 15 ml, 30 ml, 50 ml, 120 ml). OWNER (photography). Never pass off stock texture images as the product |
| 6 | **Fear of reactions and purging confusion** | Purge and breakout "nearly identical in appearance, the timeline is where the main differences lie" ([Yahoo/derm sources](https://www.yahoo.com/lifestyle/skin-breaking-just-purging-heres-234541567.html)); track for 4–6 weeks; more than 8 weeks suggests another cause ([NBC Select](https://www.nbcnews.com/select/shopping/skin-purging-vs-breakouts-rcna261398)) | High | **"Your first six weeks"** timeline on retinoid, acid and vitamin C PDPs, built from Vivanté's own how-to-use text ("every third evening… after 1–2 weeks every second evening… after 2–4 weeks"). Add a quiet "When to pause and message us" panel that links to WhatsApp. NOW; Dr. Aniali signs off the wording |
| 7 | **Which actives can be used together?** | The Ordinary advises against combining retinoids with direct acids or direct vitamin C in the same routine, and suggests alternating nights ([The Ordinary](https://theordinary.com/blog/definitive-guide-using-retinoids.html)); The Ordinary's reviewers praise its compatibility quiz ([Trustpilot](https://uk.trustpilot.com/review/theordinary.com)) | Med–High | **Pairing note** on each PDP ("Works with / Use on alternate nights / Don't layer") and a cart-level check that flags clashes gently ("Vitamin A and the Resurfacing Lotion: alternate nights"). NOW for the UI; the rules need practitioner sign-off |
| 8 | **Strength and stage confusion (3% or 5%? Stage 1, 2 or 3?)** | Medik8's "Crystal Retinal" ladder: use at least one tube before moving up ([Medik8](https://us.medik8.com/products/crystal-retinal)); Vivanté: "Complete 1 bottle of… 3%… before progressing to… 5%" (catalogue) | Med | **Strength stepper**: a segmented control in which the higher step shows "Start with 3% unless you have finished a bottle of 3%". No hard block, only a soft confirmation. NOW |
| 9 | **Counterfeit or expired stock** | At least two-thirds of marketplace cosmetics in the Which? test likely fake ([Which?](https://www.which.co.uk/news/article/at-least-two-thirds-of-cosmetics-we-bought-from-online-marketplaces-are-likely-counterfeits-a6DmA3P3BjhV)); Takealot counterfeit allegations ([Techpoint](https://techpoint.africa/news/takealot-faces-countefeit-allegations)); SA shopper's skin reaction to a marketplace set ([Briefly](https://briefly.co.za/people/213087-mama-woman-fumes-face-reacts-online-skincare-products-sa-astonished)) | High | **Authenticity panel** on PDPs and in the cart: "Authorised Vivanté distributor · Stock from the brand · Batch and expiry on every pack · Stored out of heat." OWNER confirms each line, ideally with a letter of authorisation and a stated minimum shelf life ("at least X months on arrival") |
| 10 | **Distrust of reviews** | "Marketing teams go through brand's reviews, we know this" ([Refinery29](https://www.refinery29.com/en-gb/2022/05/10986516/buying-makeup-online-reddit-testers)); the FTC now bans fake and AI-generated reviews and review suppression ([FTC](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials)) | High | Reviews only from verified orders. Show every star rating, sort by "most recent", show the star distribution, label how each review was collected, and reply publicly to the bad ones. The existing testimonials stay labelled "Client" or "Ambassador" (ambassadors are a material connection and must say so). OWNER (collect real reviews) |
| 11 | **Reviews aren't from "people like me"** | Users rely on reviewer attributes such as skin type and age (Standards #3195, #3192); missing attributes send users to YouTube ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)); Sephora's review form collects skin tone and type ([Sephora](https://www.sephora.com/beauty/ratings-reviews)) | High | Review form collects skin type, skin tone (Fitzpatrick-style words, not numbers), main concern and weeks of use. Filter chips above reviews. The form can be built NOW; the content is OWNER |
| 12 | **No reviews at all** | Five reviews give 270% higher purchase likelihood than zero; most of the effect comes in the first 5–10 ([Spiegel](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)) | High | Send a post-purchase email and WhatsApp 21 and 42 days after delivery (after the ramp period). Until reviews exist, show "Be the first to review after 6 weeks" and practitioner notes, not empty stars. NOW (flow); OWNER (sending) |
| 13 | **Surprise costs at the end** | Extra costs 40%, can't see total up front 12% ([Baymard](https://baymard.com/lists/cart-abandonment-rate)) | High | Delivery cost and free-delivery threshold shown on the PDP, in the cart drawer and in the header bar, with a progress meter in the drawer. The current `SHIPPING` config has no rates; OWNER sets them |
| 14 | **Slow or uncertain delivery and bad tracking** | "Delivery was too slow" 20% ([Baymard](https://baymard.com/lists/cart-abandonment-rate)); The Courier Guy TrustIndex 3.9/10, top complaint tracking and communication ([Hellopeter](https://www.hellopeter.com/the-courier-guy)); Dis-Chem: "undelivered online orders" a consistent pattern ([Hellopeter](https://www.hellopeter.com/dis-chem)) | High | Delivery date range by province on the PDP and at checkout ("Gauteng: 2–3 working days"). An order status page in plain language. A WhatsApp update when the order is dispatched. OWNER (courier SLAs) |
| 15 | **Distrust of the courier or returns provider** | 86% of SA shoppers won't buy from a retailer if they don't trust its delivery and returns provider ([ITWeb on DHL 2025](https://www.itweb.co.za/article/delivery-headaches-hamper-sa-e-commerce-sector/KzQenMjya137Zd2r)) | High | Name the courier at checkout and offer a pick-up point option (Pargo has 4,000+ points including Clicks stores ([Pargo](https://pargo.co.za/)); Pudo has about 1,100–1,200 lockers ([IOL](https://iol.co.za/business-report/companies/2023-05-01-comparing-pudo-pargo-paxi-and-postnet-for-parcel-delivery/))). OWNER (contract) |
| 16 | **Payment trust and fraud fear** | 19% abandon from distrust with card details ([Baymard](https://baymard.com/lists/cart-abandonment-rate)); 68% of SA card fraud losses are card-not-present ([TechCabal](https://techcabal.com/?p=163270)); 76% would feel safer with alerts ([Visa](https://www.visa.com/en-za/newsroom/ai-shopping-fraud-study-south-africa)) | High | Keep PayFast and EFT. Next to the pay button, explain the redirect ("You'll finish on PayFast's secure page; we never see your card"), show a registered company name and number, and add a WhatsApp line to confirm EFT details (EFT-swap scams are common). OWNER (company details) |
| 17 | **Forced account creation** | 18% of abandoners cite it ([Baymard](https://baymard.com/lists/cart-abandonment-rate)); 42% of sites ask for an account before the order ([Baymard](https://baymard.com/blog/delayed-account-creation)); Dis-Chem complaints about "verification codes that never arrive" ([Hellopeter](https://www.hellopeter.com/dis-chem)) | Med | Guest checkout by default. Offer "Save my details" with one tap on the confirmation page. Use magic-link sign-in, not passwords or OTP-only login. NOW |
| 18 | **"Can I return it if it doesn't suit me or I react?"** | Clicks: cosmetics "cannot be returned, except where defective" ([Clicks](https://help.clicks.co.za/support/solutions/articles/80000958532-returns)); Dermalogica SA accepts returns for a reaction with an explanation and photos ([Dermalogica](https://dermalogica.co.za/en-na/pages/returns-policy)); Clicks/Hellopeter dispute over opened goods ([Hellopeter](https://www.hellopeter.com/clicks/reviews/clicks-promise-is-a-lie-not-accepting-returns-28445138-3c72-4ada-b86c-c0941dadba94)); "Returns policy wasn't satisfactory" 13% ([Baymard](https://baymard.com/lists/cart-abandonment-rate)) | High | A plain-language **"If your skin reacts"** promise: stop use, send a photo on WhatsApp, and get a practitioner reply plus a replacement, credit or refund, at the owner's discretion within a stated window. Put a one-line summary beside Add to Cart. OWNER (the policy itself; CPA s56 defect rights apply regardless ([Michalsons](https://www.michalsons.com/blog/returns-under-the-consumer-protection-act/9191))) |
| 19 | **Wrong, missing or damaged items** | LookFantastic: wrong items and "an empty bottle" ([Trustpilot](https://uk.trustpilot.com/review/www.lookfantastic.com)); The Ordinary: "I only received one item when I purchased two" ([Trustpilot](https://uk.trustpilot.com/review/theordinary.com)); Clicks gives only 7 days to report missing items ([Clicks](https://help.clicks.co.za/support/solutions/articles/80000958634-what-happens-if-a-product-is-missing-from-my-order-)) | Med | Packing checklist printed on the order slip with product photos. A "Something wrong with my order?" link in the dispatch message that opens WhatsApp with the order number prefilled. OWNER (process) |
| 20 | **Can't reach a human** | LookFantastic: "No telephone number" ([Trustpilot](https://uk.trustpilot.com/review/www.lookfantastic.com)); Dis-Chem: automated replies only ([Hellopeter](https://www.hellopeter.com/dis-chem)) | Med | WhatsApp is already there. Show reply hours and a realistic response time next to the button ("Usually replies within a few hours, Mon–Sat"). OWNER (hours) |
| 21 | **Unclear size and value** | Baymard: show unit price alongside package price; "I'll need lowest price per milliliter" ([Baymard](https://baymard.com/blog/price-per-unit)) | Med | Show size on every card ("30 ml") and price per 10 ml on the PDP. Calculable NOW from `size` and `price` (for example, Vitamin A 3% Serum R760 / 30 ml ≈ R253 per 10 ml). Tinted SPF Pearl is missing its size in the data; fix that |
| 22 | **Search fails on concern queries** | 56% of leading sites fail to support how shoppers search; symptom queries are one of four commonly unsupported types ([Baymard](https://baymard.com/research/ecommerce-search)); 46% don't support thematic queries ([Baymard query types](https://baymard.com/blog/ecommerce-search-query-types)) | Med | A small client-side search over 42 products plus concerns and actives, with synonyms ("pigmentation" → dark spots, melasma; "retinol" → vitamin A; "pimples" → acne). It returns a concern page before product cards. NOW |
| 23 | **Too many look-alike products** | The evidence on choice overload is contested: a meta-analysis found a near-zero average effect with high variance ([Scheibehenne et al.](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf)). Pages with confusing near-duplicates still cost decisions | Med | Group variants under one card ("Vitamin A Serum · 3% / 5%"; "Tinted SPF · 7 shades"). That turns 42 SKUs into about 33 cards, with clear "Choose this if…" lines. NOW (the `FAMILIES` data exists) |
| 24 | **Quizzes that feel like surveys or gate the result behind an email** | "If a question doesn't get the shopper closer to the right product, it probably shouldn't be there"; fewer than about 5 questions ([Shopify Community](https://community.shopify.com/t/the-more-product-finder-quizzes-i-see-the-more-convinced-i-am-that-most-of-them-die-at-question-3/646767)); email walls called "a fundamental UX flaw" ([Revenue Hunt](https://revenuehunt.com/why-popups-are-walls-and-quizzes-are-doors-rethinking-lead-capture-for-dtc/)) | Med | Routine finder: 4 questions at most, a live "12 → 5 → 3 matches" counter, results shown immediately, a shareable result URL, and an optional "Email me this routine" after the results. NOW |
| 25 | **Heavy, slow pages; autoplay; carousels** | Carousel content is missed even in first position ([NN/g via Yale](https://usability.yale.edu/usability-best-practices/hero-imagescarousels)); autoplay disorients ([Section508.gov](https://www.section508.gov/blog/avoid-auto-playing-content/)); 1 GB ≈ R20.50 (2025, one measure) ([ITWeb](https://www.itweb.co.za/article/sas-1gb-data-prices-still-higher-than-african-counterparts/P3gQ2MGAXBRvnRD1)) | Med–High | No auto-rotating carousels. Video only on tap, with a poster image and `preload="none"`. Respect `Save-Data` ([MDN](https://developer.mozilla.org/docs/Web/HTTP/Headers/Save-Data)). Performance budget as in the design report. NOW |
| 26 | **Out of stock with nowhere to go** | Dis-Chem complaints about out-of-stock items ([Hellopeter](https://www.hellopeter.com/dis-chem)); `inStock` field exists in the catalogue | Med | "Notify me" by WhatsApp or email, plus a "closest alternative" chosen by the practitioner (same range or same active). NOW (UI); OWNER (alternative mapping) |
| 27 | **Gifts or promotions that aren't delivered as promised** | Cult Beauty: a promised goody bag couldn't ship to the reviewer's country ([Trustpilot](https://uk.trustpilot.com/review/www.cultbeauty.co.uk)); Glossier: gift message and pouch missing ([r/glossier mirror](https://reddit.birdcat.cafe/r/glossier/comments/1i31x24/i_miss_when_i_got_glossier_in_actual_boxes)) | Low | Only promise what fulfilment can guarantee. Show the selected sample or gift note on the order confirmation and packing slip. OWNER |
| 28 | **Load-shedding** (downgraded) | 550+ consecutive days without load-shedding by November 2026; local load reduction continues ([SAnews](https://www.sanews.gov.za/node/85844)) | Low | Keep the cart in `localStorage` and make payment resumable. No special "load-shedding mode" needed |

---

## 3. Delight catalogue

Each entry covers: what it is, who does it well, why it works, risks, and an implementation spec for this stack. **Status** is **NOW** (honest with current data) or **OWNER** (needs real input). Motion values follow the design report's principles: short, eased and purposeful. Default easing for UI is `cubic-bezier(0.2, 0, 0, 1)`.

### D1. Shade ladder for Tinted SPF
- **What.** A single "Tinted SPF" PDP with seven circular chips in depth order, Pearl to Tawny. Selecting a chip updates the name, the descriptor, the image and the URL (`?shade=honey`). The gallery shows that shade's swatch. On mobile, the shade strip sits *inside* the gallery so the user never scrolls away from the image.
- **Who does it well.** Fenty's shade finder covers its whole complexion range and is paired with try-on ([Fenty](https://www.fentybeauty.com/shade-finder.html)). Its accuracy is mixed in user anecdotes ([Sephora Community](https://community.sephora.com/t5/Makeup-Is-Life/Shade-Finder/m-p/4445185/highlight/true)).
- **Why it works.** It removes Baymard's two mobile failures: a shade overview kept apart from the images, and drop-down shade selection ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)).
- **Risks.** Chip colours that don't match the real product make the problem worse. The finder-to-PDP mismatch ("That's not the shade y'all gave me") came from exactly this ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)).
- **Spec.** Use a `<fieldset>` of radio inputs styled as 44×44 px chips, with a visible label under the selected chip. Chip fill comes from a colour sampled from the *owner's daylight swatch photo*, not invented. Until then, use neutral outline chips that carry only the name. Switching to the new image is a 180 ms crossfade on `opacity`. `history.replaceState` keeps the shade shareable. Reduced motion: an instant swap. Cost: negligible.
- **Status.** Ladder NOW (names only); colours, descriptors and photos OWNER.

### D2. "Match me on WhatsApp" shade consult
- **What.** A secondary button inside the shade ladder: "Not sure? Send a daylight selfie (no makeup, near a window) and we'll suggest a shade." It opens `wa.me` with a prefilled message naming the product.
- **Who does it well.** Brand chat consults are standard in SA retail. The evidence here is Baymard's point that shoppers need a way to *confirm* a choice ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)). There is no direct benchmark for WhatsApp shade matching.
- **Why it works.** It is a human version of a shade finder, with practitioner credibility and no AI accuracy claims.
- **Risks.** Response times. POPIA: people are sending face images, so state how they are used and deleted.
- **Spec.** Build the URL as `https://wa.me/27716380885?text=` plus the encoded message. Add a microcopy line about privacy. No motion.
- **Status.** NOW (the WhatsApp number is in `site.ts`); OWNER sets reply hours and the privacy line.

### D3. Strength and stage stepper
- **What.** A segmented control for the Vitamin A 3%/5%, Vitamin C 20%/30% and Transform Stage 1–3 families. A small "where you are" ladder sits under it: "Start → Step up after one bottle".
- **Who does it well.** Medik8's Crystal Retinal progression and guide ([Medik8](https://www.medik8.com/pages/when-and-how-you-should-increase-your-retinol-strength)).
- **Why it works.** Choosing a strength becomes a decision with a reason. It also guards against the most common route to irritation, which is starting too strong.
- **Risks.** Being paternalistic toward experienced users. Keep it a soft prompt, never a block.
- **Spec.** Radio group with a sliding indicator: one absolutely positioned pill, moved with `transform: translateX()` over 220 ms. Choosing the higher strength shows an inline note ("Most people start at 3%. Finished a bottle of 3%? Then 5% is your next step.") with `role="status"`. Reduced motion: the indicator jumps. Cost: negligible. Data: `FAMILIES` plus the how-to-use text.
- **Status.** NOW.

### D4. "Your first six weeks" ramp calendar
- **What.** On retinoid PDPs and in the order confirmation email, a six-week grid of evening dots. Week 1 shows every third evening, weeks 2–3 every second, and from week 4 "as tolerated", taken directly from Vivanté's instructions. Options: "Add to my calendar" (.ics) and "Remind me on WhatsApp".
- **Who does it well.** No major brand ships this as a visual calendar that I could verify. The guidance it puts into an interface is everywhere ([The INKEY List](https://www.theinkeylist.com/blogs/news/retinol-purge); [NBC Select](https://www.nbcnews.com/select/shopping/skin-purging-vs-breakouts-rcna261398)).
- **Why it works.** It speaks to fear of reactions (friction 6), builds habit, and gives a natural review moment at week 6.
- **Risks.** It reads as medical advice. Keep the wording to the brand's own instructions and have it signed off by Dr. Aniali. Include the pregnancy caution from `cautions`.
- **Spec.** A server component renders a 6×7 CSS grid. Dots are `<span>` elements with `aria-hidden`, and a text summary goes in a visually hidden list. On scroll into view, dots fill week by week with a 40 ms stagger per week (IntersectionObserver adds a class; CSS `transition: background-color 200ms`). Reduced motion: shown filled. The .ics file is generated client-side as a recurring `VEVENT` with `RRULE:FREQ=DAILY;INTERVAL=3;COUNT=5`, and so on. Cost: about 2 KB JS.
- **Status.** NOW (text exists), pending practitioner sign-off.

### D5. AM / PM routine toggle with order of application
- **What.** On routine pages and in the routine finder results, a two-state toggle ("Morning ☼ / Evening ☾") that reorders the routine steps: Cleanse → Treat → Moisturise → SPF in the morning; Cleanse → Vitamin A → Moisturise in the evening. Each step links to its product.
- **Who does it well.** The Ordinary's regimen guidance splits actives by AM and PM ([The Ordinary](https://theordinary.com/en-pl/blog/mastering-skincare-routine-guide.html)), and reviewers like its compatibility tool ([Trustpilot](https://uk.trustpilot.com/review/theordinary.com)).
- **Why it works.** Vivanté's rules are time-specific ("Vitamin A… should only ever be used at night"). Showing that visually prevents misuse.
- **Risks.** Over-designed day/night theming. Keep it to a subtle tint shift.
- **Spec.** A `role="tablist"` with two tabs. Steps reorder with the FLIP technique: measure, `transform`, then animate over 260 ms. Or, more simply, crossfade two pre-rendered lists. The background tint moves between `--paper` and a 4% darker evening tone over 300 ms. Reduced motion: instant. Cost: under 1 KB.
- **Status.** NOW (`regimes.ts` and how-to-use).

### D6. Pairing note and cart clash check
- **What.** On each PDP, a three-row block: **Works with** (chips), **Alternate nights with**, **Don't layer with**. In the cart drawer, if two items clash, a calm inline note: "Vitamin A + Resurfacing Lotion: use on alternate evenings. Both are in your routine card."
- **Who does it well.** The Ordinary's published conflict rules ([The Ordinary](https://theordinary.com/blog/definitive-guide-using-retinoids.html)). Paula's Choice's ingredient checker also suggests alternatives ([Retail Dive](https://www.retaildive.com/news/paulas-choice-launches-skincare-ingredient-checker/649129)).
- **Why it works.** It answers the "can I use these together?" question that otherwise goes to Google or WhatsApp, and it turns cross-sell into care rather than an upsell.
- **Risks.** Wrong rules do harm. Never block a purchase. Never describe a clash as dangerous unless it is.
- **Spec.** A `pairings.ts` map keyed by active class (`retinoid`, `aha`, `laa`, `bha`, `benzoyl`) with practitioner-approved rules. Products are tagged by class. The cart drawer computes clashes with a pure function. The note appears with a 160 ms height and opacity reveal (`grid-template-rows: 0fr → 1fr`). Reduced motion: no animation. Cost: under 1 KB.
- **Status.** UI NOW; rules OWNER (Dr. Aniali).

### D7. Honest value line: size and price per 10 ml
- **What.** Cards show "30 ml". PDPs show "R253 per 10 ml" quietly beside the price. Kits show the saving against buying items separately, computed from real prices.
- **Who does it well.** Grocery leaders. Baymard found 86% of sites fail on unit price ([Baymard](https://baymard.com/blog/price-per-unit)).
- **Why it works.** Premium serums are easier to justify when the per-use maths is visible. It also signals honesty.
- **Risks.** A "per day" cost needs usage assumptions, so leave it out until the owner gives pump or pea-size estimates.
- **Spec.** A pure formatter: `price / parseFloat(size) * 10`, shown only when the unit is ml or g. Capsules: "R6.13 per capsule" for Calm (R368 / 60). No motion.
- **Status.** NOW (Pearl's size is missing; fix the data).

### D8. Delivery and cost clarity bar
- **What.** In the cart drawer: a progress meter toward free delivery ("R180 away from free delivery"), the courier name, and a delivery estimate by province. The same estimate appears under Add to Cart on the PDP.
- **Who does it well.** LookFantastic and Cult Beauty get most praise for speed ("Delivered in 24 hours") ([Trustpilot](https://uk.trustpilot.com/review/www.cultbeauty.co.uk)). Faithful to Nature for "super quick and cheap delivery" ([Hellopeter](https://www.hellopeter.com/faithful-to-nature)).
- **Why it works.** It speaks directly to the 40% "extra costs" and 12% "couldn't see total" reasons for abandonment ([Baymard](https://baymard.com/lists/cart-abandonment-rate)).
- **Risks.** Wrong estimates are worse than none. Show ranges.
- **Spec.** A `<meter>`-like bar using `transform: scaleX()` on an inner span over 400 ms when the subtotal changes. Province is taken from saved checkout data, or from a one-tap selector. Reduced motion: instant. Cost: negligible.
- **Status.** UI NOW; rates, threshold and SLAs OWNER (the current `SHIPPING` has none).

### D9. Authenticity and freshness panel
- **What.** A compact panel near the price: a shield icon and "Authorised Vivanté distributor · Sourced from the brand · Batch and expiry printed on every pack". It expands to explain how to read the batch code and what shelf life to expect on arrival.
- **Who does it well.** Which? advises buying "directly from the brand, an affiliated retailer or an approved stockist" ([Which?](https://www.which.co.uk/news/article/at-least-two-thirds-of-cosmetics-we-bought-from-online-marketplaces-are-likely-counterfeits-a6DmA3P3BjhV)). Cult Beauty reviewers mention "products are genuine" as praise ([Trustpilot](https://uk.trustpilot.com/review/www.cultbeauty.co.uk)).
- **Why it works.** In a market where marketplace fakes make the news, provenance is a feature in its own right.
- **Risks.** Every line must be literally true. Do not say "guaranteed fresh" without a minimum shelf life.
- **Spec.** Native `<details>`/`<summary>` with a 200 ms height transition (`interpolate-size: allow-keywords` where supported; it falls back to instant). No JS.
- **Status.** OWNER (confirmation of each claim, ideally Vivanté's authorisation).

### D10. Reviews with skin profile and filters
- **What.** Each review shows a profile line ("Combination · Deep skin · Pigmentation · Used 8 weeks"). Filter chips sit above the reviews. The star distribution is always visible. A "Verified purchase" label appears only when the order matches.
- **Who does it well.** Sephora's review form collects skin tone and type ([Sephora](https://www.sephora.com/beauty/ratings-reviews)). Baymard Standards #3192 and #3195 ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)).
- **Why it works.** It answers "does this work on skin like mine?", which matters especially for deeper tones and the SPF shades.
- **Risks.** Seeding, filtering or AI-writing reviews is illegal under the FTC rule in the US ([FTC](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials)) and destroys trust. Peak purchase likelihood comes at 4.0–4.7 stars, not 5.0 ([Spiegel](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales)), so negative reviews help.
- **Spec.** Filter chips are toggle buttons with `aria-pressed`. The list filters client-side, and an `aria-live="polite"` count announces "Showing 4 of 11". The review form is a route handler that stores to the owner's chosen backend. Cost: small.
- **Status.** Form and UI NOW; reviews OWNER (real customers only).

### D11. Texture moment on product cards
- **What.** On desktop hover, or on mobile when a card is long-pressed or reaches the centre of the viewport, the card image crossfades to a macro texture shot of that product (serum drop, gel, cream).
- **Who does it well.** Baymard: a secondary hover image makes it "much easier" to screen products. 70–76% of sites don't do it ([Baymard](https://baymard.com/blog/secondary-hover-information)).
- **Why it works.** Texture is the closest thing online to swatching in a store. It also adds sensory richness without video.
- **Risks.** Stock texture photos misrepresent the product. Hover doesn't exist on touch screens ([Baymard](https://baymard.com/blog/secondary-hover-information)).
- **Spec.** Two stacked `<Image>` elements; the second is `loading="lazy"` and only requested on `pointerenter` or when the card intersects at a 0.6 threshold on touch devices. `opacity` transition 240 ms. Under `@media (hover: none)`, show a small "Texture" thumbnail dot instead of auto-swapping. Reduced motion: an instant swap. Cost: one extra image per card, loaded only on intent, about 20–40 KB AVIF.
- **Status.** OWNER (product texture photography).

### D12. "Your first six weeks" expectation strip (PDP)
- **What.** A horizontal three-step strip: "Weeks 1–2: some dryness or flaking is common · Weeks 3–4: increase frequency · Week 6+: assess." The wording comes from `howToUse`/`sideEffects`. It differs from D4: this is a short summary near the purchase decision, while D4 is the full calendar.
- **Who does it well.** Retailer editorials such as Adore Beauty's purging guide ([Adore Beauty](https://www.adorebeauty.com.au/beautyiq/skin-care/purging-vs-breakouts/)) explain this, but rarely on the PDP itself.
- **Why it works.** It sets expectations, so early dryness is less likely to lead to giving up, a refund request or a one-star review.
- **Risks.** Implying results. Describe only *process*, never outcomes, in line with the claims guide in the strategy report.
- **Spec.** CSS `scroll-snap` on mobile, a three-column grid on desktop. The progress line fills with a scroll-driven animation (`animation-timeline: view()`), now Baseline across Chrome, Safari 26 and Firefox 159 ([web-features](https://web-platform-dx.github.io/web-features-explorer/features/scroll-driven-animations)). Use `@supports` as a fallback, plus a static fill. Reduced motion: static.
- **Status.** NOW, with sign-off.

### D13. Faster routine finder (four questions, live match count)
- **What.** The existing concern finder, reworked: (1) main concern, (2) skin feel (oily, dry, combination, sensitive), (3) experience with actives, (4) optional pregnancy or breastfeeding check, which removes Vitamin A. A counter shows matches narrowing after every answer. Results appear immediately as an AM/PM routine (D5) with a total price and kit saving. "Email me this" is optional and comes afterwards.
- **Who does it well.** Typology's diagnostic outputs a minimal routine ([Typology](https://us.typology.com/support/how-it-works---diagnostic)). Rhode's homepage directs people to a quiz ([Medium analysis](https://medium.com/marketing-in-the-age-of-digital/why-rhodes-website-sets-the-gold-standard-for-luxury-skincare-a-masterclass-in-minimalist-design-f43aed71bc40)).
- **Why it works.** Fewer than five questions that each change the result, plus a sense of "progress after every answer" ([Shopify Community](https://community.shopify.com/t/the-more-product-finder-quizzes-i-see-the-more-convinced-i-am-that-most-of-them-die-at-question-3/646767)).
- **Risks.** Over-claiming personalisation. Call it a "starting routine", not a diagnosis. The pregnancy question must be optional and must not be stored.
- **Spec.** One client component with state in the URL (`?c=pigmentation&s=oily&x=new`) so results are shareable on WhatsApp. Step transition: outgoing card `opacity 0` plus `translateY(-8px)` over 160 ms, incoming over 220 ms. The counter uses `font-variant-numeric: tabular-nums` and a 200 ms vertical tick. Reduced motion: crossfade only. Cost: about 4 KB.
- **Status.** NOW.

### D14. Add-to-cart feedback that confirms and suggests
- **What.** On tap, the button label morphs "Add to bag" → spinner (only if over 300 ms) → "✓ Added". The header bag count bumps. The drawer opens showing the item, the delivery bar (D8), any clash note (D6) and one "completes your routine" suggestion.
- **Who does it well.** Rhode's quick add and sticky CTAs are cited as strengths ([Medium analysis](https://medium.com/marketing-in-the-age-of-digital/why-rhodes-website-sets-the-gold-standard-for-luxury-skincare-a-masterclass-in-minimalist-design-f43aed71bc40)).
- **Why it works.** Clear system status. One relevant suggestion, rather than a carousel of upsells.
- **Risks.** Flying-image effects feel gimmicky and get in the way on mobile. Skip them.
- **Spec.** Fix the button width to prevent layout shift. The label swaps with a 150 ms crossfade. The count bump is `scale(1) → 1.15 → 1` over 300 ms using `cubic-bezier(0.34, 1.56, 0.64, 1)` on a small badge only. The drawer slides in with `transform` over 280 ms (it already exists). An `aria-live` region announces "Added Vitamin A 3% Serum. Bag total R760." Reduced motion: no bump, and the drawer fades. Cost: negligible.
- **Status.** NOW.

### D15. Choose-your-sample at checkout
- **What.** A row of two or three sachet options before payment: "Add a free sample: Hydrating Cleanse · Barrier Cream · Antioxidant Serum." Pick one.
- **Who does it well.** Baymard: samples "build loyalty and make checkout memorable", and participants said "I love free samples!" (Standards #3242, #3245, #3251) ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)). Cult Beauty's gifts are "a lovely surprise" ([Trustpilot](https://uk.trustpilot.com/review/www.cultbeauty.co.uk)).
- **Why it works.** It lowers the risk of trying a second range and gives a reason to come back.
- **Risks.** Stock-outs leading to unkept promises (friction 27).
- **Spec.** A radio card group. The selected card gets a 1.5 px ring and a tick (120 ms). The choice is shown on the confirmation page and the packing slip. Cost: negligible.
- **Status.** OWNER (sachet stock).

### D16. Gift note and the handwritten touch
- **What.** A "This is a gift" toggle in the cart: hide prices on the slip, add a 200-character note, and send the order with a handwritten card.
- **Who does it well.** Faithful to Nature: "the handwritten note for the smallest orders adds a lovely touch" ([Hellopeter](https://www.hellopeter.com/faithful-to-nature)). Le Labo's personalised labels ([Le Labo](https://www.lelabofragrances.com/gifts/personalized-gifts.html)).
- **Why it works.** It costs very little and shows up in reviews.
- **Risks.** Forgetting it in fulfilment (the Glossier gift-message complaint).
- **Spec.** A `<details>` expand with a textarea and character counter (`aria-live`). Stored in the order notes. No motion beyond the expand.
- **Status.** Field NOW; handwritten process OWNER.

### D17. Shared-element page transitions (card → PDP)
- **What.** Tapping a product card morphs its image into the PDP hero. The rest of the page fades.
- **Who does it well.** Native-app patterns. In the browser, cross-document View Transitions are shipped in Chrome 126+ and Safari 18.2+, with partial support in Firefox ([caniuse](https://caniuse.com/cross-document-view-transitions)). React 19 / Next.js support `<ViewTransition>` experimentally.
- **Why it works.** It keeps spatial continuity ("I'm looking at the thing I tapped") and makes the site feel considered and calm.
- **Risks.** Janky on low-end Android if overused. Name only one element per transition. Never block navigation.
- **Spec.** `@view-transition { navigation: auto; }` in global CSS, with `view-transition-name: product-<slug>` on both the card image and the PDP hero. Duration 280 ms, using the default easing. Wrap in `@media (prefers-reduced-motion: no-preference)`. Unsupported browsers simply navigate. Cost: zero JS.
- **Status.** NOW.

### D18. Tap-to-explain ingredient list
- **What.** In the full INCI list on PDPs, actives that exist in `actives.ts` are underlined. Tapping one opens a popover with a one-line explanation and a link to The Actives page.
- **Who does it well.** Paula's Choice ingredient dictionary and checker ([Paula's Choice](https://www.paulaschoice.com.au/ingredient-dictionary)). Baymard's Stylevana participant couldn't find nourishing ingredients that were listed, and didn't add to cart ([Baymard](https://baymard.com/blog/health-and-beauty-ux-research)).
- **Why it works.** It makes the "medically researched ingredients" claim checkable at the point of doubt.
- **Risks.** Rating ingredients "good" or "bad" goes into claims territory. Explain, don't rate.
- **Spec.** Match INCI tokens against active synonyms at build time. Use the native Popover API (`popover` attribute plus a `<button popovertarget>`) with CSS anchor positioning where supported, falling back to a bottom sheet on mobile. 140 ms fade. Cost: zero JS for the popover.
- **Status.** NOW.

### D19. Data-light mode by default
- **What.** No autoplay anywhere. Video only on tap, with a poster image. AVIF images at correct sizes. Under `Save-Data: on`, serve the lowest image tier and skip decorative media.
- **Who does it well.** web.dev's Save-Data guidance ([web.dev](https://web.dev/articles/optimizing-content-efficiency-save-data)).
- **Why it works.** Data costs money in SA ([ICASA tariff report](https://www.icasa.org.za/uploads/files/2025-26-FY-Q4-Bi-Annual-Tariff-Analysis-Report-For-Publication-23032026.pdf)). A fast site reads as a trustworthy one.
- **Risks.** `Save-Data` support is narrow and experimental ([MDN](https://developer.mozilla.org/docs/Web/HTTP/Headers/Save-Data)). Treat it as a bonus, not the main approach.
- **Spec.** Middleware reads the `Save-Data` header and sets a cookie that `next/image` `sizes` and quality logic read. Add `Vary: Save-Data`. Videos use `<video preload="none" poster>`.
- **Status.** NOW.

### D20. Plain-language order tracker
- **What.** `/order/[id]` shows four steps (Paid → Packed → With courier → Delivered), each with a date, the courier tracking link, and a "Something's wrong" WhatsApp button prefilled with the order number.
- **Who does it well.** This is the main gap SA couriers are criticised for: tracking and communication is the top complaint against The Courier Guy ([Hellopeter](https://www.hellopeter.com/the-courier-guy)).
- **Why it works.** People blame the shop for courier failures. Hellopeter's own guide says the claim is with the shop ([Hellopeter guide](https://www.hellopeter.com/blog/complaints/how-to-resolve-courier-guy-complaints)). Visible status reduces "where is my order?" messages.
- **Risks.** A stale status is worse than none. Only show steps the owner actually updates.
- **Spec.** A progress line using `transform: scaleX()` (300 ms) on load, with step dots. Server-rendered from the order record. Reduced motion: static.
- **Status.** UI NOW; status updates OWNER.

### D21. Before and after comparison slider
- **What.** A drag or keyboard slider comparing two consented photos taken under the same lighting at weeks 0 and 12.
- **Who does it well.** Accessible pattern from Cloud Four: a native range input over the images ([Cloud Four](https://cloudfour.com/thinks/building-an-accessible-image-comparison-web-component/)).
- **Why it works.** For cosmeceuticals it is the strongest visual proof there is.
- **Risks.** It is high-risk for claims and authenticity. Retouched or mismatched-lighting photos are deceptive. It needs written consent, date and product disclosure, and the claims guidance from the strategy report.
- **Spec.** `<input type="range">` with a label ("Compare before and after"), visible "Before" and "After" labels, a 44 px handle and a focus ring. CSS `clip-path: inset(0 calc(100% - var(--pos)) 0 0)` on the top image. No animation on load.
- **Status.** OWNER (real, consented, unedited photos). **Later.**

### D22. Replenishment nudge
- **What.** "Running low? Your 30 ml Vitamin A usually lasts about N weeks," with a one-tap reorder link by email or WhatsApp.
- **Who does it well.** Common in DTC beauty email flows. I found no verified public benchmark for its uplift, so treat any vendor figure as unverified.
- **Why it works.** It creates a habit loop for consumables. Vivanté's "complete one bottle, then step up" fits it well: the reorder can be the step up.
- **Risks.** Guessing how long a product lasts. The owner must supply usage-based estimates.
- **Spec.** Scheduled from the order date plus an estimate per product. The reorder link deep-links to a prefilled cart (`/cart?add=slug`).
- **Status.** OWNER (estimates and messaging). **Next.**

---

## 4. Prioritised build list

The ranking is impact on the top friction points relative to effort for this codebase. The **Build now** items are all honest with current data or need only small owner confirmations.

### Build now (top 10)

1. **Variant grouping, shade ladder and strength stepper (D1, D3; friction 2, 4, 8, 23).** One Tinted SPF PDP with seven radio chips (names only until real swatch photos exist) and the shade in the URL. Segmented 3%/5%, 20%/30% and Stage 1–3 control with a soft "start at 3%" note. Data source: `FAMILIES`.
2. **"Your first six weeks" ramp, as a strip and a calendar (D4, D12; friction 6).** A grid built from Vivanté's own how-to-use text, with an .ics download and a pregnancy caution; scroll-driven fill with a static fallback. Wording signed off by Dr. Aniali.
3. **Pairing notes and cart clash check (D6; friction 7).** A `pairings.ts` rule map by active class, PDP "Works with / Alternate nights" rows, and a gentle note in the cart drawer; never blocks. Rules signed off by Dr. Aniali.
4. **Routine finder v2 (D13, D5; friction 1, 24).** Four questions, a live match counter, URL state, instant AM/PM routine results with a kit total, and an optional email afterwards.
5. **Add-to-cart feedback and an informative drawer (D14, D8; friction 13).** Label morph to tick, badge bump, `aria-live` announcement, and a drawer with a free-delivery meter and one routine suggestion. Needs owner shipping rates to be meaningful.
6. **Value line: size on cards and price per 10 ml (D7; friction 21).** A pure formatter over `size` and `price`; capsules priced per capsule; fix Pearl's missing size.
7. **Concern-aware instant search (friction 22).** Client-side index of 42 products plus concerns and actives, with a synonym map (pigmentation, melasma, pimples, retinol); concern pages ranked first.
8. **Trust strip next to the price and the pay button (D9, friction 9, 16, 18).** Authorised distributor and batch/expiry line, a one-line "If your skin reacts" promise, and PayFast redirect copy with company registration. Every claim confirmed by the owner before launch.
9. **Shared-element card → PDP transitions (D17).** `@view-transition` plus `view-transition-name` per slug; reduced-motion guarded; zero JS.
10. **Tap-to-explain ingredients (D18) and guest-first checkout (friction 17).** Popover API on INCI actives from `actives.ts`; checkout with no account wall and "save my details" offered after payment.

### Next (after owner inputs arrive)

- **Real shade swatches and descriptors** (arm swatch plus face for each shade, depth and undertone words), which complete D1. Highest-value photography job.
- **Verified reviews with skin profile filters (D10)** and review requests at 21 and 42 days.
- **Delivery estimates by province and the order tracker (D8, D20)**, with courier SLAs and a pick-up point option (Pargo or Pudo).
- **Texture images on cards (D11)** and in-hand scale shots for each pack size.
- **Choose-your-sample (D15)** and **gift note with handwritten card (D16)**.
- **WhatsApp shade match (D2)**, with reply hours and a privacy line.
- **Out-of-stock "notify me" and practitioner-chosen alternative** (friction 26).

### Later

- **Before and after slider (D21)**, only with consented, unedited, disclosed photos.
- **Replenishment nudges (D22)**, once usage estimates exist.
- **Data-light refinements (D19)** beyond the defaults, such as `Save-Data` image tiers.
- **Account area "My routine"**: saved finder results, ramp progress and reorder, once enough repeat customers exist to justify accounts.

---

## 5. Notes on what *not* to build

- **AI or selfie shade matching.** Users report mixed accuracy for Fenty's and similar tools ([Sephora Community](https://community.sephora.com/t5/Makeup-Is-Life/Shade-Finder/m-p/4445185/highlight/true)). Il Makiage's widely quoted "90% accuracy" has no stated basis ([Stylist](https://stylist.co.uk/beauty/make-up/il-makiage-foundation-quiz-review/422356)). With seven shades, a human match on WhatsApp is more honest and more on-brand.
- **Auto-rotating hero carousels and autoplay video.** Content gets missed, and autoplay costs data ([Baymard carousel](https://baymard.com/research-articles/homepage-carousel); [A11y Project](https://www.a11yproject.com/posts/never-use-auto-play/)).
- **Email-gated quiz results and entry popups.** These create friction at the moment of highest intent ([Revenue Hunt](https://revenuehunt.com/why-popups-are-walls-and-quizzes-are-doors-rethinking-lead-capture-for-dtc/)).
- **Fake urgency or social proof** ("12 people are viewing this"), and testimonials that aren't labelled. Both are prohibited under the FTC rule's fake social indicators provision ([FTC](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials)), and they go against the "considered" brand.
- **Flying-to-cart animations, parallax and heavy scroll-jacking.** These belong to Awwwards showcase sites. Aesop wins design awards, yet customers still criticise it for basic usability such as search ([Reviews.co.uk](https://www.reviews.co.uk/company-reviews/store/aesop)). Restraint plus usefulness beats spectacle.

---

## 6. Sources

**UX research**
- Baymard: Health & Beauty UX research summary: https://baymard.com/blog/health-and-beauty-ux-research
- Baymard: Health & Beauty research hub: https://baymard.com/research/health-and-beauty
- Baymard: Cart abandonment rate and reasons: https://baymard.com/lists/cart-abandonment-rate
- Baymard: Delayed account creation: https://baymard.com/blog/delayed-account-creation
- Baymard: Make guest checkout prominent: https://baymard.com/blog/make-guest-checkout-prominent
- Baymard: Price per unit: https://baymard.com/blog/price-per-unit
- Baymard: In-scale product images: https://baymard.com/blog/in-scale-product-images
- Baymard: Secondary hover information: https://baymard.com/blog/secondary-hover-information
- Baymard: E-commerce search research: https://baymard.com/research/ecommerce-search
- Baymard: Search query types: https://baymard.com/blog/ecommerce-search-query-types
- Baymard: Homepage carousel: https://baymard.com/research-articles/homepage-carousel
- Yale Usability (summarising NN/g on carousels): https://usability.yale.edu/usability-best-practices/hero-imagescarousels
- Section508.gov: Avoid auto-playing content: https://www.section508.gov/blog/avoid-auto-playing-content/
- A11y Project: Never use auto-play: https://www.a11yproject.com/posts/never-use-auto-play/
- Cloud Four: Accessible image comparison component: https://cloudfour.com/thinks/building-an-accessible-image-comparison-web-component/
- Spiegel Research Center: How online reviews influence sales: https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales
- Scheibehenne, Greifeneder & Todd (2010), choice overload meta-analysis: https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf
- Shopify Community: why product-finder quizzes fail: https://community.shopify.com/t/the-more-product-finder-quizzes-i-see-the-more-convinced-i-am-that-most-of-them-die-at-question-3/646767
- Revenue Hunt: popups vs quizzes: https://revenuehunt.com/why-popups-are-walls-and-quizzes-are-doors-rethinking-lead-capture-for-dtc/

**Customer voices and reviews**
- Hellopeter: Dis-Chem: https://www.hellopeter.com/dis-chem
- Hellopeter: Clicks: https://www.hellopeter.com/clicks/
- Hellopeter: Clicks delayed order review: https://www.hellopeter.com/clicks/reviews/repeated-delays-with-my-clicks-online-order-f92991b1-fe1c-4f3b-8f9c-770ce0c8b8f1
- Hellopeter: Clicks returns dispute: https://www.hellopeter.com/clicks/reviews/clicks-promise-is-a-lie-not-accepting-returns-28445138-3c72-4ada-b86c-c0941dadba94
- Hellopeter: Faithful to Nature: https://www.hellopeter.com/faithful-to-nature
- Hellopeter: The Courier Guy: https://www.hellopeter.com/the-courier-guy
- Hellopeter: Couriers industry: https://www.hellopeter.com/industries/transportation-logistics/couriers-delivery
- Hellopeter: Courier Guy complaints guide: https://www.hellopeter.com/blog/complaints/how-to-resolve-courier-guy-complaints
- Trustpilot: Cult Beauty: https://uk.trustpilot.com/review/www.cultbeauty.co.uk
- Trustpilot: LookFantastic: https://uk.trustpilot.com/review/www.lookfantastic.com
- Trustpilot: The Ordinary: https://uk.trustpilot.com/review/theordinary.com
- Trustpilot: Paula's Choice EU: https://au.trustpilot.com/review/www.paulaschoice-eu.com
- Refinery29: Reddit users on buying makeup online: https://www.refinery29.com/en-gb/2022/05/10986516/buying-makeup-online-reddit-testers
- Mumsnet: "Why is shopping online for skincare so bad" (title only; page blocked): https://www.mumsnet.com/talk/style_and_beauty/5384043-why-is-shopping-online-for-skincare-so-bad
- r/SkincareAddiction posting guidelines (mirror): https://reddit.rtrace.io/r/SkincareAddiction/wiki/postingguidelines
- r/glossier thread (mirror): https://reddit.birdcat.cafe/r/glossier/comments/1i31x24/i_miss_when_i_got_glossier_in_actual_boxes
- Sephora Community: Shade Finder thread: https://community.sephora.com/t5/Makeup-Is-Life/Shade-Finder/m-p/4445185/highlight/true
- Sephora: Ratings & reviews: https://www.sephora.com/beauty/ratings-reviews
- Reviews.co.uk: Aesop: https://www.reviews.co.uk/company-reviews/store/aesop

**Counterfeits, trust, payments, delivery (SA and global)**
- Which?: Counterfeit cosmetics on marketplaces: https://www.which.co.uk/news/article/at-least-two-thirds-of-cosmetics-we-bought-from-online-marketplaces-are-likely-counterfeits-a6DmA3P3BjhV
- Techpoint Africa: Takealot counterfeit allegations: https://techpoint.africa/news/takealot-faces-countefeit-allegations
- Briefly: SA shopper reaction to online skincare: https://briefly.co.za/people/213087-mama-woman-fumes-face-reacts-online-skincare-products-sa-astonished
- Briefly: Takealot makeup complaint: https://briefly.co.za/people/232487-dirty-woman-shares-makeup-ordeal-sas-biggest-online-retailer-sa-stunned
- ITWeb: Delivery headaches hamper SA e-commerce (DHL 2025): https://www.itweb.co.za/article/delivery-headaches-hamper-sa-e-commerce-sector/KzQenMjya137Zd2r
- DHL: 2026 E-commerce Trends Report: https://www.dhl.com/global-en/microsites/ec/ecommerce-insights/insights/reports/2026-ecommerce-trends-report.html
- Visa: SA AI shopping and fraud study: https://www.visa.com/en-za/newsroom/ai-shopping-fraud-study-south-africa
- TechCabal: Card fraud and online grocery: https://techcabal.com/?p=163270
- FTC: Final rule banning fake reviews: https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials
- Clicks: Returns: https://help.clicks.co.za/support/solutions/articles/80000958532-returns
- Clicks: Missing products: https://help.clicks.co.za/support/solutions/articles/80000958634-what-happens-if-a-product-is-missing-from-my-order-
- Dermalogica SA: Returns policy: https://dermalogica.co.za/en-na/pages/returns-policy
- Michalsons: Returns under the CPA: https://www.michalsons.com/blog/returns-under-the-consumer-protection-act/9191
- Pargo: https://pargo.co.za/
- IOL: Comparing Pudo, Pargo, Paxi and PostNet: https://iol.co.za/business-report/companies/2023-05-01-comparing-pudo-pargo-paxi-and-postnet-for-parcel-delivery/
- SAnews: Eskom recovery (550+ days without load-shedding): https://www.sanews.gov.za/node/85844
- ITWeb: SA 1 GB data prices: https://www.itweb.co.za/article/sas-1gb-data-prices-still-higher-than-african-counterparts/P3gQ2MGAXBRvnRD1
- ICASA: Bi-annual tariff analysis 2025/26 Q4: https://www.icasa.org.za/uploads/files/2025-26-FY-Q4-Bi-Annual-Tariff-Analysis-Report-For-Publication-23032026.pdf

**Shade, skin tone and actives**
- Cosmetics & Toiletries: Tuning foundation to Black skin tones: https://www.cosmeticsandtoiletries.com/formulas-products/article/21836736/color-corrected-perfectly-tuning-to-black-skin-tones
- Who What Wear: Best SPFs for dark skin: https://www.whowhatwear.com/uk/best-spfs-for-dark-skin
- Colorescience: Tinted sunscreen for dark skin: https://www.colorescience.com/blogs/blog/tinted-sunscreen-for-dark-skin-tones-how-to-find-a-shade-that-is-not-ashy
- Fenty Beauty: Shade finder: https://www.fentybeauty.com/shade-finder.html
- Stylist: Il Makiage quiz review: https://stylist.co.uk/beauty/make-up/il-makiage-foundation-quiz-review/422356
- NBC Select: Purging vs breakouts: https://www.nbcnews.com/select/shopping/skin-purging-vs-breakouts-rcna261398
- Yahoo / dermatologists on purging: https://www.yahoo.com/lifestyle/skin-breaking-just-purging-heres-234541567.html
- Lab Muffin: Purging vs breakouts: https://labmuffin.com/purging-vs-breakouts-ditch-skincare/
- The INKEY List: Retinol purge: https://www.theinkeylist.com/blogs/news/retinol-purge
- Adore Beauty: Purging vs breakouts: https://www.adorebeauty.com.au/beautyiq/skin-care/purging-vs-breakouts/
- The Ordinary: Definitive guide to retinoids: https://theordinary.com/blog/definitive-guide-using-retinoids.html
- The Ordinary: How to build a regimen: https://theordinary.com/en-pl/blog/mastering-skincare-routine-guide.html
- Medik8: Crystal Retinal: https://us.medik8.com/products/crystal-retinal
- Medik8: When to increase retinol strength: https://www.medik8.com/pages/when-and-how-you-should-increase-your-retinol-strength
- Paula's Choice: Ingredient dictionary: https://www.paulaschoice.com.au/ingredient-dictionary
- Retail Dive: Paula's Choice ingredient checker: https://www.retaildive.com/news/paulas-choice-launches-skincare-ingredient-checker/649129
- Typology: Diagnostic: https://us.typology.com/support/how-it-works---diagnostic

**Design references and platform support**
- Medium: Rhode website analysis: https://medium.com/marketing-in-the-age-of-digital/why-rhodes-website-sets-the-gold-standard-for-luxury-skincare-a-masterclass-in-minimalist-design-f43aed71bc40
- Work & Co: Aesop: https://work.co/news/how-aesop
- Codrops: Designing TrueKind: https://tympanus.net/codrops/2025/06/25/designing-truekind-a-skincare-brands-journey-through-moodboards-motion-and-meaning/
- Le Labo: Personalised gifts: https://www.lelabofragrances.com/gifts/personalized-gifts.html
- caniuse: Cross-document view transitions: https://caniuse.com/cross-document-view-transitions
- web.dev: Same-document view transitions Baseline: https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available
- web-features: Scroll-driven animations: https://web-platform-dx.github.io/web-features-explorer/features/scroll-driven-animations
- WebKit: Scroll-driven animations guide: https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
- web.dev: Save-Data: https://web.dev/articles/optimizing-content-efficiency-save-data
- MDN: Save-Data header: https://developer.mozilla.org/docs/Web/HTTP/Headers/Save-Data
