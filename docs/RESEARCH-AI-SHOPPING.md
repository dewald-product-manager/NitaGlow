# AI search and AI shopping: what matters for Nita Glow (Dec 2026)

This is a summary of desk research done in December 2026, with sources. Vendor figures are labelled as vendor-reported.

## 1. Where shopping with AI stands

**Shoppers now start in AI assistants, and that traffic converts well.**
- Adobe, 2025 US holiday season: traffic from generative AI to retail sites was **up 693% year on year**, and it converted **31% better** than other traffic.
  - https://news.adobe.com/news/2026/01/adobe-holiday-shopping-season
- Salesforce (vendor data): AI and agents influenced about **20% of 2025 holiday sales**. Brands running their own agents grew 6.2%, against 3.9% for others.
  - https://www.salesforce.com/news/stories/2025-holiday-shopping-data/
- Amazon Rufus (company-reported): more than 300M users in 2025, and about $12B in incremental annualised sales.
  - https://ppc.land/amazons-ai-shopping-assistant-drove-12-billion-in-sales-for-2025/

**Buying *inside* the AI is still unsettled, and mostly limited to the US.**
- **ChatGPT** launched Instant Checkout in September 2025, then in March 2026 moved back to discovery, sending shoppers to merchants' own sites to pay.
  - https://www.digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/
- **Google** runs the Universal Commerce Protocol (UCP) and AI Mode "Buy", for US merchants only so far.
  - https://developers.google.com/merchant/ucp
- **Perplexity** offers Instant Buy with PayPal, in the US.

**What this means here:** in South Africa the lever is to be **found and recommended** by AI engines, and to convert well **on our own site** with a strong assistant. Don't build for in-chat checkout yet.

## 2. What makes an on-site shopping assistant convert

Patterns that work in beauty, from L'Oréal Beauty Genius, Sephora, Ulta and Estée Lauder:

1. **Answer the common questions instantly and correctly.** Do this from an approved answer bank before any AI.
2. **Guided diagnosis:** skin type, main concern, sensitivity, pregnancy, current actives.
3. **Routine building:** what goes on in the morning and evening, and in what order.
4. **Comparison:** 3% vs 5%, serum vs gel cream, 20% vs 30%.
5. **Add to bag from the chat,** including the whole routine.
6. **Store questions as well as beauty ones:** Ulta found shoppers ask about delivery, returns, stock and payment as often as they ask for advice.
7. **An easy route to a human.**

Sources:
- https://www.loreal.com/en/articles/science-and-technology/loreal-paris-beauty-genius/
- https://www.glossy.co/beauty/beauty-briefing-what-to-know-about-sephoras-and-ultas-ai-partnerships/
- https://www.elcompanies.com/en/news-and-media/newsroom/press-releases/2025/12-02-2025-121509645

No audited conversion lift has been published for any of these. L'Oréal reports "up to 70%" of users buy after the experience, which is self-reported.

## 3. What we built from this

| Pattern | In Nita now |
|---|---|
| Instant, correct answers | 33-question answer bank (`site/src/data/faq.ts`): vitamin A and C, layering, purging, pregnancy, SPF, sensitive skin, breakouts, pigmentation, eye care, supplements, delivery, Pudo/Pargo, instalments, returns, authenticity |
| Typo- and synonym-tolerant matching | "retinal", "vitamn c" and "pimples" all match. **"Did you mean …?"** appears; the shopper confirms, then the answer opens |
| Typeahead | Likely questions appear while typing; tapping one opens the answer |
| Shopping help | Every answer shows the right products with price, pregnancy flag and **one-tap Add to bag** |
| No match | Best-matching products, related questions, a routine link for concerns, and WhatsApp |
| AI fallback | Optional Qwen or Kimi answers, grounded in the catalogue (`docs/NITA-AI-SETUP.md`) |
| Human route | WhatsApp, prefilled with the question |
| Payment and delivery questions | Answered in the bank, and instalments are shown on product pages and in the bag |

## 4. Getting recommended by AI engines (GEO)

Google says AI Overviews and AI Mode need no special markup: structured data only has to match the page text.
- https://developers.google.com/search/docs/appearance/ai-features

What counts:

1. **Product and Offer structured data.** Price in ZAR, availability, SKU, brand. This is already on every product page, including shipping details.
2. **FAQ content visible on the page.** Next step: show the relevant answers from `faq.ts` on product and range pages, with matching FAQPage markup.
3. **A Google Merchant Center feed.** The same Google-format feed can later go to ChatGPT (chatgpt.com/merchants).
4. **Clear, factual product pages:** actives and strengths, skin type, how to use, cautions, all in cosmetic language.
5. **Server-rendered pages.** Done (Next.js).
6. **llms.txt:** optional. No AI engine is known to use it, and 97% of llms.txt files get no requests.
   - https://ahrefs.com/blog/llmstxt-study/

## 5. Guardrails (South Africa)

**Claims**
- Cosmetics are regulated under the Foodstuffs, Cosmetics and Disinfectants Act, and advertising under the ARB Cosmetic Code.
- A treatment or cure claim pushes a product toward medicines regulation (SAHPRA).
- So Nita talks about how skin **looks and feels**, never diagnoses, and refers shoppers to a doctor.

**POPIA**
- Skin conditions, pregnancy and medication are *special personal information*.
- Nita's AI route sends no names, emails or phone numbers.
- Sending questions to an offshore model is a cross-border transfer, so the privacy policy must say so. See `docs/NITA-AI-SETUP.md` §5.
  - https://www.webberwentzel.com/News/Pages/is-your-chatbot-popia-compliant.aspx

## 6. Next steps, by value

1. Ask Dr. Aniali to sign off the answer bank. Then keep adding real WhatsApp questions to it.
2. Show the relevant FAQs on product and range pages, with FAQPage markup.
3. Set up a Google Merchant Center feed (and the OpenAI merchant feed when it opens to South Africa).
4. Add "Add this routine to my bag" in Nita and in the routine finder.
5. Switch on the Qwen fallback once the privacy policy is updated.
6. Connect Nita to WhatsApp Business.
