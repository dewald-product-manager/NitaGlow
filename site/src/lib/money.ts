const fmt = new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", minimumFractionDigits: 2 });
const fmtWhole = new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 });

/** Formats an amount in cents, e.g. 108000 → "R 1 080,00". */
export function money(cents: number, opts: { whole?: boolean } = {}): string {
  const value = cents / 100;
  const s = opts.whole && Number.isInteger(value) ? fmtWhole.format(value) : fmt.format(value);
  return s.replace(/\u00a0/g, " ");
}
