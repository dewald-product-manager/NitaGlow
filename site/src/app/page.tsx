import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/product-card";
import { Seam } from "@/components/seam";
import { CarouselNav, SnapCarousel, Tabs } from "@/components/snap-tabs";
import { CategoryHero } from "@/components/category-hero";
import { ArrowIcon } from "@/components/icons";
import { getLiteProduct, type LiteProduct } from "@/lib/catalog-lite";
import { assetsOf, PORTRAIT_EDGE, PRODUCT_TYPES, RANGE_ART, RANGE_LIGHT, RANGE_PLATE, studioOf, typeHref } from "@/lib/studio";
import { money } from "@/lib/money";
import { RANGE_BY_SLUG } from "@/data/ranges";
import { IngredientPanelSection } from "@/components/ingredient-panel";
import { PANELS } from "@/lib/ingredients";
import { FOUNDER, SITE } from "@/data/site";
import { trendingProducts } from "@/lib/trending-products";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const pick = (slugs: string[]) => slugs.map(getLiteProduct).filter(Boolean) as LiteProduct[];

// Each product appears in one tab only: hidden tab panels stay mounted, and
// a product's image carries a unique view-transition name.
const ESSENTIALS: [string, LiteProduct[]][] = [
  ["Featured", pick(["precision-hyaluronic-acid-serum", "sublime-intensive-hydrating-cream", "radiance-illuminating-night-cream", "resilience-rejuvenating-gel-cream"])],
  ["Cleansers", pick(["vivante-hydrating-cleanse", "vivante-foaming-cleanse", "purify-refining-cleanse"])],
  ["Serums", pick(["precision-vitamin-c-20-serum", "precision-vitamin-a-3-serum", "precision-antioxidant-serum", "precision-illuminating-serum"])],
  ["Face creams", pick(["sublime-moisture-restoring-cream", "purify-oil-control-gel-cream", "precision-vitamin-c-20-gel-cream", "transform-restoring-cream-stage-1"])],
  ["Eye care", pick(["sublime-hydrating-eye-cream", "resilience-sensitive-eye-gel-cream", "transform-anti-ageing-eye-cream"])],
];

const RANGE_TOUR: { slug: string; products: string[] }[] = [
  { slug: "vivante-cleansers", products: ["vivante-hydrating-cleanse", "vivante-foaming-cleanse", "purify-refining-cleanse"] },
  { slug: "vivante-precision", products: ["precision-antioxidant-serum", "precision-vitamin-c-20-serum", "precision-hyaluronic-acid-serum"] },
  { slug: "vivante-purify", products: ["purify-refining-cleanse", "purify-oil-control-gel-cream", "purify-regulating-spot-treatment"] },
  { slug: "vivante-radiance", products: ["radiance-illuminating-night-cream"] },
  { slug: "vivante-resilience", products: ["resilience-rejuvenating-gel-cream", "resilience-sensitive-eye-gel-cream"] },
  { slug: "vivante-sublime", products: ["sublime-moisture-restoring-cream", "sublime-intensive-hydrating-cream", "sublime-hydrating-eye-cream"] },
  { slug: "vivante-tinted-spf", products: ["tinted-spf-pearl", "tinted-spf-honey", "tinted-spf-tawny"] },
  { slug: "vivante-transform", products: ["transform-restoring-cream-stage-1", "transform-restoring-cream-stage-2", "transform-anti-ageing-eye-cream"] },
  { slug: "vivante-intensive", products: ["intensive-resurfacing-lotion"] },
];

const SUPPLEMENTS = pick(["vivante-c", "vivante-calm", "vivante-collagen", "vivante-sleep"]);
const HA = getLiteProduct("precision-hyaluronic-acid-serum")!;
const SPF = getLiteProduct("tinted-spf-honey")!;
const CLEANSER = getLiteProduct("purify-refining-cleanse")!;
const NICHE = ["niche-a", "niche-b", "niche-c"];

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

/** Display heading with its second line in italic, as in the Studio Edit. */
function Display({ id, a, b, className = "" }: { id?: string; a: string; b: string; className?: string }) {
  return (
    <h2 id={id} className={`reveal display leading-[0.98] ${className}`}>
      {a}
      <br />
      <em className="italic">{b}</em>
    </h2>
  );
}

function Hero() {
  const {
    props: { srcSet, ...rest },
  } = getImageProps({ alt: "", src: "/studio/portraits/owner-screen.webp", width: 3840, height: 1665, sizes: "100vw", quality: 75, fetchPriority: "high" });
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(175deg,#c8e6d9_34%,#e4f2df_66%,#f4f5e5)] md:bg-[#cce8dd]">
      <picture>
        <source srcSet={srcSet} />
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img {...rest} className="photo-tone fade-b block aspect-[4/3] w-full object-cover object-[68%_48%] md:absolute md:inset-0 md:-z-10 md:aspect-auto md:h-full md:object-[56%_46%] md:[mask-image:none]" />
      </picture>
      <div className="rise container-x relative pb-[calc(var(--contour)+3rem)] pt-2 text-center md:flex md:min-h-[clamp(34rem,48vw,46rem)] md:flex-col md:justify-center md:pb-24 md:pl-[max(var(--gutter),8.5vw)] md:pt-10 md:text-left">
        <span aria-hidden className="pointer-events-none absolute -inset-x-[14%] -bottom-[15%] -top-[24%] -z-10 bg-[radial-gradient(at_44%_50%,rgb(229_244_220/0.667)_0%,rgb(229_244_220/0.333)_49%,transparent_75%)] md:inset-y-[-15%] md:left-[-2%] md:right-auto md:w-[50rem]" />
        <Kicker>Vivanté skincare · South Africa</Kicker>
        <h1 className="display mt-3 text-[clamp(2.3rem,10.4vw,2.75rem)] leading-[1] md:mt-5 md:max-w-[34rem] md:text-[clamp(4rem,7.6vw,7.4rem)] md:leading-[0.93]">
          Skincare <br className="hidden md:block" />
          that <br className="hidden md:block" />
          <em className="italic">fits you.</em>
        </h1>
        <p className="mx-auto mt-3 max-w-[34ch] text-[0.9375rem] text-ink-soft md:mx-0 md:mt-7 md:max-w-[26rem] md:text-lg">
          Explore Vivanté cleansers, serums, moisturisers and daily SPF. Find the right products for your routine.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:mt-7 md:justify-start">
          <Link href="/shop" className="btn btn-primary">
            Shop skincare <ArrowIcon width={18} height={18} />
          </Link>
          <Link href="/skin-concerns" className="link text-sm font-bold">
            Help me choose
          </Link>
        </div>
      </div>
      <Seam shape="c382" color="var(--color-porcelain)" className="absolute inset-x-0 bottom-[-1px] !h-[calc(var(--contour)+2px)]" />
    </section>
  );
}

function Directory() {
  return (
    <section aria-labelledby="types" className="container-x pb-4 pt-6 md:pt-10">
      <h2 id="types" className="sr-only">
        Shop by product type
      </h2>
      <ul className="grid grid-cols-3 gap-x-[0.5625rem] gap-y-4 md:grid-cols-6 md:gap-x-[1.6rem]">
        {PRODUCT_TYPES.map((t, i) => {
          const p = getLiteProduct(t.cutout)!;
          return (
            <li key={t.id} className={`fam-${RANGE_ART[p.range]?.family ?? "sand"}`}>
              <Link href={typeHref(t.id)} className="group block text-center transition-transform duration-150 active:scale-[0.97]">
                <span className="relative block aspect-[110/103] md:aspect-[198/175]">
                  <span aria-hidden className={`tile-field ${NICHE[i % 3]} absolute inset-0`} />
                  <Image
                    src={assetsOf(t.cutout).cutout}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 14vw, 30vw"
                    className="scale-[1.02] object-contain transition-transform duration-[var(--duration-base)] [@media(hover:hover)]:group-hover:scale-[1.06]"
                  />
                </span>
                <span className="display mt-2 inline-flex items-center gap-1 text-[1.0625rem] leading-tight md:mt-3 md:text-xl">
                  {t.label}
                  <ArrowIcon width={14} height={14} className="hidden md:inline" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <ul className="mt-5 flex justify-between gap-x-4 text-[0.8125rem] md:mt-6 md:justify-center md:gap-x-6">
        {[
          ["/shipping-details", "Delivery", " & collection"],
          ["/returns", "Returns", " & refunds"],
          ["/contact", "Ask for help", ""],
        ].map(([href, label, more]) => (
          <li key={href}>
            <Link href={href} className="link inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap">
              {label}
              {more && <span className="hidden md:inline">{more}</span>} <ArrowIcon width={14} height={14} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SectionHead({ id, a, b, href, cta }: { id: string; a: string; b: string; href: string; cta: string }) {
  return (
    <div className="reveal flex items-end justify-between gap-4">
      <h2 id={id} className="display text-[clamp(2.05rem,8vw,3.25rem)] leading-[1.02]">
        {a} <br className="md:hidden" />
        <em className="italic">{b}</em>
      </h2>
      <Link href={href} className="link mb-1.5 inline-flex shrink-0 items-center gap-1.5 text-sm font-bold">
        {cta} <ArrowIcon width={16} height={16} />
      </Link>
    </div>
  );
}

function Shelf({ products }: { products: LiteProduct[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.slug} className="min-w-0">
          <ProductCard product={p} index={i} />
        </li>
      ))}
    </ul>
  );
}

async function TrendingSection() {
  "use cache";
  cacheLife("minutes");
  cacheTag("trending-products");
  const trending = await trendingProducts(4);
  return (
    <section aria-labelledby="trending" className="container-x pb-[calc(var(--contour)+2.25rem)] pt-7 md:pb-[calc(var(--contour)+3.5rem)] md:pt-12">
      <SectionHead id="trending" a="Trending" b="items." href="/shop" cta="Shop all" />
      {trending.length ? (
        <>
          <p className="mt-2 text-sm text-ink-soft">Most purchased, based on confirmed orders.</p>
          <div className="mt-6"><Shelf products={trending} /></div>
        </>
      ) : (
        <div className="mt-5 rounded-tile border border-ink/10 bg-paper px-5 py-4 text-sm text-ink-soft">
          <p>Customer favourites will appear here as confirmed sales are recorded.</p>
        </div>
      )}
    </section>
  );
}

function TrendingFallback() {
  return (
    <section aria-labelledby="trending" className="container-x pb-[calc(var(--contour)+2.25rem)] pt-7 md:pb-[calc(var(--contour)+3.5rem)] md:pt-12">
      <SectionHead id="trending" a="Trending" b="items." href="/shop" cta="Shop all" />
      <div aria-hidden className="mt-5 h-16 animate-pulse rounded-tile bg-mist motion-reduce:animate-none" />
      <span className="sr-only">Loading customer favourites</span>
    </section>
  );
}

/** One real pack on a soft light. No props: plants would imply ingredients (Round 5). */
function PackObject({
  product,
  className = "",
  sizes = "260px",
}: {
  product: LiteProduct;
  className?: string;
  sizes?: string;
}) {
  return (
    <Link href={`/product/${product.slug}`} className={`pack group relative block shrink-0 ${className}`} aria-label={`${studioOf(product.slug)?.name ?? product.name}, ${money(product.price)}`}>
      <span aria-hidden className="pack-halo" />
      <Image src={assetsOf(product.slug).campaign} alt="" fill sizes={sizes} loading="lazy" className="pack-lift object-contain" />
    </Link>
  );
}

function MirrorRitual() {
  return (
    <section aria-labelledby="moment" className="contour seam-618 isolate z-0 bg-[#efe5d2] md:min-h-[clamp(30rem,42vw,40rem)]">
      <Image
        src="/studio/human/mirror-ritual.webp"
        alt="A woman with her eyes closed and a quiet smile, her skin soft and glowing"
        width={2000}
        height={3000}
        sizes="(min-width: 768px) 56vw, 100vw"
        className="photo-tone md-fade-r block aspect-[390/340] w-full object-cover object-[50%_30%] md:absolute md:inset-y-0 md:left-0 md:-z-20 md:aspect-auto md:h-full md:w-[56%] md:object-[50%_28%]"
      />
      <div className="container-x relative py-7 pb-[calc(var(--contour)+2.25rem)] md:ml-[55%] md:flex md:min-h-[inherit] md:w-[37.5rem] md:max-w-[45%] md:flex-col md:justify-center md:px-6 md:py-16">
        <Kicker>Your daily ritual</Kicker>
        <Display id="moment" a="A moment" b="for yourself." className="mt-3 text-[clamp(2.6rem,11vw,5.4rem)]" />
        <p className="mt-3 text-ink-soft">Make a little time for skin care, every day.</p>
        <Link href="/shop" className="btn btn-primary mt-6 self-start">
          Explore skincare <ArrowIcon width={18} height={18} />
        </Link>
      </div>
    </section>
  );
}

function CleanseRitual() {
  return (
    <section aria-labelledby="cleanse" className="contour balanced-join join-from-sand z-[1] overflow-x-clip bg-[linear-gradient(120deg,#efe5d2,#f8f3e9_68%,#fbf9f5)] md:grid md:grid-cols-[61.8%_1fr]">
      <Image
        src="/studio/human/fresh-start.webp"
        alt="Profiles of a young woman and an older woman with clear, calm skin, looking the same way"
        width={3200}
        height={2133}
        sizes="(min-width: 768px) 62vw, 100vw"
        className="photo-tone md-fade-r md-arc-r block h-[20rem] w-full object-cover object-[30%_40%] md:h-full md:min-h-[clamp(40rem,71vw,64rem)] md:object-[28%_40%]"
      />
      <div className="container-x py-9 pb-[calc(var(--contour)+3rem)] md:flex md:flex-col md:justify-center md:pl-[clamp(2rem,6.4vw,5.75rem)] md:pr-[clamp(1.5rem,4vw,4rem)] md:py-24">
        <Kicker>Find your cleanser</Kicker>
        <Display id="cleanse" a="A fresh start" b="for your skin." className="mt-3 text-[clamp(2.6rem,11vw,4.6rem)] md:text-[clamp(2.4rem,4.3vw,4.2rem)]" />
        <p className="mt-4 max-w-[30ch] text-ink-soft">Find your cleanser by skin type, formula and price.</p>
        <div className="mt-7 flex flex-col items-start gap-6">
          <Link href="/vivante-cleansers" className="btn btn-primary">
            Compare cleansers <ArrowIcon width={18} height={18} />
          </Link>
          <PackObject product={CLEANSER} className="aspect-[216/245] w-[12.5rem] md:ml-[4%] md:w-[min(78%,21rem)]" sizes="(min-width: 768px) 368px, 200px" />
        </div>
      </div>
    </section>
  );
}

function RangeSlide({ slug, products }: { slug: string; products: string[] }) {
  const range = RANGE_BY_SLUG[slug];
  const art = RANGE_ART[slug];
  return (
    <CategoryHero
      as="h3"
      family={art.family}
      edge={PORTRAIT_EDGE[slug] ?? ["#d9cfc0", "#d9cfc0"]}
      slug={slug}
      plate={RANGE_PLATE[slug]}
      light={RANGE_LIGHT[slug]}
      portrait={art.homePortrait ?? art.portrait}
      eyebrow="Vivanté skincare"
      title={range.name}
      line={art.line}
      products={pick(products)}
      cta={{ href: `/${slug}`, label: `Shop ${range.name}` }}
      className="[--lead:var(--contour)]"
    >
      <CarouselNav className="mt-3 self-start" />
    </CategoryHero>
  );
}

function Sunlight() {
  return (
    <section aria-labelledby="spf" className="contour balanced-join join-from-cleanser z-[1] overflow-x-clip bg-[linear-gradient(135deg,#f7e0df,#f8f3e9)] md:grid md:min-h-[clamp(30rem,39vw,38rem)] md:grid-cols-[51%_1fr]">
      <div className="mobile-photo-panel md-fade-r md-arc-r relative h-[19.25rem] overflow-hidden md:mx-0 md:w-auto md:rounded-none md:h-auto">
        <Image src="/studio/human/sunshine.webp" alt="A smiling woman with glowing skin against a bright pink background" fill sizes="(min-width: 768px) 52vw, 100vw" className="photo-tone scale-[1.08] object-cover object-[48%_40%]" />
      </div>
      <div className="container-x flex items-center gap-3 py-5 pb-[calc(var(--contour)+1.5rem)] max-[380px]:flex-col max-[380px]:items-center max-[380px]:gap-3 md:gap-8 md:px-[clamp(1.5rem,4vw,3.5rem)] md:py-14">
        <div className="min-w-0 flex-1 max-[380px]:w-full">
          <Kicker>Tinted SPF 50</Kicker>
          <Display id="spf" a="Your shade." b="Daily SPF." className="mt-3 text-[clamp(2.1rem,9vw,4.3rem)]" />
          <p className="mt-3 max-w-[30ch] text-[0.9375rem] text-ink-soft md:text-base">Seven shades. Find yours by the name on your bottle, or ask for help choosing.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/vivante-tinted-spf" className="btn btn-primary">
              Shop all shades <ArrowIcon width={18} height={18} />
            </Link>
          </div>
        </div>
        <PackObject product={SPF} className="aspect-[108/190] w-[8.25rem] md:aspect-[205/330] md:w-[min(42%,18rem)]" sizes="(min-width: 768px) 288px, 132px" />
      </div>
    </section>
  );
}

function SerumEditorial() {
  return (
    <section
      aria-labelledby="ha"
      className="contour seam-618 overflow-x-clip bg-[linear-gradient(#4b6067_0%,#7b9195_33%,#cfdcdd_49%,#dee5e4_62%)] pb-[var(--contour)] md:grid md:min-h-[clamp(28rem,37vw,36rem)] md:grid-cols-[50%_50%] md:bg-[linear-gradient(90deg,#4b6067_0%,#5c7178_18%,#748a90_32%,#92a7aa_41%,#b1c1c3_49%,#cbd7d7_57%,#dee5e4_68%,#dee5e4_100%)]"
    >
      <Image
        src="/studio/human/evening.webp"
        alt="A woman with eyes closed touching her cheek, against a deep teal background"
        width={2048}
        height={1366}
        sizes="(min-width: 768px) 62vw, 100vw"
        className="serum-editorial-photo photo-tone fade-b-long md-fade-r-long block h-[18.3rem] w-full object-cover object-[50%_0%] md:absolute md:inset-y-0 md:left-0 md:h-full md:w-[61.8%]"
      />
      <div className="container-x relative flex items-end justify-between gap-4 pt-2 max-[389px]:flex-col max-[389px]:items-center max-[389px]:gap-3 md:col-start-2 md:items-center md:px-[clamp(1.5rem,5vw,4.5rem)] md:py-16">
        <div className="max-[389px]:w-full">
          <Kicker>Vivanté Precision</Kicker>
          <Display id="ha" a="Hyaluronic" b="Acid Serum" className="mt-3 text-[clamp(2.2rem,9vw,4.1rem)]" />
          <Link href={`/product/${HA.slug}`} className="btn btn-primary mt-6 whitespace-nowrap max-[380px]:px-5">
            View serum · {money(HA.price)} <ArrowIcon width={18} height={18} />
          </Link>
        </div>
        <PackObject product={HA} className="aspect-[164/265] w-[7.75rem] md:aspect-[259/360] md:w-[min(44%,22rem)]" sizes="(min-width: 768px) 352px, 124px" />
      </div>
    </section>
  );
}

const FOUNDER_FACTS = [
  { k: "Since 2004", v: "In medical aesthetics" },
  { k: "Certified", v: "In a wide range of cosmeceutical skincare" },
  { k: "Curated", v: "Every formula in the Vivanté range" },
];

function Founder() {
  return (
    <section
      aria-labelledby="founder"
      className="contour seam-382 relative isolate overflow-hidden bg-[linear-gradient(172deg,#fbf8f2_0%,#f1e5d1_55%,#f8f3e9_100%)] pb-14 pt-[calc(var(--contour)+2.25rem)] md:pb-20 md:pt-[calc(var(--contour)+3.5rem)]"
    >
      <span aria-hidden className="leaf-light leaf-right inset-0 -z-10" />
      <div className="container-x grid items-center gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-[clamp(2.5rem,6vw,6rem)] lg:max-w-[76rem]">
        <figure className="reveal relative mx-auto w-[min(78%,19rem)] md:mx-0 md:ml-auto md:w-[min(100%,23rem)]">
          <span className="niche-a relative block aspect-[4/5] overflow-hidden bg-[#efe4d3] shadow-[0_2rem_3rem_-1.75rem_rgb(92_58_30/0.35)]">
            <Image
              src={FOUNDER.image}
              alt={`Portrait of ${FOUNDER.name}`}
              fill
              loading="lazy"
              sizes="(min-width: 768px) 23rem, 78vw"
              className="object-cover object-[50%_18%]"
            />
          </span>
          <figcaption className="absolute bottom-[1.25rem] right-[-6%] rounded-full bg-porcelain/90 px-4 py-2 text-[0.8125rem] font-bold shadow-[0_0.5rem_1.25rem_-0.5rem_rgb(60_30_20/0.3)] backdrop-blur md:right-[-10%]">
            {FOUNDER.name}
            <span className="ml-1.5 font-normal text-ink-soft">Medical aesthetics</span>
          </figcaption>
        </figure>
        <div className="reveal">
          <Kicker>{FOUNDER.title}</Kicker>
          <Display id="founder" a="Every formula," b="chosen by a doctor." className="mt-3 text-[clamp(2.2rem,8vw,3.75rem)]" />
          <p className="mt-5 max-w-[46ch] text-[0.9375rem] text-ink-soft md:text-[1.0625rem]">{FOUNDER.paragraphs[1]}</p>
          <dl className="mt-7 grid max-w-[36rem] grid-cols-3 border-y border-ink/10">
            {FOUNDER_FACTS.map((f, i) => (
              <div key={f.k} className={`min-w-0 py-4 pr-2 md:pr-3 ${i ? "border-l border-ink/10 pl-2.5 md:pl-5" : ""}`}>
                <dt className="display whitespace-nowrap text-[clamp(1.1rem,4.4vw,1.6rem)] leading-tight">{f.k}</dt>
                <dd className="mt-1 text-[0.75rem] leading-snug text-ink-soft md:text-[0.8125rem]">{f.v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/about" className="link mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold">
            Read her story <ArrowIcon width={16} height={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Directory />
      <Suspense fallback={<TrendingFallback />}><TrendingSection /></Suspense>

      <section aria-labelledby="essentials" className="pb-[calc(var(--contour)+2.5rem)] pt-8 md:pb-[calc(var(--contour)+4.5rem)] md:pt-16">
        <div className="container-x">
          <SectionHead id="essentials" a="Find your" b="everyday essentials." href="/shop" cta="Shop all" />
          <Tabs className="mt-5" label="Essentials" labels={ESSENTIALS.map(([l]) => l)} panels={ESSENTIALS.map(([l, ps]) => <Shelf key={l} products={ps} />)} />
        </div>
      </section>

      <MirrorRitual />
      <CleanseRitual />
      <IngredientPanelSection panel={PANELS["refining-cleanse"]} />

      <section aria-labelledby="ranges" className="pt-6 md:pt-10">
        <div className="container-x mb-2">
          <SectionHead id="ranges" a="Explore the" b="Vivanté ranges." href="/shop" cta="All skincare" />
        </div>
        <SnapCarousel
          label="Vivanté ranges"
          railClassName="mb-[calc(var(--contour)+0.5rem)] [mask-image:linear-gradient(90deg,transparent,#000_3%,#000_94%,transparent)]"
          trackClassName="contour seam-618"
          labels={RANGE_TOUR.map((r) => RANGE_BY_SLUG[r.slug].name)}
          slides={RANGE_TOUR.map((r) => (
            <RangeSlide key={r.slug} {...r} />
          ))}
        />
      </section>

      <Sunlight />
      <IngredientPanelSection panel={PANELS["spf-sunflower"]} only={["tinted-spf-honey"]} side="right" />

      <section aria-labelledby="vitality" className="pb-[calc(var(--contour)+2.5rem)] pt-9 md:pb-[calc(var(--contour)+4.5rem)] md:pt-16">
        <div className="container-x">
          <SectionHead id="vitality" a="Vitality" b="supplements" href="/supplements" cta="View all" />
          <div className="mt-7">
            <Shelf products={SUPPLEMENTS} />
          </div>
        </div>
      </section>

      <SerumEditorial />
      <IngredientPanelSection panel={PANELS["precision-citrus"]} only={["precision-hyaluronic-acid-serum"]} className="pb-[calc(var(--contour)+2.5rem)] md:pb-[calc(var(--contour)+4rem)]" />

      <Founder />

      <section aria-labelledby="help" className="bg-[linear-gradient(120deg,#f8f3e9,#fbf9f5)]">
        <div className="container-x flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between md:py-[4.5rem]">
          <div>
            <Kicker>Nita Glow · South Africa</Kicker>
            <h2 id="help" className="display mt-3 text-[clamp(2.4rem,9vw,4rem)] leading-none">
              Need help <em className="italic">choosing?</em>
            </h2>
            <p className="mt-3 max-w-[40ch] text-ink-soft">Answer a few questions for a routine, or message us on WhatsApp. A real person replies.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/skin-concerns" className="btn btn-primary">
              Help me choose <ArrowIcon width={18} height={18} />
            </Link>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 text-sm font-bold">
              Ask Nita Glow <ArrowIcon width={16} height={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
