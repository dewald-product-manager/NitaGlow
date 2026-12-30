# Connecting Nita to Qwen or Kimi

Nita already works without AI. She matches questions to the answer bank, asks "Did you mean…?", and suggests products with Add to bag. Connecting a language model adds one thing: an answer for questions the bank doesn't cover. That answer is grounded in your catalogue and approved answers.

The composer also provides predictive suggestions as the shopper types. Its question paths are composed from approved FAQs, ingredient guidance, the live product catalogue, and the concern/skin-type combinations represented in the routine data. This gives broad discovery coverage without treating every generated wording as a separately reviewed answer: FAQ suggestions open their approved response, while generated questions go through normal intent classification and retrieval. Arrow keys, Enter and Escape work in the combobox; suggestions also remain clickable.

The interactive question matrix combines skin type, concern, ingredient/product focus, intent and answer style. It counts the combinations from the data currently available, including a second focus for pairing questions. It generates 100,000+ paths. Its 11 actions include routine guidance, usage, cycles, combinations, comparisons, value, product discovery, add to bag, product-page navigation and checkout. Exact in-stock product selections can be added or opened directly; broader choices are sent to Nita to resolve first.

Nita adapts locally from selected typeahead questions and matrix actions. It remembers short, non-sensitive vocabulary cues and the shopper's most-used matrix action on that device, then uses them to rank suggestions and choose a useful matrix default. It does not save complete questions or train/change the shared model or source code. The shopper can reset these local preferences in the matrix.

The code is already in place, so connecting is configuration only:
- `site/src/app/api/nita/route.ts`: the server route that calls the model.
- `site/src/components/nita-assistant.tsx`: the panel that calls the route.

---

## 1. How it works

```
Shopper types a question
   |
   +-- exact/high-confidence FAQ match? --> approved answer + products
   +-- uncertain FAQ match? --> shopper confirms the likely question
   |
   +-- no confident match --> classify intent --> retrieve relevant catalogue/FAQ records --> Qwen or Kimi
                               --> practical answer + up to 3 relevant products
   +-- AI off --> best-matching products + related questions + WhatsApp
```

The route reads the generated local catalogue (`site/src/data/catalog.json`), the approved answer bank (`site/src/data/faq.ts`), and product metadata. It classifies common question types, scores the question against product names, ranges, descriptions, ingredients, how-to-use instructions, cautions and metadata, then sends only the strongest matches with up to five approved answers. This gives Nita the imported price and stock state without copying the full catalogue into every request. Run `npm run catalog` in `site` after refreshing WooCommerce data.

The request also includes the current page, up to six recent user/assistant turns, and the current bag's product IDs and quantities. The server reloads names, availability and prices from its catalogue, so follow-ups like "is this already in my bag?" and "what am I missing?" can use current store context. Nita does not have order lookup access.

**What the model receives:** the current question, short recent conversation context, bag product names and quantities, matched store/product/FAQ facts, and response/safety instructions. It can receive health details if a shopper types them; the route sends no separate identity fields such as name, email, phone or address.

**What happens to the reply**
- It must be JSON: `{ text, products, bundle }`.
- Product slugs are filtered against the matched, in-stock records.
- A suggested bundle can show its products, morning/evening order and routine cautions. The shopper can add the set in one action.
- If the shopper explicitly asks to add an exact named item or an identified bundle/routine, Nita adds the resolved items to the bag. Ambiguous strength or shade requests stay as suggestions so the shopper can choose.
- "Go to checkout" opens the real checkout route when the bag has items. Nita can also open the bag for review.
- The answer may include up to three contextual follow-up chips. Choosing one continues the same conversation with recent turns intact.
- If the AI service is unavailable, Nita says she could not load the full answer and falls back to catalogue matches or WhatsApp instead of presenting the fallback as an AI answer.
- Short thanks and goodbye messages close naturally without another AI request.
- Safety-related questions are blocked from returning product recommendations by server code.
- Each AI answer is labelled "AI answer" in the panel.

---

## 2. Choose a provider

Both providers offer an OpenAI-compatible API, so the same route works with either one. Only the three environment variables change.

| | **Qwen** (Alibaba Cloud Model Studio) | **Kimi** (Moonshot AI) |
|---|---|---|
| Sign up | Alibaba Cloud international account, then Model Studio | platform.moonshot.ai |
| Base URL | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` (Singapore region) | `https://api.moonshot.ai/v1` |
| Good model to start | `qwen-plus` (cheap, fast, strong) | `kimi-k2-turbo-preview` or the current K2 model |
| JSON replies | Supported (`response_format: json_object`) | Supported |
| Data location | Singapore (international endpoint) | China |

**Model names change often.** Check each provider's console for the current model IDs before you go live.

**Recommendation: start with Qwen on the international (Singapore) endpoint.**
- It is low cost and quick.
- Singapore is an easier cross-border case under POPIA than mainland China (see section 5).

**Alternative:** use OpenRouter (`https://openrouter.ai/api/v1`) with a model such as `qwen/…` or `moonshotai/kimi-…`. This gives you one account and one bill, and lets you switch models without changing code.

---

## 3. Set it up

### Step 1: get an API key
- **Qwen:** Model Studio → API Keys → Create.
- **Kimi:** Console → API Keys → Create.

Set a monthly spending limit in the provider's console.

### Step 2: add environment variables

Add these on the **server** only: your hosting provider's environment settings, or `site/.env.local` for local testing. Never commit them to git.

```bash
# Server only. Never prefix these with NEXT_PUBLIC_
NITA_AI_BASE_URL=https://dashscope-intl.aliyuncs.com/compatible-mode/v1
NITA_AI_API_KEY=sk-...your key...
NITA_AI_MODEL=qwen-plus

# Tells the panel to use the AI route (this one is public on purpose)
NEXT_PUBLIC_NITA_AI=1
```

For Kimi, change the first three:

```bash
NITA_AI_BASE_URL=https://api.moonshot.ai/v1
NITA_AI_API_KEY=sk-...your key...
NITA_AI_MODEL=kimi-k2-turbo-preview
```

### Step 3: rebuild and restart

```bash
cd site
npm run build
npm start
```

`NEXT_PUBLIC_` values are compiled into the page, so a rebuild is required.

### Step 4: test

Open Nita and ask something that isn't in the answer bank, for example *"I travel a lot, what's the smallest routine I can pack?"*.

You should see:
- a short answer;
- up to three products;
- the "AI answer" label.

If the route isn't configured or the model is unavailable, the endpoint returns an error status and Nita says she could not load the full answer before offering catalogue matches or WhatsApp.

---

## 4. Keep it safe and on-brand

These are already built in:
- **Grounding:** keyword/concept matching retrieves relevant products and approved FAQs from the local WooCommerce catalogue export and answer bank. Product context includes descriptions, use instructions, ingredients, cautions, price and stock.
- **Predictive discovery:** the client composes question suggestions across FAQs, actives, concerns, skin types, product categories, cycles and value queries. It ranks a small visible set rather than sending a huge question list to the model.
- **Interactive matrix:** a data-counted 100k+ combination builder spans skin type, concern, product/ingredient focus, pairing focus, answer style and 11 question or shopping actions. Product additions and navigation require an exact in-stock product selection; broader requests are resolved through normal retrieval.
- **Local adaptation:** selected question vocabulary and matrix action use update suggestion ranking and matrix defaults on the current device. Full prompts are not stored; shoppers can reset the local data.
- **Value comparisons:** relevant products with comparable ml sizes include their price per 10 ml. The answer is told to explain the unit-price limit and avoid treating different strengths or formulas as equivalent.
- **Product filter:** any slug outside the retrieved in-stock products is dropped. Safety questions cannot return product cards.
- **Intent routing:** safety, routine, product, comparison, delivery, payment, returns, supplement and general questions get different answer guidance.
- **Conversation and bag context:** up to six recent turns plus current bag product IDs and quantities are sent for follow-up and routine-gap questions. Shoppers should not type personal details; messages can contain sensitive health information.
- **Limits:**
  - questions are capped at 500 characters;
  - recent turns are capped at six, with each turn capped at 500 characters;
  - answers at about 520 tokens;
  - each visitor gets 8 requests a minute;
  - requests time out after 20 seconds.
- **Medical line:** Nita must not diagnose or claim to treat anything. Safety questions get no automated product recommendations and should be referred to a doctor/dermatologist or WhatsApp.

Do these before launch:
1. **Ask Dr. Aniali to review** `src/data/faq.ts` and the rules in `SYSTEM` inside `route.ts`.
2. **Add real questions.** Copy common WhatsApp questions into `faq.ts`, either as new entries or as extra `also` phrasings. Every question the bank answers costs nothing and can't go wrong.
3. **Review representative cases** after prompt or catalogue changes: product use, product comparison, multi-step routines, price/stock, delivery/payment/returns, pregnancy, reaction symptoms, and unsupported health claims. Confirm both the answer and displayed products.
4. **If you host on several servers:** replace the in-memory rate limit in `route.ts` with a shared store such as Upstash Redis.

---

## 5. Privacy (POPIA)

- Sending a shopper's question to Qwen or Kimi is a **transfer of personal information outside South Africa** (POPIA section 72). A question can reveal health details, such as skin conditions or pregnancy, and those are *special personal information* (section 26).
- What reduces the risk:
  - the route sends **no identity data**: no name, email, phone or order; current bag products and quantities are sent for contextual help;
  - nothing is stored on our side.
- What you still need to do:
  1. **Update the privacy policy** (`/privacy`). Say that Nita's AI answers are produced by [provider] in [Singapore/China], that questions are sent without your name or contact details, and that shoppers shouldn't type personal details.
  2. **Check the provider's data terms.** Prefer a provider that doesn't train on API data and lets you set data retention. Keep a copy of their data processing terms; they are your "operator agreement".
  3. **Make it easy to opt out.** Shoppers can always use WhatsApp instead, and the panel shows that link.

### How Nita learns from shoppers

Nita learns in two ways, both without collecting personal information:

1. **On the shopper's device** (`site/src/lib/nita-learning.ts`). She remembers which suggestion a shopper chose for words they typed, and the "Build a question" action they use most. This stays in their browser. Health terms, emails and long numbers are never stored. "Reset learning" clears it.
2. **Shared, anonymous counts** (`site/src/lib/nita-insights.ts`, `/api/nita/insights`). The server counts:
   - which FAQ or suggestion people choose;
   - Yes / No answers to "Was this helpful?" under each answer;
   - short, scrubbed versions of questions Nita had no confident answer for. Health questions are counted as "(health question)" and never stored as text. Emails, links and numbers are dropped.

   No IP address, cookie or user ID is recorded. Popular, helpful answers rise in the typeahead for everyone; answers voted down drop out of the boost.

   **The library grows by itself.** When at least three shoppers ask the same kind of question that Nita couldn't answer, it becomes a typeahead suggestion for everyone. To keep spam and personal details off other people's screens, a question only qualifies if every word is known shopping vocabulary (product, ingredient, concern and routine words).

   **Patterns learn too.** "Build my question" starts on the action this shopper uses most. A first-time shopper starts on the action most shoppers use.

**Reading the report.** Set `NITA_INSIGHTS_KEY` (server only) to a long random value, then:

```sh
curl -H "x-insights-key: YOUR_KEY" https://your-site/api/nita/insights
```

It returns `unanswered` (questions to turn into new FAQs in `site/src/data/faq.ts`), `notHelpful` (answers to rewrite) and `mostChosen`. Review it monthly, add or improve FAQs, and redeploy: that is how Nita grows.

**Storage.** Counts live in `site/.data/nita-insights.json` (git-ignored). Cloud Run's disk resets on every deploy, so move this to a database (for example Firestore) before launch if you want to keep the history.

---

## 6. Costs (rough)

Each AI answer now sends retrieved evidence plus recent context; usage depends on question type and matching product detail. Check provider prices and actual usage instead of relying on the old full-catalogue estimate.

To reduce cost further:
- **Prompt caching:** many providers cache repeated prompt sections; the instruction block is stable while retrieved evidence changes per question.
- **A cheaper model:** for example `qwen-turbo` or `qwen-flash`.

---

## 7. Current shopping actions and next steps

Nita can suggest and bundle in-stock products, explain how a set fits a morning/evening routine, add a clearly requested item or set to the bag, and route checkout requests to `/checkout`. The bag uses the same cart store as product pages and checkout.

Next useful actions to add:
1. **Routine quiz:** collect skin type, main concern and sensitivity, then map answers to `src/data/regimes.ts` before suggesting a set.
2. **Order status:** look up order numbers only after a secure customer verification step; Nita does not currently access orders.
3. **WhatsApp Business API:** offer the same grounded catalogue and handoff in WhatsApp.
