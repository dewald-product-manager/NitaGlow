import Image from "next/image";
import Link from "next/link";
import { getProduct, shortName } from "@/lib/catalog";
import { labelTerms, type IngredientPanel } from "@/lib/ingredients";
import styles from "./ingredient-panel.module.css";

/**
 * "What's inside": an unboxed editorial section. The photograph keeps its
 * full 3:2 frame inside a calm arch; the text names the plants, links each
 * product and quotes the label in a native disclosure. A standalone section in
 * normal flow, never in a hero or over a pack or portrait.
 */
export function IngredientPanelSection({
  panel,
  only,
  side = "left",
  layout = "editorial",
  currentSlug,
  className = "",
}: {
  panel: IngredientPanel;
  /** Limit to these products (for example, the one product on its own page). */
  only?: string[];
  side?: "left" | "right";
  /** "detail" is the tighter version used on a product page. */
  layout?: "editorial" | "detail";
  /** The product page being viewed: shown as text, not a link to itself. */
  currentSlug?: string;
  className?: string;
}) {
  const rows = panel.products
    .filter((slug) => !only || only.includes(slug))
    .map((slug) => ({ slug, product: getProduct(slug), terms: labelTerms(slug, panel) }))
    .filter((row) => row.product && row.terms.length > 0);
  if (rows.length === 0) return null;
  const headingId = `inside-${panel.id}-${side}`;
  const labelled = rows.length > 1;

  return (
    <section
      aria-labelledby={headingId}
      data-ingredient-panel={panel.id}
      data-ingredient-layout={layout}
      data-ingredient-side={side}
      className={`${styles.section} ${className}`}
    >
      <div className={styles.inner}>
        <figure data-ng-reveal className={styles.figure}>
          <div className={styles.photo}>
            <Image
              src={panel.image}
              alt={panel.alt}
              width={2400}
              height={1600}
              loading="lazy"
              sizes={layout === "detail" ? "(min-width: 1100px) 520px, (min-width: 768px) 43vw, 92vw" : "(min-width: 1440px) 650px, (min-width: 768px) 49vw, 92vw"}
              className={styles.image}
            />
          </div>
        </figure>

        <div className={styles.content}>
          <h2 id={headingId} className={styles.heading}>
            <span className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.glint}>✦</span>
              What&rsquo;s inside
            </span>
            <span className={styles.title}>{panel.title}</span>
          </h2>
          <p className={styles.description}>
            {panel.plants.trimEnd()}.{panel.note ? ` ${panel.note}` : ""}
          </p>

          <div className={styles.productGroup}>
            <span className={styles.productLabel}>{rows.length === 1 ? "In the formula" : "In these formulas"}</span>
            <ul className={styles.products}>
              {rows.map(({ slug, product }) => (
                <li key={slug} className={styles.product}>
                  {slug === currentSlug ? (
                    <span className={styles.current}>{shortName(product!.name)}</span>
                  ) : (
                    <Link href={`/product/${slug}`} className={styles.productLink}>
                      <span>{shortName(product!.name)}</span>
                      <svg className={styles.arrow} width="21" height="14" viewBox="0 0 24 16" aria-hidden="true" focusable="false" fill="none">
                        <path d="M1 8h20m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <details className={styles.labelDetails}>
            <summary className={styles.summary}>
              <span>On the label</span>
              <span className={styles.plus} aria-hidden="true" />
            </summary>
            <div className={styles.labelContent}>
              {labelled ? (
                <dl className={styles.labels}>
                  {rows.map(({ slug, product, terms }) => (
                    <div key={slug}>
                      <dt>{shortName(product!.name)}</dt>
                      <dd>{terms.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>{rows[0].terms.join(", ")}</p>
              )}
            </div>
          </details>

          <p className={styles.note}>The photograph shows the plants named on the label. It is not the extract itself or a claim about results.</p>
        </div>
      </div>
    </section>
  );
}
