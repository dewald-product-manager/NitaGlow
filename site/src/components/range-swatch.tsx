import { RANGE_BY_SLUG } from "@/data/ranges";

/** Small colour bar + range name, the store's colour-coded range index. */
export function RangeSwatch({ range, className = "" }: { range: string; className?: string }) {
  const r = RANGE_BY_SLUG[range];
  if (!r) return null;
  return (
    <span className={`inline-flex items-center gap-2 text-xs text-muted ${className}`}>
      <span aria-hidden className="h-2.5 w-1 rounded-full" style={{ background: r.color }} />
      {r.name}
    </span>
  );
}
