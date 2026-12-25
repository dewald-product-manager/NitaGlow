import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/product-card";
import { getProduct, rangesWithCounts, type Product } from "@/lib/catalog";
import { ABOUT, FOUNDER, TESTIMONIALS } from "@/data/site";
import { CONCERNS } from "@/data/regimes";

const FEATURED = [
  "precision-vitamin-c-20-serum",
  "precision-vitamin-a-3-serum",
  "precision-hyaluronic-acid-serum",
  "precision-illuminating-serum",
]
  .map(getProduct)
  .filter(Boolean) as Product[];

export default function Home() {
  const ranges = rangesWithCounts();
  return (
    <>
      {/* Hero: the real Vivanté line-up, shot on the same porcelain white as the page */}
      <section className="relative overflow-hidden">
        <div className="container-x grid items-center gap-8 pb-12 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-14">
          <div className="relative z-10 lg:col-span-5">
            <h1 className="display text-[clamp(2.75rem,6.4vw,5.6rem)] leading-[0.95]">Cosmeceutical skincare, matched to your skin.</h1>
            <p className="mt-6 max-w-[34rem] text-lg text-ink-soft">
              The full Vivanté range, curated by Dr. Aniali. Medically researched actives, combined into routines for sensitive, ageing, pigmented
              and acne-prone skin.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/skin-concerns" className="btn btn-primary">
                Find your routine
              </Link>
              <Link href="/shop" className="btn btn-secondary">
                Shop all products
              </Link>
            </div>
            <ul className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-5 text-sm text-ink-soft">
              <li>
                <strong className="block text-ink">Made in SA</strong>
                Proudly South African
              </li>
              <li>
                <strong className="block text-ink">14 routines</strong>
                For 5 skin concerns
              </li>
              <li>
                <strong className="block text-ink">Pay your way</strong>
                Card, Instant EFT or transfer
              </li>
            </ul>
          </div>
          <div className="relative lg:col-span-7">
            <div className="relative -mx-5 aspect-[3600/2295] sm:mx-0 lg:-mr-[12%] [mask-image:radial-gradient(closest-side,#000_72%,transparent_100%)] [mask-size:100%_100%] [-webkit-mask-image:radial-gradient(closest-side,#000_72%,transparent_100%)]">
              <Image
                src="/images/regimes/sensitive-dry.jpg"
                alt="Vivanté Vitality Gut Health and Collagen, Hydrating Cleanse, Sublime creams, Resilience eye gel cream, Precision serums and Vitality C"
                fill
                preload
                fetchPriority="high"
                quality={90}
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Range index: every range, colour-coded after its packaging */}
      <section aria-labelledby="ranges-heading" className="border-y border-line bg-paper">
        <div className="container-x py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="ranges-heading" className="display max-w-xl text-[clamp(2rem,4vw,3.25rem)]">
              Ten ranges, each for a job.
            </h2>
            <p className="max-w-md text-ink-soft">Every Vivanté range targets one skin need. The colour on each pack is the colour you&apos;ll see here.</p>
          </div>
          <ul className="mt-12 grid border-t border-line sm:grid-cols-2">
            {ranges.map((r) => (
              <li key={r.slug} className="border-b border-line sm:odd:border-r sm:odd:pr-8 sm:even:pl-8">
                <Link href={`/${r.slug}`} className="group flex items-center gap-5 py-5">
                  <span
                    aria-hidden
                    className="h-14 w-2 shrink-0 rounded-full transition-[width] duration-300 ease-[var(--ease-out-soft)] group-hover:w-4"
                    style={{ background: r.color }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="display block text-2xl group-hover:text-cobalt">{r.name}</span>
                    <span className="block text-sm text-muted">{r.short}</span>
                  </span>
                  <span className="text-sm tabular-nums text-muted">
                    {r.count} {r.count === 1 ? "product" : "products"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Precision serums */}
      <section aria-labelledby="precision-heading" className="container-x py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="precision-heading" className="display text-[clamp(2rem,4vw,3.25rem)]">
              The Precision serums
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">
              Vitamin A, vitamin C, hyaluronic acid and more, in cobalt glass. The active step in every Vivanté routine.
            </p>
          </div>
          <Link href="/vivante-precision" className="btn btn-secondary">
            See all 11 Precision products
          </Link>
        </div>
        <div className="mt-10">
          <ProductGrid products={FEATURED} />
        </div>
      </section>

      {/* Routine finder teaser */}
      <section aria-labelledby="routine-heading" className="bg-ink text-white">
        <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <h2 id="routine-heading" className="display text-[clamp(2rem,4vw,3.25rem)]">
              What does your skin need?
            </h2>
            <p className="mt-4 max-w-md text-white/75">
              Choose your concern and skin type to get the morning, evening and supplement routine Vivanté recommends, step by step. Add the whole
              routine to your cart in one go.
            </p>
            <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-tile">
              <Image src="/images/site/skincare-ritual.jpg" alt="A woman applying moisturiser in front of a round mirror" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {CONCERNS.map((c) => (
              <li key={c.id} className="border-b border-white/15 first:border-t">
                <Link href={`/skin-concerns?concern=${encodeURIComponent(c.id)}`} className="group flex items-baseline justify-between gap-6 py-6">
                  <span>
                    <span className="display block text-[clamp(1.75rem,3.2vw,2.6rem)] group-hover:text-[#9fb0ff]">{c.id}</span>
                    <span className="mt-1 block text-white/65">{c.summary}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-white/80 group-hover:text-white">See routines</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About + founder */}
      <section aria-labelledby="about-heading" className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <h2 id="about-heading" className="display text-[clamp(2rem,4vw,3.25rem)]">
            Focused care, with fewer products.
          </h2>
          <p className="mt-6 text-lg text-ink">{ABOUT.intro}</p>
          <div className="prose-copy mt-4 space-y-4">
            {ABOUT.paragraphs.slice(0, 2).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link href="/about" className="btn btn-secondary mt-8">
            About Vivanté
          </Link>
        </div>
        <figure className="grid grid-cols-[minmax(0,10rem)_1fr] items-end gap-6 self-end lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[535/582] overflow-hidden rounded-tile bg-paper">
            <Image src={FOUNDER.image} alt={`Portrait of ${FOUNDER.name}`} fill sizes="160px" className="object-cover" />
          </div>
          <figcaption>
            <p className="display-light text-xl leading-snug">
              &ldquo;A meticulously crafted collection of ingredients, selected for their proven effectiveness in skin rejuvenation.&rdquo;
            </p>
            <p className="mt-3 text-sm text-muted">
              <strong className="text-ink">{FOUNDER.name}</strong>, in medical aesthetics since 2004
            </p>
          </figcaption>
        </figure>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="testimonials-heading" className="border-t border-line bg-paper">
        <div className="container-x py-16 lg:py-24">
          <h2 id="testimonials-heading" className="display text-[clamp(2rem,4vw,3.25rem)]">
            In their words
          </h2>
          <ul className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:thin]">
            {TESTIMONIALS.map((t) => (
              <li key={t.name} className="flex w-[min(26rem,85vw)] shrink-0 snap-start flex-col rounded-tile bg-porcelain p-7">
                <blockquote className="display-light text-lg leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
                <p className="mt-auto pt-6 text-sm">
                  <strong>{t.name}</strong>
                  <span className="block text-muted">{t.role}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
