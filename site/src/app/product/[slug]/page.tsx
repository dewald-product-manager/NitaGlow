import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, ViewTransition } from "react";
import { notFound } from "next/navigation";
import { BuyBox, StickyBuyBar } from "@/components/add-to-cart";
import { JsonLd } from "@/components/json-ld";
import { ProductImage } from "@/components/product-image";
import { ProductGrid } from "@/components/product-card";
import { WarnIcon } from "@/components/icons";
import { familyOf, getProduct, PRODUCTS, rangeOf, relatedProducts, summary } from "@/lib/catalog";
import { displayName } from "@/lib/catalog-lite";
import { money } from "@/lib/money";
import { SPF_SHADES } from "@/data/ranges";
import { goodFor, pricePer10ml, rampFor, stepUpNote } from "@/lib/product-guidance";
import { SITE, VITALITY_DISCLAIMER } from "@/data/site";
import { ACTIVES } from "@/data/actives";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = `${p.name}${p.size ? ` ${p.size}` : ""}`;
  return {
    title,
    description: `${summary(p, 150)} ${money(p.price)}. Delivered across South Africa.`,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title, images: [{ url: p.image, alt: p.imageAlt }] },
  };
}

const SECTIONS = [
  ["benefits", "Benefits"],
  ["howToUse", "How to use"],
  ["ingredients", "Ingredients"],
  ["sideEffects", "Side effects"],
] as const;

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductView params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="container-x grid animate-pulse gap-10 pb-16 pt-12 lg:grid-cols-12 lg:gap-16" aria-busy="true" aria-label="Loading product">
      <div className="aspect-square rounded-tile bg-paper lg:col-span-7" />
      <div className="space-y-4 lg:col-span-5">
        <div className="h-7 w-40 rounded-full bg-mist" />
        <div className="h-14 w-4/5 rounded bg-mist" />
        <div className="h-10 w-32 rounded bg-mist" />
        <div className="h-12 w-full rounded-full bg-mist" />
      </div>
    </div>
  );
}

async function ProductView({ params }: { params: PageProps<"/product/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const range = rangeOf(p);
  const family = familyOf(p.slug);
  const concerns = goodFor(p.slug);
  const ramp = rampFor(p.slug);
  const actives = ACTIVES.filter((a) => a.products.includes(p.slug));
  const stepUp = stepUpNote(p);
  const per10 = pricePer10ml(p);
  const related = relatedProducts(p);
  const isSupplement = p.range === "supplements";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    image: `${SITE.url}${p.image}`,
    description: summary(p, 300),
    brand: { "@type": "Brand", name: "Vivanté" },
    offers: {
      "@type": "Offer",
      priceCurrency: "ZAR",
      price: (p.price / 100).toFixed(2),
      availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${SITE.url}/product/${p.slug}`,
      seller: { "@type": "Organization", name: "NitaGlow" },
    },
  };

  return (
    <div style={{ ["--swatch" as string]: range.color }}>
      <JsonLd data={jsonLd} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Shop", item: `${SITE.url}/shop` },
            { "@type": "ListItem", position: 2, name: range.name, item: `${SITE.url}/${range.slug}` },
            { "@type": "ListItem", position: 3, name: displayName(p), item: `${SITE.url}/product/${p.slug}` },
          ],
        }}
      />

      <nav aria-label="Breadcrumb" className="container-x pt-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/shop" className="hover:text-ink">Shop</Link></li>
          <li aria-hidden>/</li>
          <li><Link href={`/${range.slug}`} className="hover:text-ink">{range.name}</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-ink">{displayName(p)}</li>
        </ol>
      </nav>

      <div className="container-x grid gap-10 pb-16 pt-6 lg:grid-cols-12 lg:gap-16 lg:pb-24">
        {/* Image */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <ViewTransition name={`product-${p.slug}`} share="morph" default="none">
              <ProductImage src={p.image} alt={p.imageAlt} preload quality={90} sizes="(min-width: 1024px) 55vw, 100vw" className="rounded-tile" />
            </ViewTransition>
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-5">
          <Link
            href={`/${range.slug}`}
            className="inline-flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-sm font-semibold"
            style={{ background: `color-mix(in srgb, ${range.color} 12%, white)` }}
          >
            <span aria-hidden className="size-4 rounded-full" style={{ background: range.color }} />
            Vivanté {range.name}
          </Link>
          <h1 className="display mt-4 text-[clamp(2.25rem,4.2vw,3.5rem)]">{p.name.replace(/^Vivanté\s+/, "")}</h1>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-ink-soft">
            {p.size && <span>{p.size}</span>}
            {p.highlight && <span>{p.highlight}</span>}
            <span className="text-muted">SKU {p.sku}</span>
          </p>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
            <span className="display text-3xl tabular-nums">{money(p.price)}</span>
            {per10 && <span className="text-sm tabular-nums text-muted">{money(per10)} per 10 ml</span>}
          </p>

          {family && (
            <fieldset className="mt-8">
              <legend className="text-sm font-semibold">
                {family.kind}: <span className="font-normal text-ink-soft">{family.names[family.slugs.indexOf(p.slug)]}</span>
              </legend>
              <ul className="mt-3 flex flex-wrap gap-2">
                {family.slugs.map((s, i) => {
                  const current = s === p.slug;
                  const shade = SPF_SHADES[s];
                  return (
                    <li key={s}>
                      <Link
                        href={`/product/${s}`}
                        aria-current={current ? "true" : undefined}
                        className={`flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                          current ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink"
                        }`}
                      >
                        {shade && <span aria-hidden className="size-4 rounded-full ring-1 ring-black/15" style={{ background: shade }} />}
                        {family.names[i]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {family.kind === "Shade" && (
                <p className="mt-3 text-sm text-ink-soft">
                  Not sure which is yours?{" "}
                  <a
                    href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi NitaGlow, please help me choose my Tinted SPF shade. I'll send a photo in daylight.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-ink"
                  >
                    Send us a daylight photo on WhatsApp
                  </a>{" "}
                  and we&apos;ll match you.
                </p>
              )}
            </fieldset>
          )}

          {stepUp && (
            <p className="mt-4 rounded-tile bg-paper px-4 py-3 text-sm text-ink-soft">
              {stepUp.text}{" "}
              <Link href={stepUp.href} className="link text-ink">
                {stepUp.cta}
              </Link>
            </p>
          )}

          <div className="mt-8">
            <BuyBox slug={p.slug} inStock={p.inStock} priceLabel={money(p.price)} />
          </div>

          <ul className="mt-6 grid gap-2 border-y border-line py-5 text-sm text-ink-soft">
            <li>
              Delivered by courier anywhere in South Africa.{" "}
              <Link href="/returns" className="link text-ink">
                Delivery and returns
              </Link>
            </li>
            <li>Pay by card, Instant EFT (PayFast) or direct bank transfer.</li>
            <li>If your skin reacts, stop using it and WhatsApp us a photo. We&apos;ll help you adjust your routine.</li>
            <li>
              Not sure it&apos;s right for you?{" "}
              <a href={`${SITE.whatsapp}?text=${encodeURIComponent(`Hi NitaGlow, is ${p.name} right for my skin?`)}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4 hover:text-cobalt">
                Ask us on WhatsApp
              </a>
            </li>
          </ul>

          {p.cautions.length > 0 && (
            <div className="mt-6 flex gap-3 rounded-tile border border-[#e7c9a3] bg-[#fdf6ec] p-4 text-sm text-[#5b3d17]" role="note">
              <WarnIcon className="mt-0.5 shrink-0" />
              <div className="space-y-1">
                {p.cautions.map((c) => (
                  <p key={c}>{c}</p>
                ))}
              </div>
            </div>
          )}

          {isSupplement && (
            <p className="mt-6 rounded-tile bg-paper p-4 text-xs leading-relaxed text-ink-soft" role="note">
              {VITALITY_DISCLAIMER}
            </p>
          )}

          {p.overview && <div className="prose-copy mt-8" dangerouslySetInnerHTML={{ __html: p.overview }} />}

          {actives.length > 0 && (
            <section aria-labelledby="actives-heading" className="mt-8">
              <h2 id="actives-heading" className="font-semibold">
                Key actives in this bottle
              </h2>
              <ul className="mt-3 grid gap-2">
                {actives.map((a) => (
                  <li key={a.slug}>
                    <details className="group rounded-tile border border-line bg-paper open:border-ink">
                      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                        <span>
                          <span className="block text-sm font-semibold">{a.name}</span>
                          <span className="block text-xs text-muted">{a.does[0]}</span>
                        </span>
                        <span aria-hidden className="text-lg leading-none text-ink-soft transition-transform duration-[var(--duration-fast)] group-open:rotate-45">+</span>
                      </summary>
                      <div className="border-t border-line px-4 pb-4 pt-3 text-sm text-ink-soft">
                        <p>{a.definition}</p>
                        <p className="mt-2"><span className="font-semibold text-ink">Go carefully: </span>{a.careful}</p>
                        <Link href={`/actives#${a.slug}`} className="link mt-3 inline-block font-semibold text-ink">
                          Read the full guide to {a.name}
                        </Link>
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {ramp && (
            <section aria-labelledby="ramp-heading" className="mt-8 rounded-tile border border-line bg-paper p-5">
              <h2 id="ramp-heading" className="font-semibold">
                {ramp.title}
              </h2>
              <ol className="relative mt-4 grid gap-4 pl-6">
                <span aria-hidden className="absolute bottom-2 left-[0.3125rem] top-2 w-px bg-line" />
                {ramp.steps.map((st) => (
                  <li key={st.when} className="relative text-sm">
                    <span aria-hidden className="absolute -left-6 top-1 size-[0.6875rem] rounded-full border-2 border-paper" style={{ background: range.color }} />
                    <span className="block font-semibold">{st.when}</span>
                    <span className="text-ink-soft">{st.what}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-line pt-3 text-sm text-ink-soft">{ramp.pause}</p>
            </section>
          )}

          <div className="mt-8 border-t border-line">
            {SECTIONS.filter(([k]) => p[k]).map(([k, label], i) => (
              <details key={k} className="group border-b border-line" open={i === 0 && !p.overview}>
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {isSupplement && k === "howToUse" ? "Directions for use" : label}
                  <span aria-hidden className="relative size-4">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-px bg-current transition-transform duration-200 group-open:scale-y-0" />
                  </span>
                </summary>
                <div className="prose-copy pb-6 text-[0.98rem]" dangerouslySetInnerHTML={{ __html: p[k] }} />
              </details>
            ))}
          </div>

          {concerns.length > 0 && (
            <section aria-labelledby="goodfor-heading" className="mt-10">
              <h2 id="goodfor-heading" className="font-semibold">
                Recommended in Vivanté routines for
              </h2>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {concerns.map((c) => (
                  <li key={c.concern}>
                    <Link href={`/skin-concerns?routine=${c.routineId}`} className="group flex items-center justify-between gap-4 py-3">
                      <span>
                        <span className="block text-sm font-semibold group-hover:text-cobalt">{c.label}</span>
                        <span className="block text-xs text-muted first-letter:uppercase">{c.skinTypes.join(", ")} skin</span>
                      </span>
                      <span className="text-sm text-ink-soft group-hover:text-ink">See routine</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-line bg-paper">
          <div className="container-x py-16">
            <h2 id="related-heading" className="display text-[clamp(1.75rem,3vw,2.5rem)]">
              {p.range === "vivante-tinted-spf" ? "Pair with a Precision serum" : related.every((r) => r.range === p.range) ? `More from ${range.name}` : "You may also need"}
            </h2>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}
      <StickyBuyBar slug={p.slug} name={displayName(p)} price={money(p.price)} inStock={p.inStock} />
    </div>
  );
}
