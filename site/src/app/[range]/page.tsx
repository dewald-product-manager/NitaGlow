import { VITALITY_DISCLAIMER } from "@/data/site";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-card";
import { productsInRange } from "@/lib/catalog";
import { RANGES, RANGE_BY_SLUG } from "@/data/ranges";

export function generateStaticParams() {
  return RANGES.map((r) => ({ range: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[range]">): Promise<Metadata> {
  const { range: slug } = await params;
  const r = RANGE_BY_SLUG[slug];
  if (!r) return {};
  const title = r.slug === "supplements" ? "Vivanté Vitality supplements" : `Vivanté ${r.name}`;
  return { title, description: r.description, alternates: { canonical: `/${r.slug}` } };
}

export default function RangePage({ params }: PageProps<"/[range]">) {
  return (
    <Suspense
      fallback={
        <div className="container-x animate-pulse py-20" aria-busy="true" aria-label="Loading range">
          <div className="h-24 w-2/3 max-w-xl rounded bg-mist" />
        </div>
      }
    >
      <RangeView params={params} />
    </Suspense>
  );
}

async function RangeView({ params }: { params: PageProps<"/[range]">["params"] }) {
  const { range: slug } = await params;
  const range = RANGE_BY_SLUG[slug];
  if (!range) notFound();
  const products = productsInRange(slug);
  const idx = RANGES.indexOf(range);
  const next = RANGES[(idx + 1) % RANGES.length];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <span aria-hidden className="absolute inset-y-0 left-0 w-2 sm:w-3" style={{ background: range.color }} />
        <div className="container-x grid gap-6 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="text-sm text-muted">
              <Link href="/shop" className="hover:text-ink">Shop</Link> / {range.slug === "supplements" ? "Supplements" : "Skincare"}
            </p>
            <h1 className="display mt-3 text-[clamp(3rem,8vw,6.25rem)] leading-[0.92]">
              {range.slug === "supplements" ? "Vitality" : range.name}
            </h1>
            <p className="mt-2 text-lg text-ink-soft">{range.short}</p>
          </div>
          <div className="max-w-md self-end text-ink-soft lg:col-span-4 lg:col-start-9">
            <p>{range.description}</p>
            {range.slug === "supplements" && <p className="mt-3 text-xs leading-relaxed text-muted">{VITALITY_DISCLAIMER}</p>}
          </div>
        </div>
      </section>

      <section className="container-x py-12 lg:py-16" aria-labelledby="range-products">
        <h2 id="range-products" className="sr-only">{range.name} products</h2>
        <p className="mb-8 text-sm text-muted">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
        <ProductGrid products={products} preloadFirst={4} />
      </section>

      <section className="border-t border-line">
        <div className="container-x flex flex-wrap items-center justify-between gap-6 py-10">
          <p className="text-ink-soft">
            Not sure what to pair it with?{" "}
            <Link href="/skin-concerns" className="font-semibold text-ink underline underline-offset-4 hover:text-cobalt">
              Find your full routine
            </Link>
          </p>
          <Link href={`/${next.slug}`} className="group flex items-center gap-4">
            <span className="text-right">
              <span className="block text-sm text-muted">Next range</span>
              <span className="display block text-2xl group-hover:text-cobalt">{next.name}</span>
            </span>
            <span aria-hidden className="h-12 w-2 rounded-full" style={{ background: next.color }} />
          </Link>
        </div>
      </section>
    </>
  );
}
