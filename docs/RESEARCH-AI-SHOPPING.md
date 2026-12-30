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
| AI fallback | Optional Qwen or Kimi answers, grounded in matched catalogue, FAQ, regime and current bag context (`docs/NITA-AI-SETUP.md`) |
| Conversational flow | Exact FAQ matches answer directly; uncertain matches clarify; AI answers can offer contextual follow-up chips |
| Shopping actions | Reviewable bundles, add a clearly requested item/set, open the bag, and continue to checkout |
| Human route | WhatsApp, prefilled with the question |
| Payment and delivery questions | Answered in the bank, and instalments are shown on product pages and in the bag |

## 3.1 Conversation quality research and Nita changes (December 2026)

### Predictive search and answer coverage

- The W3C ARIA Authoring Practices combobox pattern specifies an editable input with a controlled suggestion list and keyboard support for moving through suggestions, accepting one, and dismissing the popup. Nita's composer now uses that pattern with Arrow Up/Down, Enter and Escape, while preserving ordinary text editing. Source: https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
- Google Conversation Design recommends asking focused questions that let the assistant take a useful next step. Nita's generated suggestions therefore phrase combinations as practical questions about a concern, skin type, ingredient cycle or product category, rather than exposing a long keyword dump. Source: https://developers.google.com/assistant/conversation-design/questions?hl=en
- OpenAI's prompt engineering and evaluation guidance separates instructions from retrieved context and calls for evaluation of context recall, answer relevance and tool decisions. Nita's suggestion bank is built from FAQs, ingredient records, routine records and products; selected open questions still go through the grounded retrieval route, and the route enforces product allowlists and safety handling. Sources: https://developers.openai.com/api/docs/guides/prompt-engineering and https://developers.openai.com/api/docs/guides/evaluation-best-practices

The client currently composes more than a thousand phrase variants across concern × skin type × product category × question frame, plus ingredient-to-ingredient combinations, use/pairing/cycle questions, skin-condition handoff questions, FAQ entries and current product names. These are discovery paths rather than claims that every wording has a standalone scripted answer. FAQ selections show approved text; other selections ask Nita normally and use relevant store records. Condition, pregnancy and reaction questions enter the safety path and do not receive automated product recommendations.

Nita now also includes an interactive matrix that calculates its available path count from the current catalogue and ingredient data. Its dimensions are skin type, concern, focus, answer style, action, and (for pairing) a second focus. The six answer styles make the resulting guidance differ in length, structure, simplicity, value focus and caution. Eleven actions cover learning, routines, usage, cycles, ingredient/product pairing, comparisons, value, product discovery, exact-item add, product navigation and checkout. Direct add/open controls appear only when an exact in-stock catalogue product is selected; category and ingredient choices ask Nita to resolve a product first. The matrix makes 100,000+ combinations navigable instead of rendering a huge prompt list.

The assistant also uses local, bounded adaptation: selected non-sensitive vocabulary cues can boost the suggestion the shopper chose before, and repeated matrix actions become the default action on that device. It stores short cues and suggestion IDs rather than full prompts, does not update shared model weights or source logic, and exposes a reset control. This gives the interface a feedback loop while keeping behavior inspectable and reversible.

For value questions, the server ranks relevant catalogue matches and supplies price per 10 ml where product size is explicitly listed in ml. The response instructions require total and unit price context and warn that unit price does not make different formulas or strengths equivalent.

The useful design lesson is not to make the bot imitate a person. Keep the interaction direct, low-effort and socially natural while making the limits and next step clear.

- Google Conversation Design recommends a single question at a time, asking only for information the assistant can act on, using a narrower question to resolve ambiguity, and not continuing to talk after asking. It also notes that wide questions can feel open and user-led, while focused questions are easier in unfamiliar or constrained domains. Source: https://developers.google.com/assistant/conversation-design/questions
- Nielsen Norman Group's chatbot research describes chat as a more direct medium with a higher typing cost. This supports concise answers, shortcuts and clear action controls, without forced greetings or unnecessary conversational padding. Source: https://www.nngroup.com/articles/chatbots/
- OpenAI's current prompt guidance recommends separating identity, behavior rules, examples and dynamic context, and using examples to make response behavior more consistent. Source: https://developers.openai.com/api/docs/guides/prompt-engineering
- OpenAI's evaluation guidance recommends measuring context recall, answer relevance, intent/tool selection and argument accuracy, then expanding representative cases over time. Source: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- Google recommends context-specific recovery from misunderstood input or system failure: state the limitation briefly, offer a relevant next step, and avoid making the shopper repeat the same request. Source: https://developers.google.com/assistant/conversation-design/errors
- OpenAI's agent guardrails guidance recommends validating inputs and tool arguments at the boundary, and pausing before consequential side effects. Source: https://developers.openai.com/api/docs/guides/agents/guardrails-approvals

Applied in Nita:
1. Direct, high-confidence answer-bank matches now answer without an extra confirmation. Less certain matches still ask the shopper to confirm the likely question.
2. The AI prompt uses a calm, plain-language voice, a short answer-first structure, targeted clarification, and examples. It is instructed not to repeat greetings or end every answer with a generic invitation.
3. AI answers may return up to three contextual follow-up chips. Tapping a chip continues the same conversation and sends the recent turns back to Nita.
4. Routine guidance uses the existing regime records and tells Nita to ask for a key missing detail rather than guess. The bag context, product records and approved answers remain the evidence.
5. Product bundles and add/checkout actions stay explicit and visible. Nita adds an exact named item or clearly requested set; recommendations remain reviewable before a bag change.
6. If the AI service is unavailable, Nita says so plainly and falls back to catalogue matches or a human handoff. Short thanks/goodbye turns receive a natural close without a needless model call.

For future prompt changes, review short multi-turn examples covering: a missing routine preference, the shopper answering that clarification, a product comparison, a vague pronoun follow-up, a bundle action, and a safety-sensitive request. Score factual grounding, context use, helpfulness, tone, clarification quality, displayed products, and whether the right action was offered. Do not grade only for a pleasant-sounding response.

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
4. Add a guided routine quiz that collects skin type, main concern and sensitivity before building a set.
5. Switch on the Qwen fallback once the privacy policy is updated and Dr. Aniali has reviewed the guidance.
6. Create and review representative multi-turn evaluations whenever prompts or retrieval change.
7. Connect Nita to WhatsApp Business.
