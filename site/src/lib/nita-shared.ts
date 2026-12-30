/*
  Client side of Nita's shared learning. Sends anonymous events (which answer
  was chosen, thumbs up or down, questions with no answer) and reads back what
  other shoppers found useful, as a small ranking boost. Nothing identifying is
  sent; the server scrubs gap text again (src/lib/nita-insights.ts).
*/
export type SharedEvent = { type: "pick"; id: string } | { type: "helpful"; id: string; up: boolean } | { type: "gap"; text: string };

let popular: Record<string, number> = {};
let learned: string[] = [];
let loading: Promise<void> | undefined;

export function loadPopularity() {
  return (loading ??= fetch("/api/nita/insights")
    .then((r) => (r.ok ? r.json() : { popular: {} }))
    .then((d: { popular?: Record<string, number>; learned?: string[] }) => {
      popular = d.popular ?? {};
      learned = Array.isArray(d.learned) ? d.learned.filter((q) => typeof q === "string").slice(0, 40) : [];
    })
    .catch(() => undefined));
}

/** Questions many shoppers asked, added to everyone’s suggestion library. */
export const learnedLibrary = () => learned;

/** How often shoppers pick each "Build my question" action (shared counts). */
export const sharedBuilderActions = () =>
  Object.fromEntries(Object.entries(popular).filter(([id]) => id.startsWith("builder-")).map(([id, n]) => [id.slice(8), n]));

/** A modest boost, so popularity breaks ties but never beats relevance. */
export const popularBoost = (id: string) => {
  const n = popular[id];
  return n ? Math.min(0.18, Math.log2(n + 1) * 0.04) : 0;
};

export function sendInsight(event: SharedEvent) {
  try {
    const body = JSON.stringify(event);
    if (navigator.sendBeacon?.("/api/nita/insights", new Blob([body], { type: "application/json" }))) return;
    void fetch("/api/nita/insights", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => undefined);
  } catch {
    /* learning is best-effort */
  }
}
