import { connection } from "next/server";
import { insightReport, isId, learnedQuestions, popularity, recordInsight, type InsightEvent } from "@/lib/nita-insights";

/*
  Nita's shared learning (anonymous, aggregate; see src/lib/nita-insights.ts).
  POST  { type: "pick", id } | { type: "helpful", id, up } | { type: "gap", text }
  GET                 -> { popular: { [suggestionId]: score }, learned: string[] }
                         popular ranks suggestions; learned adds recurring questions to the library
  GET with header x-insights-key = NITA_INSIGHTS_KEY -> owner report
*/

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 1000) return new Response(null, { status: 413 });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  let event: InsightEvent | undefined;
  if (body.type === "pick" && isId(body.id)) event = { type: "pick", id: body.id };
  else if (body.type === "helpful" && isId(body.id) && typeof body.up === "boolean") event = { type: "helpful", id: body.id, up: body.up };
  else if (body.type === "gap" && typeof body.text === "string") event = { type: "gap", text: body.text };
  if (!event) return new Response(null, { status: 400 });
  await recordInsight(event);
  return new Response(null, { status: 204 });
}

export async function GET(request: Request) {
  await connection();
  const key = process.env.NITA_INSIGHTS_KEY;
  if (key && request.headers.get("x-insights-key") === key) {
    return Response.json(await insightReport(), { headers: { "Cache-Control": "no-store" } });
  }
  const [popular, learned] = await Promise.all([popularity(), learnedQuestions()]);
  return Response.json({ popular, learned }, { headers: { "Cache-Control": "public, max-age=300" } });
}
