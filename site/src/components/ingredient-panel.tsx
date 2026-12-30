import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { getProduct, shortName } from "@/lib/catalog";
import { labelTerms, type IngredientPanel } from "@/lib/ingredients";

/**
 * "What's inside": one ingredient photograph beside live text that quotes the
 * label and links each product. A standalone section in normal flow, after the
 * related shopping feature: never in a hero, never over a pack or a portrait.
 */
export function IngredientPanelSection({
  panel,
  only,
  className = "",
}: {
  panel: IngredientPanel;
  /** Limit to these products (for example, the one product on its own page). */
  only?: string[];
  className?: string;
}) {
  const rows = panel.products
    .filter((slug) => !only || only.includes(slug))
    .map((slug) => ({ slug, product: getProduct(slug), terms: labelTerms(slug, panel) }))
    .filter((row) => row.product && row.terms.length > 0);
  if (rows.length === 0) return null;
  const headingId = `inside-${panel.id}`;

  return (
    <section aria-labelledby={headingId} data-ingredient-panel={panel.id} className={`bg-porcelain py-10 md:py-16 ${className}`}>
      <div className="container-x grid items-center gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-[clamp(2rem,5vw,4.5rem)] lg:max-w-[72rem]">
        <Image
          src={panel.image}
          alt={panel.alt}
          width={2400}
          height={1600}
          loading="lazy"
          sizes="(min-width: 768px) 38vw, 100vw"
          className="block aspect-[3/2] h-auto w-full rounded-tile object-contain"
        />
        <div className="max-w-[38rem]">
          <h2 id={headingId} className="display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight">
            What&rsquo;s inside
          </h2>
          <p className="mt-3 text-[0.9375rem] text-ink-soft md:text-base">
            {panel.plants}.{panel.note ? ` ${panel.note}` : ""}
          </p>
          <ul className="mt-5 grid gap-3">
            {rows.map(({ slug, product, terms }) => (
              <li key={slug} className="rounded-tile bg-[#f3e7d6]/60 px-4 py-3">
                <Link href={`/product/${slug}`} className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-bold">
                  {shortName(product!.name)}
                  <ArrowIcon width={14} height={14} className="shrink-0 transition-transform [@media(hover:hover)]:group-hover:translate-x-0.5" />
                </Link>
                <p className="text-xs leading-relaxed text-ink-soft">On the label: {terms.join(", ")}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.6875rem] leading-snug text-muted">The photograph shows the plants named on the label. It is not the extract itself or a claim about results.</p>
        </div>
      </div>
    </section>
  );
}
