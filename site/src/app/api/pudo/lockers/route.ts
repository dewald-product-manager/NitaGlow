import { cacheLife } from "next/cache";

/*
  Pudo (The Courier Guy) locker list for the checkout picker, slimmed to what
  the picker needs. Cached for a day: lockers rarely move.
  https://api-pudo.co.za/  — set PUDO_API_KEY (server only) to switch it on.
  Without a key this returns an empty list and the picker asks for the
  locker name instead.
*/
export type Locker = { code: string; name: string; address: string; lat?: number; lng?: number };

async function lockers(): Promise<Locker[]> {
  "use cache";
  cacheLife("days");
  const key = process.env.PUDO_API_KEY;
  if (!key) return [];
  const base = process.env.PUDO_API_URL ?? "https://api-tcg.co.za";
  try {
    const res = await fetch(`${base}/lockers-data`, { headers: { Authorization: `Bearer ${key}`, Accept: "application/json" } });
    if (!res.ok) return [];
    const raw = (await res.json()) as Record<string, unknown>[];
    return raw.flatMap((l) => {
      const code = String(l.code ?? l.terminal_id ?? "");
      if (!code) return [];
      const detailed = (l.detailed_address ?? {}) as Record<string, unknown>;
      return [{
        code,
        name: String(l.name ?? code),
        address: String(l.address ?? detailed.formatted_address ?? ""),
        lat: Number(l.latitude) || undefined,
        lng: Number(l.longitude) || undefined,
      }];
    });
  } catch {
    return [];
  }
}

export async function GET(request: Request) {
  if (!process.env.PUDO_API_KEY) return Response.json({ available: false, lockers: [] });
  const query = new URL(request.url).searchParams.get("q")?.trim().toLowerCase().slice(0, 80) ?? "";
  const matches = query.length < 2
    ? []
    : (await lockers()).filter((locker) => `${locker.name} ${locker.address}`.toLowerCase().includes(query)).slice(0, 8);
  return Response.json({ available: true, lockers: matches }, { headers: { "Cache-Control": "private, max-age=60" } });
}
