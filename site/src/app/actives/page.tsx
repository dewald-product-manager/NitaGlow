import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { JsonLd } from "@/components/json-ld";
import { getProduct, type Product } from "@/lib/catalog";
import { ACTIVES } from "@/data/actives";
import { IngredientPanelSection } from "@/components/ingredient-panel";
import { PANELS } from "@/lib/ingredients";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "The Actives: skincare ingredients explained",
  description:
    "Vitamin A, vitamin C, hyaluronic acid, niacinamide, salicylic acid, AHAs, peptides and SPF, explained plainly: what each does, how to start, who should be careful and how long results take.",
  alternates: { canonical: "/actives" },
};

export default function ActivesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The Actives",
    itemListElement: ACTIVES.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: a.name,
      url: `${SITE.url}/actives#${a.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <header className="container-x grid gap-10 pb-12 pt-12 lg:grid-cols-12 lg:pb-16 lg:pt-16">
        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.95]">The Actives</h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            Know what&apos;s in the bottle, and why. Every active ingredient in the Vivanté range, with what it does, how to start, who should be
            careful and how long it takes.
          </p>
        </div>
        <nav aria-label="Actives" className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <ul className="flex flex-wrap gap-2">
            {ACTIVES.map((a) => (
              <li key={a.slug}>
                <a href={`#${a.slug}`} className="inline-flex h-10 items-center rounded-full border border-line bg-paper px-4 text-sm hover:border-ink">
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {ACTIVES.map((a, idx) => {
        const products = a.products.map(getProduct).filter(Boolean) as Product[];
        return (
          <section key={a.slug} id={a.slug} aria-labelledby={`${a.slug}-h`} className={`border-t border-line ${idx % 2 ? "bg-porcelain" : "bg-paper"}`}>
            <div className="container-x grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
              <div className="lg:col-span-5">
                <h2 id={`${a.slug}-h`} className="display text-[clamp(2rem,4vw,3.25rem)]">
                  {a.name}
                </h2>
                <p className="mt-2 text-sm text-muted">{a.aka}</p>
                <p className="display-light mt-6 text-xl text-ink">{a.definition}</p>
                {a.image && (
                  <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-tile lg:block">
                    <Image src={a.image} alt="" fill sizes="38vw" className="object-cover" />
                  </div>
                )}
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <dl className="grid gap-6 text-[0.98rem]">
                  <div>
                    <dt className="font-semibold">What it does</dt>
                    <dd className="mt-2">
                      <ul className="prose-copy grid gap-1.5">
                        {a.does.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold">How to start</dt>
                    <dd className="mt-1 text-ink-soft">{a.start}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Who should be careful</dt>
                    <dd className="mt-1 text-ink-soft">{a.careful}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Pairs well with</dt>
                    <dd className="mt-1 text-ink-soft">{a.pairs}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">When you&apos;ll see a difference</dt>
                    <dd className="mt-1 text-ink-soft">{a.timeline}</dd>
                  </div>
                </dl>
                {products.length > 0 && (
                  <>
                    <h3 className="mt-10 font-semibold">In Vivanté</h3>
                    <ul className="-mx-5 mt-4 flex snap-x gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
                      {products.slice(0, 4).map((p) => (
                        <li key={p.slug} className="w-44 shrink-0 snap-start">
                          <ProductCard product={p} />
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <IngredientPanelSection panel={PANELS["fruit-enzymes"]} className="border-t border-line" />
      <IngredientPanelSection panel={PANELS.jojoba} only={["radiance-illuminating-night-cream", "intensive-resurfacing-lotion", "precision-vitamin-a-3-serum"]} className="border-t border-line" />

      <section className="border-t border-line bg-ink text-white">
        <div className="container-x flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)]">Not sure which actives suit you?</h2>
            <p className="mt-2 text-white/75">Answer two questions and see the routine Vivanté recommends, or ask us directly.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/skin-concerns" className="btn btn-on-dark">
              Find your routine
            </Link>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <p className="container-x py-6 text-xs text-muted">
        Ingredient information is taken from Vivanté product labels. This page is general skincare information, not medical advice.
      </p>
    </>
  );
}
