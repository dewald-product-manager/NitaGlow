import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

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
