import { PRODUCTS, summary } from "@/lib/catalog";
import { studioOf } from "@/lib/studio";
import { FAQS } from "@/data/faq";
import { avoidInPregnancy } from "@/data/safety";
import { SHIPPING, SITE } from "@/data/site";

/*
  Nita's optional AI answers, for questions the answer bank doesn't cover.
  Works with any OpenAI-compatible chat API, which includes Qwen (Alibaba
  Cloud Model Studio) and Kimi (Moonshot AI). Set on the server only:
    NITA_AI_BASE_URL   e.g. https://dashscope-intl.aliyuncs.com/compatible-mode/v1
    NITA_AI_API_KEY    the provider's secret key (never NEXT_PUBLIC_)
    NITA_AI_MODEL      e.g. qwen-plus, or kimi-k2-0905-preview
  and NEXT_PUBLIC_NITA_AI=1 so the panel calls this route.
  Setup, privacy (POPIA) and costs: docs/NITA-AI-SETUP.md.
*/

const BASE = process.env.NITA_AI_BASE_URL;
const KEY = process.env.NITA_AI_API_KEY;
const MODEL = process.env.NITA_AI_MODEL ?? "qwen-plus";

// The whole catalogue fits in the prompt (~40 products), so answers are grounded in it.
const CATALOGUE = PRODUCTS.filter((p) => p.inStock)
  .map((p) => {
    const m = studioOf(p.slug);
    return `- ${p.slug} | ${p.name} | R${(p.price / 100).toFixed(0)} | ${m?.kind ?? ""} | ${m?.what ?? summary(p, 140)}${avoidInPregnancy(p.slug) ? " | not for pregnancy/breastfeeding" : ""}`;
  })
  .join("\n");

const ANSWERS = FAQS.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");

const SYSTEM = `You are Nita, the shopping guide for ${SITE.name}, a South African store selling Vivanté cosmeceutical skincare and Vitality supplements.
Rules:
- Help people choose and use products from the CATALOGUE only. Never invent products, prices, ingredients or claims.
- Talk about how skin looks and feels. Never diagnose, never claim to treat or cure a condition, never give medical advice. For a skin condition, pregnancy, medication or a reaction, say to speak to a doctor and offer WhatsApp ${SITE.whatsapp}.
- Supplements: no health or disease claims.
- Prefer the approved ANSWERS when they fit.
- Be warm and brief: at most 4 short sentences, plain South African English, no markdown headings.
- Delivery: ${SHIPPING.methods.map((m) => `${m.label} R${m.price / 100}`).join(", ")}. Payment: PayFast (card, Instant EFT, wallets), PayJustNow (3 interest-free payments), Payflex (4 payments), bank transfer.
Reply as JSON: {"text": string, "products": string[] (up to 3 catalogue slugs worth showing, or [])}.

CATALOGUE (slug | name | price | type | what it does | caution):
${CATALOGUE}

ANSWERS:
${ANSWERS}`;

// Small in-memory limit per visitor; use a shared store (e.g. Upstash) when hosted on several instances.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

export async function POST(request: Request) {
  if (!BASE || !KEY) return Response.json({ error: "not-configured" }, { status: 501 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return Response.json({ error: "slow-down" }, { status: 429 });

  const body = (await request.json().catch(() => null)) as { question?: string; page?: string } | null;
  const question = (body?.question ?? "").toString().slice(0, 500).trim();
  if (!question) return Response.json({ error: "empty" }, { status: 400 });

  const res = await fetch(`${BASE.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.3,
      max_tokens: 400,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `${body?.page ? `(Shopper is on ${body.page.slice(0, 80)})\n` : ""}${question}` },
      ],
    }),
    signal: AbortSignal.timeout(20_000),
  }).catch(() => null);
  if (!res?.ok) return Response.json({ error: "upstream" }, { status: 502 });

  const data = (await res.json().catch(() => null)) as { choices?: { message?: { content?: string } }[] } | null;
  let out: { text?: string; products?: string[] } = {};
  try {
    out = JSON.parse(data?.choices?.[0]?.message?.content ?? "{}");
  } catch {
    out = { text: data?.choices?.[0]?.message?.content ?? "" };
  }
  const known = new Set(PRODUCTS.map((p) => p.slug));
  return Response.json({
    text: (out.text ?? "").toString().slice(0, 1200),
    products: (Array.isArray(out.products) ? out.products : []).filter((s) => known.has(s)).slice(0, 3),
  });
}
