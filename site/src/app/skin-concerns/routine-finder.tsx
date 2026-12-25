"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CONCERNS, REGIMES, regimeChip, regimeProducts, regimeTitle, type EveningBlock, type Regime, type Step } from "@/data/regimes";
import { RANGE_BY_SLUG } from "@/data/ranges";
import { SITE } from "@/data/site";
import { getLiteProduct, shortName } from "@/lib/catalog-lite";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/money";
import { MoonIcon, PlusIcon, SunIcon, WarnIcon } from "@/components/icons";

function initialRegime(params: URLSearchParams): Regime {
  const byId = REGIMES.find((r) => r.id === params.get("routine"));
  if (byId) return byId;
  const concern = params.get("concern");
  return REGIMES.find((r) => r.concern === concern) ?? REGIMES[0];
}

export function RoutineFinder() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [regime, setRegime] = useState<Regime>(() => initialRegime(params));
  const [withSupplements, setWithSupplements] = useState(true);
  const { addMany } = useCart();

  const select = (r: Regime) => {
    setRegime(r);
    router.replace(`${pathname}?routine=${r.id}`, { scroll: false });
  };

  const types = REGIMES.filter((r) => r.concern === regime.concern);
  const supplementSlugs = new Set(regime.supplements.map((s) => s.product));
  const all = regimeProducts(regime);
  const chosen = withSupplements ? all : all.filter((s) => !supplementSlugs.has(s));
  const total = useMemo(() => chosen.reduce((n, s) => n + (getLiteProduct(s)?.price ?? 0), 0), [chosen]);

  return (
    <div className="container-x pb-20">
      {/* Selectors */}
      <div className="grid gap-6 border-b border-line pb-8 pt-4">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">1. Your main concern</legend>
          <div className="flex flex-wrap gap-2">
            {CONCERNS.map((c) => {
              const active = regime.concern === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => select(REGIMES.find((r) => r.concern === c.id)!)}
                  className={`h-12 rounded-full border px-5 text-sm font-semibold transition-colors ${active ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink"}`}
                >
                  {c.id}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-sm text-muted">{CONCERNS.find((c) => c.id === regime.concern)?.summary}</p>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">2. Your skin type</legend>
          <div className="flex flex-wrap gap-2">
            {types.map((r) => {
              const active = r.id === regime.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => select(r)}
                  className={`h-11 rounded-full border px-4 text-sm font-medium transition-colors ${active ? "border-cobalt bg-cobalt text-white" : "border-line bg-paper hover:border-ink"}`}
                >
                  {regimeChip(r)}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Result */}
      <section aria-live="polite" aria-labelledby="routine-title" className="grid gap-10 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="relative aspect-[16/10] overflow-hidden rounded-tile bg-porcelain">
              <Image key={regime.image} src={regime.image} alt={`The Vivanté products in the ${regime.concern.toLowerCase()} routine for ${regime.skinType.toLowerCase()} skin`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" quality={90} loading="eager" />
            </div>
            <h2 id="routine-title" className="display mt-6 text-[clamp(2rem,3.5vw,2.75rem)]">
              {regimeTitle(regime)}
            </h2>
            <div className="mt-6 rounded-tile bg-paper p-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-ink-soft">
                  {chosen.length} products
                </span>
                <span className="display text-2xl tabular-nums">{money(total)}</span>
              </div>
              {regime.supplements.length > 0 && (
                <label className="mt-3 flex cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" checked={withSupplements} onChange={(e) => setWithSupplements(e.target.checked)} className="size-5 accent-[var(--color-cobalt)]" />
                  Include the recommended supplements
                </label>
              )}
              <button type="button" className="btn btn-primary mt-4 w-full" onClick={() => addMany(chosen)}>
                Add the full routine to cart
              </button>
              <p className="mt-3 text-xs text-muted">
                Includes the starting strength of each product. Sunscreen isn&apos;t included, so you can choose your shade.
              </p>
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              Want a second opinion?{" "}
              <a
                href={`${SITE.whatsapp}?text=${encodeURIComponent(`Hi NitaGlow, I'm looking at the ${regime.concern} routine for ${regime.skinType.toLowerCase()} skin.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline underline-offset-4 hover:text-cobalt"
              >
                Ask us on WhatsApp
              </a>
            </p>
          </div>
        </div>

        <div className="grid content-start gap-12 lg:col-span-7">
          <RoutinePart icon={<SunIcon />} title="Morning">
            {regime.morningMissing ? (
              <p className="rounded-tile bg-paper p-5 text-ink-soft">
                Ask us for the morning steps for this routine.{" "}
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4">
                  Message us on WhatsApp
                </a>
              </p>
            ) : (
              <StepList steps={regime.morning} />
            )}
          </RoutinePart>

          <RoutinePart icon={<MoonIcon />} title="Evening">
            <div className="grid gap-6">
              {regime.evening.map((b, i) => (
                <EveningBlockView key={i} block={b} />
              ))}
            </div>
          </RoutinePart>

          {regime.intensive && (
            <RoutinePart title="Intensive treatment">
              <StepList steps={[regime.intensive]} numbered={false} />
            </RoutinePart>
          )}

          {regime.supplements.length > 0 && (
            <RoutinePart title="Supplements">
              <ul className="divide-y divide-line rounded-tile bg-paper">
                {regime.supplements.map((s, i) => (
                  <li key={i} className="grid grid-cols-[5.5rem_1fr] gap-4 p-4 sm:grid-cols-[7rem_1fr]">
                    <span className="text-sm font-semibold">{s.time}</span>
                    <StepRow step={{ product: s.product, label: s.label, note: s.dose }} />
                  </li>
                ))}
              </ul>
            </RoutinePart>
          )}
        </div>
      </section>
    </div>
  );
}

function RoutinePart({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 flex items-center gap-3 text-lg font-semibold">
        {icon && <span className="grid size-9 place-items-center rounded-full bg-paper">{icon}</span>}
        {title}
      </h3>
      {children}
    </div>
  );
}

function StepList({ steps, numbered = true, start = 1 }: { steps: Step[]; numbered?: boolean; start?: number }) {
  return (
    <ol className="divide-y divide-line rounded-tile bg-paper">
      {steps.map((st, i) => (
        <li key={i} className="flex gap-4 p-4">
          {numbered && (
            <span className="display grid size-8 shrink-0 place-items-center rounded-full border border-line text-sm tabular-nums" aria-hidden>
              {start + i}
            </span>
          )}
          <StepRow step={st} />
        </li>
      ))}
    </ol>
  );
}

function EveningBlockView({ block }: { block: EveningBlock }) {
  if (block.kind === "steps") return <StepList steps={block.steps} />;
  if (block.kind === "alternate") {
    return (
      <div className="rounded-tile border border-dashed border-cobalt/40 p-3">
        <p className="px-1 pb-3 text-sm font-semibold text-cobalt">{block.intro}</p>
        <StepList steps={block.steps} numbered={false} />
      </div>
    );
  }
  return (
    <div>
      <p className="pb-3 text-sm font-semibold text-cobalt">{block.intro}</p>
      <ol className="grid gap-3">
        {block.nights.map((n) => (
          <li key={n.label} className="rounded-tile border border-line p-3">
            <p className="px-1 pb-2 text-sm font-semibold">{n.label}</p>
            <StepList steps={n.steps} numbered={false} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function StepRow({ step }: { step: Step }) {
  const { add } = useCart();
  const p = step.product ? getLiteProduct(step.product) : undefined;
  const range = step.range ? RANGE_BY_SLUG[step.range] : p ? RANGE_BY_SLUG[p.range] : undefined;

  return (
    <div className="flex min-w-0 flex-1 items-start gap-3">
      {p ? (
        <Link href={`/product/${p.slug}`} className="relative size-14 shrink-0 overflow-hidden rounded-tile border border-line bg-paper">
          <Image src={p.image} alt="" fill sizes="56px" className="object-contain p-1" />
        </Link>
      ) : (
        <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-tile" style={{ background: range?.color ?? "var(--color-mist)" }}>
          <SunIcon className="text-white" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 font-semibold leading-snug">
          {range && <span aria-hidden className="h-3 w-1 shrink-0 rounded-full" style={{ background: range.color }} />}
          {p ? (
            <Link href={`/product/${p.slug}`} className="hover:text-cobalt">
              {step.label}
            </Link>
          ) : step.range ? (
            <Link href={`/${step.range}`} className="hover:text-cobalt">
              {step.label}
            </Link>
          ) : (
            step.label
          )}
        </p>
        {step.note && <p className="mt-0.5 text-sm text-ink-soft">{step.note}</p>}
        {step.alternatives && (
          <p className="mt-1 text-sm text-ink-soft">
            Start with {p?.name.match(/\d+%|Stage \d/)?.[0] ?? "the first"}, then step up to{" "}
            {step.alternatives.map((a, i) => {
              const alt = getLiteProduct(a);
              return (
                <span key={a}>
                  {i > 0 && " and "}
                  <Link href={`/product/${a}`} className="underline underline-offset-2 hover:text-cobalt">
                    {alt?.name.match(/\d+%|Stage \d/)?.[0] ?? shortName(alt?.name ?? a)}
                  </Link>
                </span>
              );
            })}
            .
          </p>
        )}
        {step.caution && (
          <p className="mt-1.5 flex items-start gap-1.5 text-sm text-[#8a5a1c]">
            <WarnIcon width={16} height={16} className="mt-0.5 shrink-0" />
            {step.caution}
          </p>
        )}
      </div>
      {p && (
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="text-sm font-semibold tabular-nums">{money(p.price)}</span>
          <button
            type="button"
            onClick={() => add(p.slug)}
            className="flex h-8 items-center gap-1 rounded-full border border-line px-3 text-xs font-semibold hover:border-ink"
            aria-label={`Add ${p.name} to cart`}
          >
            <PlusIcon width={14} height={14} /> Add
          </button>
        </div>
      )}
      {!p && step.range && (
        <Link href={`/${step.range}`} className="flex h-8 shrink-0 items-center rounded-full border border-line px-3 text-xs font-semibold hover:border-ink">
          Choose shade
        </Link>
      )}
    </div>
  );
}
