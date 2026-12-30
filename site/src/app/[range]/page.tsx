import { VITALITY_DISCLAIMER } from "@/data/site";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { RANGES, RANGE_BY_SLUG } from "@/data/ranges";
import { LITE_PRODUCTS } from "@/lib/catalog-lite";
import { SEARCH_INDEX } from "@/lib/search-index";
import { HERO_EDGE, RANGE_ART, RANGE_LIGHT, RANGE_PLATE } from "@/lib/studio";
import { CategoryHero } from "@/components/category-hero";
import { ArrowIcon } from "@/components/icons";
import { ShopBrowser } from "../shop/shop-browser";
import { IngredientPanelSection } from "@/components/ingredient-panel";
import { PANELS, RANGE_PANEL } from "@/lib/ingredients";
import { BrowserFallback } from "../shop/browser-fallback";

// The packs that stand in each category scene: one of each format where possible.
const HERO_PICKS: Record<string, string[]> = {
  "vivante-cleansers": ["vivante-hydrating-cleanse", "vivante-foaming-cleanse", "purify-refining-cleanse"],
  "vivante-precision": ["precision-vitamin-c-20-serum", "precision-hyaluronic-acid-serum", "precision-vitamin-c-20-gel-cream"],
  "vivante-purify": ["purify-refining-cleanse", "purify-oil-control-gel-cream", "purify-regulating-spot-treatment"],
  "vivante-resilience": ["resilience-rejuvenating-gel-cream", "resilience-sensitive-eye-gel-cream"],
  "vivante-sublime": ["sublime-moisture-restoring-cream", "sublime-intensive-hydrating-cream", "sublime-hydrating-eye-cream"],
  "vivante-tinted-spf": ["tinted-spf-pearl", "tinted-spf-honey", "tinted-spf-tawny"],
  "vivante-transform": ["transform-restoring-cream-stage-1", "transform-restoring-cream-stage-2", "transform-anti-ageing-eye-cream"],
  supplements: ["vivante-c", "vivante-collagen", "vivante-calm"],
};

export function generateStaticParams() {
  return RANGES.map((r) => ({ range: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[range]">): Promise<Metadata> {
  const { range: slug } = await params;
  const r = RANGE_BY_SLUG[slug];
  if (!r) return {};
  const title = r.slug === "supplements" ? "Vivanté Vitality supplements" : `Vivanté ${r.name}`;
  return {
    title,
    description: r.description,
    alternates: { canonical: `/${r.slug}` },
    openGraph: { images: [{ url: RANGE_ART[r.slug]?.portrait ?? "/studio/portraits/owner.webp" }] },
  };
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
  const art = RANGE_ART[slug];
  const products = LITE_PRODUCTS.filter((p) => p.range === slug);
  const idx = RANGES.indexOf(range);
  const next = RANGES[(idx + 1) % RANGES.length];
  const isVitality = slug === "supplements";
  const title = isVitality ? "Vitality" : range.name;

  const portrait = art?.portrait ?? "/studio/human/hero-all.webp";
  const heroProducts = HERO_PICKS[slug]?.map((s) => products.find((p) => p.slug === s)).filter((p): p is (typeof products)[number] => Boolean(p)) ?? products.slice(0, 3);

  return (
    <>
      <nav aria-label="Breadcrumb" className="container-x py-3 text-sm text-ink-soft">
        <Link href="/" className="link">Home</Link> <span aria-hidden>/</span>{" "}
        <Link href="/shop" className="link">Shop</Link> <span aria-hidden>/</span> <span aria-current="page">{title}</span>
      </nav>

      <CategoryHero
        family={art?.family ?? "sand"}
        edge={HERO_EDGE[portrait] ?? ["#d9cfc0", "#d9cfc0"]}
        slug={slug}
        plate={RANGE_PLATE[slug]}
        light={RANGE_LIGHT[slug]}
        portrait={portrait}
        priority
        eyebrow={isVitality ? "Vivanté Vitality" : "Vivanté skincare"}
        title={isVitality ? <>Vitality <em className="italic">supplements</em></> : title}
        line={
          <>
            <p>{art?.line ?? range.description}</p>
            {isVitality && <p className="mt-3 text-xs leading-relaxed text-muted">{VITALITY_DISCLAIMER}</p>}
          </>
        }
        products={heroProducts}
        cta={{ href: "#products", label: `Shop ${products.length} ${products.length === 1 ? "product" : "products"}` }}
      />

      <div id="products" className="contour seam-618 z-[3] scroll-mt-28 bg-porcelain pt-[calc(var(--contour)+0.75rem)]">
        <Suspense fallback={<BrowserFallback products={products} />}>
          <ShopBrowser products={products} searchIndex={SEARCH_INDEX} heading={`${title} products`} />
        </Suspense>
      </div>

      {RANGE_PANEL[slug] && (
        <IngredientPanelSection
          panel={PANELS[RANGE_PANEL[slug]!]}
          // One representative per shared formula (all SPF shades list the same extract).
          only={slug === "vivante-tinted-spf" ? ["tinted-spf-honey"] : products.map((p) => p.slug)}
          className="border-t border-ink/[0.08]"
        />
      )}

      <section className="border-t border-ink/[0.08]">
        <div className="container-x flex flex-wrap items-center justify-between gap-6 py-10">
          <p className="text-ink-soft">
            Not sure what to pair it with?{" "}
            <Link href="/skin-concerns" className="link font-bold text-ink">
              Find your full routine
            </Link>
          </p>
          <Link href={`/${next.slug}`} className="group flex min-h-11 items-center gap-3">
            <span className="text-right">
              <span className="block text-sm text-muted">Next range</span>
              <span className="display block text-2xl">{next.slug === "supplements" ? "Vitality" : next.name}</span>
            </span>
            <ArrowIcon width={20} height={20} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
