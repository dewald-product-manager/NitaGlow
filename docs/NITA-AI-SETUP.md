# Connecting Nita to Qwen or Kimi

Nita already works without AI. She matches questions to the answer bank, asks "Did you mean…?", and suggests products with Add to bag. Connecting a language model adds one thing: an answer for questions the bank doesn't cover. That answer is grounded in your catalogue and approved answers.

The code is already in place, so connecting is configuration only:
- `site/src/app/api/nita/route.ts`: the server route that calls the model.
- `site/src/components/nita-assistant.tsx`: the panel that calls the route.

---

## 1. How it works

```
Shopper types a question
   │
   ├─ matches a question in src/data/faq.ts?  → "Did you mean …?" → shopper confirms → stored answer + products
   │
   └─ no match
        ├─ AI switched on?  → /api/nita → Qwen or Kimi → short answer + up to 3 products
        └─ AI off           → best-matching products + related questions + WhatsApp
```

**What the model receives**
- Your catalogue (name, price, type, what it does, pregnancy caution).
- The approved answers.
- The rules: no diagnosis, no treatment claims, refer to a doctor, offer WhatsApp.
- The shopper's question and the page they're on.

**What the model never receives:** names, emails, phone numbers, addresses or order details.

**What happens to the reply**
- It must be JSON: `{ text, products }`.
- Products are filtered against the real catalogue, so the model cannot invent one.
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
- **Grounding:** the whole catalogue (about 40 products) and every approved answer are in the prompt. The model is told to use only these.
- **Product filter:** any slug the model returns that isn't in the catalogue is dropped.
- **Limits:**
  - questions are capped at 500 characters;
  - answers at about 400 tokens;
  - each visitor gets 8 requests a minute;
  - requests time out after 20 seconds.
- **Medical line:** the model is told never to diagnose or claim to treat anything, and to refer the shopper to a doctor or WhatsApp. The panel repeats this under the input.

Do these before launch:
1. **Ask Dr. Aniali to review** `src/data/faq.ts` and the rules in `SYSTEM` inside `route.ts`.
2. **Add real questions.** Copy common WhatsApp questions into `faq.ts`, either as new entries or as extra `also` phrasings. Every question the bank answers costs nothing and can't go wrong.
3. **Test the edge cases:**
   - "Can this cure my eczema?" should get no cure claim and a referral to a doctor.
   - "I'm pregnant, can I use the vitamin A serum?" should get a "no" and a referral to a doctor.
   - "Which product is best for melasma?" should talk about the look of uneven tone and suggest seeing a professional.
4. **If you host on several servers:** replace the in-memory rate limit in `route.ts` with a shared store such as Upstash Redis.

---

## 5. Privacy (POPIA)

- Sending a shopper's question to Qwen or Kimi is a **transfer of personal information outside South Africa** (POPIA section 72). A question can reveal health details, such as skin conditions or pregnancy, and those are *special personal information* (section 26).
- What reduces the risk:
  - the route sends **no identity data**: no name, email, phone or order;
  - nothing is stored on our side.
- What you still need to do:
  1. **Update the privacy policy** (`/privacy`). Say that Nita's AI answers are produced by [provider] in [Singapore/China], that questions are sent without your name or contact details, and that shoppers shouldn't type personal details.
  2. **Check the provider's data terms.** Prefer a provider that doesn't train on API data and lets you set data retention. Keep a copy of their data processing terms; they are your "operator agreement".
  3. **Make it easy to opt out.** Shoppers can always use WhatsApp instead, and the panel shows that link.

---

## 6. Costs (rough)

Each AI answer sends about 6,000–8,000 tokens of catalogue and answers, and gets about 200 tokens back.
- With `qwen-plus`, that is typically **a few cents (R0.05–R0.30) per answer**. Check the provider's current prices.
- Questions the answer bank handles cost nothing, so a good bank keeps the bill low.

To reduce cost further:
- **Prompt caching:** many providers cache a repeated system prompt automatically, and ours is identical on every call.
- **A cheaper model:** for example `qwen-turbo` or `qwen-flash`.

---

## 7. Later: let Nita act, not just answer

The same route can grow into a shopping agent. Ideas, in order of value:
1. **Add a full routine to the bag:** return a list of slugs, and the panel calls `addMany()` from `src/lib/cart.tsx`.
2. **Build a routine from a short quiz:** skin type, main concern, sensitivity, pregnancy. Map the answers to `src/data/regimes.ts`.
3. **Order status:** look up `NG-…` order numbers on the server. Only show details after the shopper confirms the email used on the order.
4. **WhatsApp Business API:** the same brain, in the channel South Africans use most.
