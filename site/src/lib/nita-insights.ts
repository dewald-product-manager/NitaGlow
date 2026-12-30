import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { ACTIVES } from "@/data/actives";
import { CONCERNS } from "@/data/regimes";
import { LITE_PRODUCTS } from "@/lib/catalog-lite";

/*
  Nita's shared learning: anonymous, aggregate counts only.
  - picks:   which suggestion or FAQ shoppers chose (by id)
  - helpful: thumbs up / down per answer id
  - gaps:    short, scrubbed questions Nita had no confident answer for, so the
             owner can add FAQs. Health-related text is never stored as text:
             it is counted as "(health question)". Emails and long numbers are dropped.
  No IP address, session, cookie or user id is ever recorded (POPIA).
  Stored in .data/ (git-ignored). On Cloud Run the disk resets on each deploy:
  move this to a database before relying on it in production.
*/

const FILE = path.join(process.cwd(), ".data", "nita-insights.json");
const MAX_GAPS = 400;
const MAX_IDS = 1000;

export type Insights = {
  v: 1;
  picks: Record<string, number>;
  helpful: Record<string, [up: number, down: number]>;
  gaps: Record<string, number>;
  updated: string;
};

export type InsightEvent =
  | { type: "pick"; id: string }
  | { type: "helpful"; id: string; up: boolean }
  | { type: "gap"; text: string };

const EMPTY = (): Insights => ({ v: 1, picks: {}, helpful: {}, gaps: {}, updated: new Date(0).toISOString() });
const HEALTH = /\b(?:allerg|burn|dermatitis|eczema|itch|medication|medicine|pregnan|prescription|psoriasis|rash|reaction|rosacea|swell|breastfeed|nursing|conceiv|diagnos|cure|disease|infection|doctor|pain|bleed)\w*\b/i;
export const isId = (id: unknown): id is string => typeof id === "string" && /^[A-Za-z0-9 %-]{1,160}$/.test(id);

/** Reduce free text to a short, anonymous question cue, or "" to drop it. */
export function scrubGap(text: string): string {
  const t = text.normalize("NFKC").trim();
  if (!t || t.length > 300) return "";
  if (/@|https?:|www\.|\d{5,}|\+\d/.test(t)) return "";
  if (HEALTH.test(t)) return "(health question)";
  const words = t.toLowerCase().replace(/[^a-z0-9%' ]+/g, " ").split(/\s+/).filter(Boolean).slice(0, 12);
  if (words.length < 2) return "";
  return words.join(" ").slice(0, 90);
}

async function read(): Promise<Insights> {
  try {
    const data = JSON.parse(await fs.readFile(FILE, "utf8")) as Insights;
    return data?.v === 1 ? data : EMPTY();
  } catch {
    return EMPTY();
  }
}

const trim = <T>(rec: Record<string, T>, max: number, score: (v: T) => number) =>
  Object.keys(rec).length <= max ? rec : Object.fromEntries(Object.entries(rec).sort((a, b) => score(b[1]) - score(a[1])).slice(0, max));

// Writes are serialised so concurrent requests can't lose counts.
let queue: Promise<unknown> = Promise.resolve();

export function recordInsight(event: InsightEvent): Promise<void> {
  const job = queue.then(async () => {
    const data = await read();
    if (event.type === "pick") data.picks[event.id] = (data.picks[event.id] ?? 0) + 1;
    else if (event.type === "helpful") {
      const [up, down] = data.helpful[event.id] ?? [0, 0];
      data.helpful[event.id] = event.up ? [up + 1, down] : [up, down + 1];
    } else {
      const cue = scrubGap(event.text);
      if (!cue) return;
      data.gaps[cue] = (data.gaps[cue] ?? 0) + 1;
    }
    data.picks = trim(data.picks, MAX_IDS, (n) => n);
    data.helpful = trim(data.helpful, MAX_IDS, ([u, d]) => u + d);
    data.gaps = trim(data.gaps, MAX_GAPS, (n) => n);
    data.updated = new Date().toISOString();
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(data));
  });
  queue = job.catch(() => undefined);
  return job.catch(() => undefined);
}

/**
 * What everyone found useful, as small score boosts per suggestion id.
 * Answers voted down more than up are excluded.
 */
export async function popularity(limit = 60): Promise<Record<string, number>> {
  const data = await read();
  const score: Record<string, number> = {};
  for (const [id, n] of Object.entries(data.picks)) score[id] = n;
  for (const [id, [up, down]] of Object.entries(data.helpful)) score[id] = (score[id] ?? 0) + up * 2 - down * 3;
  return Object.fromEntries(Object.entries(score).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, limit));
}

/*
  The growing library: a question asked by several shoppers becomes a typeahead
  suggestion for everyone. To keep spam, insults or personal details out of
  other people's screens, every word must be known shopping vocabulary.
*/
const LIBRARY_MIN = 3;
const COMMON = "a an and are can do does for from how i in is it its my of on or should the to use what when which with your you me we our this that these those there any some more most less much many often every each per day daily night nightly morning evening week weekly month time first start starting beginner new before after together same both vs versus difference between better best good right ok okay safe need want get buy order apply layer mix combine alternate step steps routine regime set kit bundle starter value price cost cheap cheaper cheapest affordable budget worth long last see results work works help helps choose pick find recommend suggest skin face eye eyes under around lips neck hands body type types oily dry very combination normal sensitive mature young teen teens men man women woman age ageing aging anti summer winter sun sunscreen spf tinted shade shades light medium dark cleanser cleansers cleanse serum serums cream creams gel moisturiser moisturisers moisturizer lotion mask toner exfoliate exfoliant eye supplement supplements capsule capsules tablet pump jar bottle size ml strength percent % 1 2 3 5 10 15 20 30 50 stage".split(" ");
const KNOWN = new Set([
  ...COMMON,
  ...[...ACTIVES.flatMap((a) => [a.name, a.aka ?? ""]), ...LITE_PRODUCTS.map((p) => p.name), ...CONCERNS.map((c) => c.summary)]
    .join(" ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9%]+/).filter(Boolean),
]);

function asLibraryQuestion(cue: string): string | null {
  if (cue.startsWith("(")) return null;
  const words = cue.split(" ");
  if (words.length < 3 || !words.every((w) => KNOWN.has(w.replace(/'s$/, "")))) return null;
  const text = cue.replace(/\s+/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1) + (/\?$/.test(text) ? "" : "?");
}

/** Recurring, vocabulary-safe questions from many shoppers, most asked first. */
export async function learnedQuestions(limit = 40): Promise<string[]> {
  const data = await read();
  return Object.entries(data.gaps)
    .filter(([, n]) => n >= LIBRARY_MIN)
    .sort((a, b) => b[1] - a[1])
    .map(([cue]) => asLibraryQuestion(cue))
    .filter((q): q is string => Boolean(q))
    .slice(0, limit);
}

/** For the owner: unanswered questions and answers that need work. */
export async function insightReport() {
  const data = await read();
  return {
    updated: data.updated,
    unanswered: Object.entries(data.gaps).sort((a, b) => b[1] - a[1]).slice(0, 50),
    notHelpful: Object.entries(data.helpful).filter(([, [u, d]]) => d > u).sort((a, b) => b[1][1] - a[1][1]).slice(0, 30),
    mostChosen: Object.entries(data.picks).sort((a, b) => b[1] - a[1]).slice(0, 30),
  };
}
