"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { planRoutine } from "@/lib/routine-plan";
import { displayName, getLiteProduct } from "@/lib/catalog-lite";
import { MoonIcon, SunIcon } from "./icons";

function Row({ slugs, onNavigate }: { slugs: string[]; onNavigate?: () => void }) {
  return (
    <ol className="mt-3 grid gap-2">
      {slugs.map((slug, i) => {
        const p = getLiteProduct(slug)!;
        return (
          <li key={slug} className="flex items-center gap-3">
            <span className="w-4 text-right text-xs tabular-nums text-muted">{i + 1}</span>
            <span className="relative size-9 shrink-0 overflow-hidden rounded-[0.25rem] bg-paper">
              <Image src={p.image} alt="" fill sizes="36px" className="object-contain p-0.5" />
            </span>
            <Link href={`/product/${slug}`} onClick={onNavigate} className="min-w-0 truncate text-sm hover:text-cobalt">
              {displayName(p)}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** Morning and evening order for what's in the cart, with care notes. */
export function RoutinePlan({ slugs, compact = false, onNavigate, title = "How to use these together" }: { slugs: string[]; compact?: boolean; onNavigate?: () => void; title?: string | null }) {
  const plan = useMemo(() => planRoutine(slugs), [slugs]);
  const skincare = plan.morning.length + plan.evening.length + plan.weekly.length + plan.alternate.length;
  if (skincare < 2 && plan.notes.length === 0) return null;

  return (
    <div className={compact ? "" : "rounded-tile border border-line bg-paper p-6"}>
      {!compact && title && <h2 className="display text-2xl">{title}</h2>}
      <div className={`grid gap-6 ${compact ? "" : `${title ? "mt-5" : ""} sm:grid-cols-2`}`}>
        {plan.morning.length > 0 && (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold">
              <SunIcon width={18} height={18} /> Morning
            </p>
            <Row slugs={plan.morning} onNavigate={onNavigate} />
          </div>
        )}
        {plan.evening.length > 0 && (
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold">
              <MoonIcon width={18} height={18} /> Evening
            </p>
            <Row slugs={plan.evening} onNavigate={onNavigate} />
          </div>
        )}
        {plan.alternate.length > 0 && (
          <div>
            <p className="text-sm font-semibold">Alternate with the serums above</p>
            <Row slugs={plan.alternate} onNavigate={onNavigate} />
          </div>
        )}
        {plan.weekly.length > 0 && (
          <div>
            <p className="text-sm font-semibold">Once a week</p>
            <Row slugs={plan.weekly} onNavigate={onNavigate} />
          </div>
        )}
      </div>
      {plan.notes.length > 0 && (
        <ul className="mt-5 grid gap-2 border-t border-line pt-4 text-sm text-ink-soft">
          {plan.notes.map((n) => (
            <li key={n.text} className="flex gap-2">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-cobalt" />
              <span>
                {n.text}{" "}
                {n.href && (
                  <Link href={n.href} onClick={onNavigate} className="link text-ink">
                    {n.cta}
                  </Link>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
