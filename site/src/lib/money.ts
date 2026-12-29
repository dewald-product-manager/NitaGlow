const group = new Intl.NumberFormat("en-ZA", { maximumFractionDigits: 0 });

/**
 * Formats an amount in cents the way South African shelves do: "R950",
 * "R1 080", and "R950,50" only when there are cents. A no-break space keeps
 * thousands together on narrow screens.
 */
export function money(cents: number): string {
  const rands = Math.floor(Math.abs(cents) / 100);
  const c = Math.abs(cents) % 100;
  const sign = cents < 0 ? "−" : "";
  const whole = group.format(rands).replace(/[\s\u00a0\u202f]/g, "\u00a0");
  return `${sign}R${whole}${c ? "," + String(c).padStart(2, "0") : ""}`;
}
