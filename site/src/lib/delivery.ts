/*
  Delivery estimates for South Africa.
  - Works in Africa/Johannesburg time, whatever the shopper's device says.
  - Skips weekends and public holidays (Public Holidays Act 36 of 1994,
    including the rule that a holiday on a Sunday moves to the Monday).
  - Orders before the dispatch cut-off leave the same business day.
  Client-only: call with the current time from the browser.
*/
import { SHIPPING } from "@/data/site";

export const DISPATCH_CUTOFF_HOUR = 12; // CONFIRM with the owner

type Ymd = { y: number; m: number; d: number };

const key = ({ y, m, d }: Ymd) => `${y}-${m}-${d}`;

/** Gregorian Easter Sunday (Anonymous Gregorian algorithm). */
function easter(y: number): Ymd {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { y, m: month, d: day };
}

function shift(date: Ymd, days: number): Ymd {
  const t = new Date(Date.UTC(date.y, date.m - 1, date.d + days));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

const weekday = ({ y, m, d }: Ymd) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();

const cache = new Map<number, Set<string>>();

/** All South African public holidays in a year, with Sunday holidays observed on Monday. */
export function holidays(y: number): Set<string> {
  const hit = cache.get(y);
  if (hit) return hit;
  const fixed: [number, number][] = [
    [1, 1], // New Year's Day
    [3, 21], // Human Rights Day
    [4, 27], // Freedom Day
    [5, 1], // Workers' Day
    [6, 16], // Youth Day
    [8, 9], // National Women's Day
    [9, 24], // Heritage Day
    [12, 16], // Day of Reconciliation
    [12, 25], // Christmas Day
    [12, 26], // Day of Goodwill
  ];
  const set = new Set<string>();
  for (const [m, d] of fixed) {
    const day = { y, m, d };
    set.add(key(day));
    if (weekday(day) === 0) {
      let observed = shift(day, 1);
      while (set.has(key(observed))) observed = shift(observed, 1);
      set.add(key(observed));
    }
  }
  const e = easter(y);
  set.add(key(shift(e, -2))); // Good Friday
  set.add(key(shift(e, 1))); // Family Day
  cache.set(y, set);
  return set;
}

const isBusinessDay = (day: Ymd) => {
  const w = weekday(day);
  return w !== 0 && w !== 6 && !holidays(day.y).has(key(day));
};

/** The date and hour in Johannesburg right now. */
export function johannesburgNow(now: Date): Ymd & { hour: number } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-ZA", { timeZone: "Africa/Johannesburg", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", hourCycle: "h23" })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  return { y: +parts.year, m: +parts.month, d: +parts.day, hour: +parts.hour };
}

function addBusinessDays(from: Ymd, n: number): Ymd {
  let day = from;
  while (n > 0) {
    day = shift(day, 1);
    if (isBusinessDay(day)) n--;
  }
  return day;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "Mon 4 Jan" */
const fmt = (day: Ymd) => `${DAYS[weekday(day)]} ${day.d} ${MONTHS[day.m - 1]}`;

export type Estimate = { from: string; to: string; label: string; dispatchToday: boolean; cutoffNote: string };

/** Arrival window for a delivery method, e.g. "Tue 6 Jan – Thu 8 Jan". */
export function estimate(methodId: string, now: Date): Estimate {
  const method = SHIPPING.methods.find((m) => m.id === methodId) ?? SHIPPING.methods[0];
  const today = johannesburgNow(now);
  const dispatchToday = isBusinessDay(today) && today.hour < DISPATCH_CUTOFF_HOUR;
  const dispatch = dispatchToday ? today : addBusinessDays(today, 1);
  const first = addBusinessDays(dispatch, method.days[0]);
  const last = addBusinessDays(dispatch, method.days[1]);
  const from = fmt(first);
  const to = fmt(last);
  return {
    from,
    to,
    label: from === to ? from : `${from} – ${to}`,
    dispatchToday,
    cutoffNote: dispatchToday ? `Order before ${DISPATCH_CUTOFF_HOUR}:00 to ship today` : "Ships next business day",
  };
}
