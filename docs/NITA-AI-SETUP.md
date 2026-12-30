# Connecting Nita to Qwen or Kimi

Nita already works without AI. She matches questions to the answer bank, asks "Did you mean…?", and suggests products with Add to bag. Connecting a language model adds one thing: an answer for questions the bank doesn't cover. That answer is grounded in your catalogue and approved answers.

The code is already in place, so connecting is configuration only:
- `site/src/app/api/nita/route.ts`: the server route that calls the model.
- `site/src/components/nita-assistant.tsx`: the panel that calls the route.

---

## 1. How it works

```
Shopper types a question
   |
   +-- confident FAQ match? --> shopper confirms --> approved answer + products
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

If the route isn't configured it returns `501` and Nita falls back to product suggestions. Shoppers never see an error.

---

## 4. Keep it safe and on-brand

These are already built in:
- **Grounding:** keyword/concept matching retrieves relevant products and approved FAQs from the local WooCommerce catalogue export and answer bank. Product context includes descriptions, use instructions, ingredients, cautions, price and stock.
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
