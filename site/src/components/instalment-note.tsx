import { instalments } from "@/data/site";
import { money } from "@/lib/money";

/**
 * "or 3 interest-free payments of R253,34 with PayJustNow". Shown on product
 * pages and in the bag so instalments are known before checkout, not found there.
 * CONFIRM with PayJustNow: their minimum order value, and brand-approved wording.
 */
export function InstalmentNote({ cents, className = "" }: { cents: number; className?: string }) {
  if (cents < 10000) return null;
  const { each } = instalments(cents);
  return (
    <p className={`text-sm text-ink-soft ${className}`}>
      or 3 interest-free payments of <span className="font-semibold tabular-nums text-ink">{money(each)}</span> with{" "}
      <span className="font-bold text-ink">PayJustNow</span>
    </p>
  );
}
