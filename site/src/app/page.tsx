import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { getProduct, rangesWithCounts, type Product } from "@/lib/catalog";
import { money } from "@/lib/money";
import { BRAND, FOUNDER, SITE, TESTIMONIALS } from "@/data/site";
import { CONCERNS } from "@/data/regimes";
import { RANGE_BY_SLUG, SPF_SHADES } from "@/data/ranges";
import { ACTIVES } from "@/data/actives";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const pick = (slugs: string[]) => slugs.map(getProduct).filter(Boolean) as Product[];

// "The five we'd start with": one product for each core job.
const STARTERS = pick([
  "precision-vitamin-c-20-serum",
  "tinted-spf-honey",
  "precision-vitamin-a-3-serum",
  "purify-oil-control-gel-cream",
  "vivante-hydrating-cleanse",
]);

const VITAMIN_C = getProduct("precision-vitamin-c-20-serum")!;

const DAILY_THREE = [
  {
    when: "Morning",
    title: "Vitamin C",
    body: "After cleansing, on its own. Helps protect against the look of daily stress and evens out tone.",
    product: getProduct("precision-vitamin-c-20-serum")!,
  },
  {
    when: "Every day",
    title: "SPF, in your shade",
    body: "The last step every morning, all year. It protects everything else you do.",
    product: getProduct("tinted-spf-honey")!,
    href: "/vivante-tinted-spf",
  },
  {
    when: "Evening",
    title: "Vitamin A",
    body: "Renews while you sleep. Start at 3%, every third evening, and build up slowly.",
    product: getProduct("precision-vitamin-a-3-serum")!,
  },
];

const SHADES = [
  ["tinted-spf-pearl", "Pearl"],
  ["tinted-spf-creme", "Crème"],
  ["tinted-spf-beige", "Beige"],
  ["tinted-spf-honey", "Honey"],
  ["tinted-spf-almond", "Almond"],
  ["tinted-spf-taupe", "Taupe"],
  ["tinted-spf-tawny", "Tawny"],
] as const;

const VITAMIN_A_PATH = [
  { slug: "precision-vitamin-a-3-serum", step: "Vitamin A 3%", note: "A pea-sized amount every third evening, then every second. Finish one bottle first." },
  { slug: "precision-vitamin-a-5-serum", step: "Vitamin A 5%", note: "Once you have finished a bottle of 3% and your skin is comfortable." },
  { slug: "transform-restoring-cream-stage-1", step: "Transform Stage 1", note: "For mature skin ready for more. Guided by our team." },
  { slug: "transform-restoring-cream-stage-2", step: "Stage 2", note: "Step up only when Stage 1 is comfortable." },
  { slug: "transform-restoring-cream-stage-3", step: "Stage 3", note: "The strongest step. Ask us before you start." },
].map((s) => ({ ...s, product: getProduct(s.slug)! }));

// Each concern borrows the colour of the range that leads its routine.
const CONCERN_COLOUR: Record<string, string> = {
  Sensitive: RANGE_BY_SLUG["vivante-resilience"].color,
  "Age-prevent": RANGE_BY_SLUG["vivante-precision"].color,
  "Anti-ageing": RANGE_BY_SLUG["vivante-transform"].color,
  Pigmentation: RANGE_BY_SLUG["vivante-radiance"].color,
  Acne: RANGE_BY_SLUG["vivante-purify"].color,
};
const CONCERN_LABEL: Record<string, string> = {
  Sensitive: "Sensitive and reactive",
  "Age-prevent": "Early lines, prevention",
  "Anti-ageing": "Lines and loss of firmness",
  Pigmentation: "Uneven tone and dark marks",
  Acne: "Breakouts and oil",
};

const HEADLINE = BRAND.tagline.split(" ");

export default function Home() {
  const ranges = rangesWithCounts();
  return (
    <>
      {/* 1. Hero: human skin beside clinical glass */}
      <section className="relative overflow-hidden">
        <div className="container-x grid items-center gap-10 pb-14 pt-10 lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-10">
          <div className="relative z-10 lg:col-span-6 xl:col-span-5">
            <h1 className="display text-[clamp(3rem,7.2vw,6.4rem)] leading-[0.94]" aria-label={BRAND.tagline}>
              {HEADLINE.map((w, i) => (
                <span key={i} aria-hidden className="rise-word" style={{ ["--w" as string]: i }}>
                  {w}
                  {i < HEADLINE.length - 1 ? "\u00a0" : ""}
                </span>
              ))}
            </h1>
            <p className="fade-in mt-7 max-w-[32rem] text-lg text-ink-soft">
              Vivanté cosmeceutical skincare, curated by Dr. Aniali after twenty years in medical aesthetics. Vitamin C by day, vitamin A by night, SPF
              always.
            </p>
            <div className="fade-in mt-9 flex flex-wrap gap-3">
              <Link href="/skin-concerns" className="btn btn-primary max-sm:w-full">
                Find your routine
              </Link>
              <Link href="/shop" className="btn btn-secondary max-sm:w-full">
                Shop all 42 products
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6 xl:col-span-7">
            <div className="fade-in relative ml-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-tile bg-[#d9a659] lg:aspect-auto lg:h-[clamp(32rem,calc(100svh-11rem),46rem)] lg:max-w-none">
              <Image
                src="/images/editorial/portrait-profile.jpg"
                alt="Profile of a woman with deep brown skin and a long braided ponytail against a warm ochre background"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 46vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
            {/* Product tile overlapping the portrait: the clinical half of the pair */}
            <Link
              href={`/product/${VITAMIN_C.slug}`}
              className="fade-in group absolute -bottom-6 left-0 flex w-[min(19.5rem,72%)] items-center gap-3 rounded-tile bg-paper p-2.5 pr-4 shadow-[0_30px_60px_-30px_rgba(22,26,51,0.45)] sm:left-6 lg:-left-10 lg:bottom-10"
            >
              <ProductImage src={VITAMIN_C.image} alt="" sizes="80px" className="size-20 shrink-0 rounded-[0.25rem]" />
              <span className="min-w-0">
                <span className="block text-xs text-muted">Where most routines start</span>
                <span className="block text-sm font-semibold leading-snug group-hover:text-cobalt">Precision Vitamin C 20% Serum</span>
                <span className="block text-sm tabular-nums text-ink-soft">{money(VITAMIN_C.price)}</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Concern entry */}
      <section aria-labelledby="concerns-heading" className="border-t border-line bg-paper">
        <div className="container-x py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="concerns-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]" data-reveal>
              Start with what you see.
            </h2>
            <p className="max-w-sm text-ink-soft" data-reveal>
              Choose the concern that bothers you most. We&apos;ll show you the morning and evening routine Vivanté recommends.
            </p>
          </div>
          <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-5">
            {CONCERNS.map((c, i) => (
              <li key={c.id} className="w-[72vw] shrink-0 snap-start sm:w-auto" data-reveal style={{ ["--i" as string]: Math.min(i, 3) }}>
                <Link
                  href={`/skin-concerns?concern=${encodeURIComponent(c.id)}`}
                  className="group relative flex h-full min-h-48 flex-col overflow-hidden rounded-tile border border-line bg-porcelain p-5 transition-colors duration-200 [@media(hover:hover)]:hover:border-ink"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-500 ease-[var(--ease-settle)] [@media(hover:hover)]:group-hover:scale-y-[3]"
                    style={{ background: CONCERN_COLOUR[c.id] }}
                  />
                  <span className="display text-2xl">{CONCERN_LABEL[c.id] ?? c.id}</span>
                  <span className="mt-2 text-sm text-ink-soft">{c.summary}</span>
                  <span className="mt-auto pt-6 text-sm font-semibold">
                    <span className="link">See routines</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. The five we'd start with */}
      <section aria-labelledby="starters-heading" className="container-x py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal>
            <h2 id="starters-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              The five we&apos;d start with.
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">A cleanser, an antioxidant, a retinoid, an oil balancer and daily SPF. Between them, most of what skin needs.</p>
          </div>
          <Link href="/shop" className="link text-sm">
            Shop everything
          </Link>
        </div>
        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 xl:grid-cols-5">
          {STARTERS.map((p, i) => (
            <li key={p.slug} className="w-[60vw] shrink-0 snap-start md:w-auto" data-reveal style={{ ["--i" as string]: Math.min(i, 3) }}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* 4. The Daily Three: a real sequence, so it is numbered */}
      <section aria-labelledby="daily-heading" className="border-y border-line bg-paper">
        <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4" data-reveal>
            <h2 id="daily-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              Three steps. Most of what skin needs.
            </h2>
            <p className="mt-5 max-w-md text-ink-soft">
              We call it the Daily Three. It sits at the centre of every Vivanté routine, whatever your skin type. Add a cleanser and a moisturiser
              that suit you, and you have a complete routine.
            </p>
            <Link href="/skin-concerns" className="btn btn-primary mt-8 max-sm:w-full">
              Build my routine
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {DAILY_THREE.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-tile bg-porcelain p-5" data-reveal style={{ ["--i" as string]: i }}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="display text-3xl text-cobalt">{i + 1}</span>
                  <span className="text-muted">{s.when}</span>
                </div>
                <h3 className="display mt-6 text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
                <Link href={s.href ?? `/product/${s.product.slug}`} className="group mt-auto flex items-center gap-3 pt-6">
                  <ProductImage src={s.product.image} alt="" sizes="64px" className="size-16 shrink-0 rounded-[0.25rem]" />
                  <span className="text-sm">
                    <span className="block font-semibold group-hover:text-cobalt">{s.href ? "Tinted SPF, 7 shades" : s.product.name.replace(/^Vivanté\s+/, "")}</span>
                    <span className="tabular-nums text-muted">{money(s.product.price)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Manifesto: the soul of the house, set large */}
      <section aria-labelledby="manifesto-heading" className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/editorial/golden-hour.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover object-[50%_35%] opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="container-x py-20 lg:py-32">
          <h2 id="manifesto-heading" className="text-sm font-semibold text-white/70">
            {BRAND.essence}
          </h2>
          <div className="mt-6 max-w-4xl space-y-5">
            {BRAND.manifesto.map((line, i) => (
              <p
                key={line}
                data-reveal
                style={{ ["--i" as string]: Math.min(i, 3) }}
                className={i === BRAND.manifesto.length - 1 ? "display text-[clamp(2.25rem,5vw,4.25rem)]" : "display-light text-[clamp(1.35rem,2.6vw,2.1rem)] text-white/90"}
              >
                {line}
              </p>
            ))}
          </div>
          <Link href="/about" className="btn btn-on-dark mt-10">
            Read what we believe
          </Link>
        </div>
      </section>

      {/* 6. Seven shades */}
      <section aria-labelledby="shades-heading" className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
        <div className="lg:col-span-5" data-reveal>
          <h2 id="shades-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]">
            Seven shades. Pearl to Tawny.
          </h2>
          <p className="mt-5 max-w-md text-ink-soft">
            Tinted sun protection made to disappear into South African skin, from the fairest to the deepest. Not sure which is yours? Send us a photo
            in daylight and we&apos;ll suggest one.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/vivante-tinted-spf" className="btn btn-primary max-sm:w-full">
              Shop Tinted SPF
            </Link>
            <a
              href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi NitaGlow, please help me choose my Tinted SPF shade.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link text-sm"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
        <ul className="grid grid-cols-4 gap-x-3 gap-y-8 sm:grid-cols-7 lg:col-span-7">
          {SHADES.map(([slug, name], i) => (
            <li key={slug} data-reveal style={{ ["--i" as string]: Math.min(i, 3) }}>
              <Link href={`/product/${slug}`} className="group flex flex-col items-center gap-3 text-center">
                <span
                  aria-hidden
                  className="relative block aspect-[1/2.2] w-full max-w-16 overflow-hidden rounded-full ring-1 ring-black/10 transition-transform duration-500 ease-[var(--ease-settle)] [@media(hover:hover)]:group-hover:-translate-y-2"
                  style={{ background: SPF_SHADES[slug] }}
                >
                  <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/35 to-transparent" />
                </span>
                <span className="text-sm font-semibold group-hover:text-cobalt">{name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Dr. Aniali */}
      <section aria-labelledby="founder-heading" className="border-t border-line bg-paper">
        <div className="container-x grid gap-10 py-16 md:grid-cols-12 lg:py-24">
          <div className="md:col-span-4 lg:col-span-3" data-reveal>
            <div className="relative aspect-[535/582] overflow-hidden rounded-tile bg-porcelain">
              <Image src={FOUNDER.image} alt={`Portrait of ${FOUNDER.name}`} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="md:col-span-8 lg:col-span-7 lg:col-start-5" data-reveal>
            <h2 id="founder-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              Curated by a practitioner, not a trend.
            </h2>
            <p className="display-light mt-8 text-[clamp(1.3rem,2.2vw,1.75rem)] text-ink">
              &ldquo;A meticulously crafted collection of ingredients, selected for their proven effectiveness in skin rejuvenation.&rdquo;
            </p>
            <p className="mt-6 max-w-2xl text-ink-soft">
              {FOUNDER.name} has worked in medical aesthetics since 2004. Every Vivanté product was chosen from years of prescribing cosmeceuticals in
              practice, for what it does and how well skin tolerates it.
            </p>
            <Link href="/about" className="link mt-6 inline-block text-sm">
              Meet {FOUNDER.name}
            </Link>
          </div>
        </div>
      </section>

      {/* 8. The Vitamin A Path: a sequence, drawn as a line */}
      <section aria-labelledby="path-heading" className="container-x py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <h2 id="path-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              Start low. Go slow.
            </h2>
            <p className="mt-5 max-w-md text-ink-soft">
              Vitamin A works best when skin builds tolerance. Start at 3%, step up to 5% when your skin is ready, and move on to Transform only when
              you need more. We&apos;re on WhatsApp at every step.
            </p>
            <Link href="/actives#vitamin-a" className="link mt-6 inline-block text-sm">
              How vitamin A works
            </Link>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-tile lg:col-span-6 lg:col-start-7" data-reveal>
            <Image
              src="/images/editorial/serum-hand.jpg"
              alt="A drop of serum falling from a glass dropper into an open palm"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </div>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-6">
          <span aria-hidden className="absolute left-[0.4375rem] top-2 h-[calc(100%-1rem)] w-px bg-line md:left-0 md:top-[0.4375rem] md:h-px md:w-full" />
          {VITAMIN_A_PATH.map((s, i) => (
            <li key={s.slug} className="relative pl-8 md:pl-0 md:pt-8" data-reveal style={{ ["--i" as string]: Math.min(i, 3) }}>
              <span
                aria-hidden
                className="absolute left-0 top-1 size-[0.9375rem] rounded-full border-2 border-porcelain md:top-0"
                style={{ background: i < 2 ? RANGE_BY_SLUG["vivante-precision"].color : RANGE_BY_SLUG["vivante-transform"].color }}
              />
              <Link href={`/product/${s.slug}`} className="group block">
                <span className="display block text-xl group-hover:text-cobalt">{s.step}</span>
                <span className="mt-1 block text-sm tabular-nums text-muted">{money(s.product.price)}</span>
                <span className="mt-2 block text-sm text-ink-soft">{s.note}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* 9. Ten ranges: the colour index taken from the packaging */}
      <section aria-labelledby="ranges-heading" className="border-y border-line bg-paper">
        <div className="container-x py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
            <h2 id="ranges-heading" className="display max-w-xl text-[clamp(2rem,4.4vw,3.5rem)]">
              Ten ranges, each for a job.
            </h2>
            <p className="max-w-md text-ink-soft">Every Vivanté range answers one skin need. The colour on each pack is the colour you&apos;ll see here.</p>
          </div>
          <ul className="mt-12 grid border-t border-line sm:grid-cols-2">
            {ranges.map((r) => (
              <li key={r.slug} className="border-b border-line sm:odd:border-r sm:odd:pr-8 sm:even:pl-8">
                <Link href={`/${r.slug}`} className="group flex items-center gap-5 py-5">
                  <span
                    aria-hidden
                    className="h-14 w-1.5 shrink-0 rounded-full transition-[width] duration-300 ease-[var(--ease-settle)] [@media(hover:hover)]:group-hover:w-4"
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

      {/* 10. Know what's in the bottle */}
      <section aria-labelledby="actives-heading" className="container-x py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <h2 id="actives-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              Know what&apos;s in the bottle.
            </h2>
            <p className="mt-5 max-w-md text-ink-soft">
              Every active in the range, explained plainly: what it does, how to start, who should be careful and how long it takes.
            </p>
            <Link href="/actives" className="btn btn-secondary mt-8 max-sm:w-full">
              Explore the Actives
            </Link>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-tile lg:block">
              <Image src="/images/editorial/texture-gel.jpg" alt="Two clear serum textures overlapping on a soft beige surface" fill sizes="30vw" className="object-cover" />
            </div>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-tile border border-line bg-line sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {ACTIVES.slice(0, 9).map((a, i) => (
              <li key={a.slug} className="bg-porcelain" data-reveal style={{ ["--i" as string]: Math.min(i % 3, 3) }}>
                <Link href={`/actives#${a.slug}`} className="group flex h-full flex-col p-6 transition-colors duration-200 [@media(hover:hover)]:hover:bg-paper">
                  <span className="display text-2xl group-hover:text-cobalt">{a.name}</span>
                  <span className="mt-1 text-xs text-muted">{a.aka}</span>
                  <span className="mt-4 text-sm text-ink-soft">{a.does[0]}.</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. In their words */}
      <section aria-labelledby="testimonials-heading" className="border-t border-line bg-paper">
        <div className="container-x py-16 lg:py-24">
          <h2 id="testimonials-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]" data-reveal>
            In their words.
          </h2>
          <ul tabIndex={0} aria-label="Customer testimonials" className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] sm:mx-0 sm:px-0">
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

      {/* 12. Ask before you buy */}
      <section aria-labelledby="consult-heading" className="bg-ink text-white">
        <div className="container-x grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="relative aspect-[3/2] overflow-hidden rounded-tile lg:col-span-6" data-reveal>
            <Image
              src="/images/editorial/ritual-bathroom.jpg"
              alt="A woman in a head wrap applying cream to her face in warm bathroom light"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8" data-reveal>
            <h2 id="consult-heading" className="display text-[clamp(2rem,4.4vw,3.5rem)]">
              Ask before you buy.
            </h2>
            <p className="mt-5 max-w-md text-white/75">
              Tell us about your skin on WhatsApp and we&apos;ll suggest where to start, what to skip and how to use it. Free, with no obligation to buy.
            </p>
            <a
              href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi NitaGlow, I'd like some advice on a skincare routine.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-on-dark mt-8 max-sm:w-full"
            >
              Start a WhatsApp consult
            </a>
          </div>
        </div>
      </section>

      {/* 13. Trust row: only promises the store keeps today */}
      <section aria-label="Why shop with NitaGlow" className="border-b border-line">
        <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-6 py-10 text-sm md:grid-cols-4">
          {[
            ["Made in South Africa", "Vivanté is formulated and made locally."],
            ["Delivered nationwide", "By courier, door to door."],
            ["Pay your way", "Card or Instant EFT via PayFast, or bank transfer."],
            ["Advice included", "Free skin advice on WhatsApp, before and after you buy."],
          ].map(([t, d]) => (
            <li key={t}>
              <strong className="block font-semibold">{t}</strong>
              <span className="text-ink-soft">{d}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
