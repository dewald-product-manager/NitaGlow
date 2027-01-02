import { InstalmentNote } from "@/components/instalment-note";
import { IngredientPanelSection } from "@/components/ingredient-panel";
import { panelForProduct } from "@/lib/ingredients";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductPurchase } from "@/components/add-to-cart";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { DeliveryEstimate } from "@/components/delivery-estimate";
import { CompareButton, type CompareItem } from "@/components/compare-sheet";
import { SaveButton, TrackView } from "@/components/product-actions";
import { WarnIcon, WhatsAppIcon } from "@/components/icons";
import { familyOf, getProduct, PRODUCTS, rangeOf, relatedProducts, summary } from "@/lib/catalog";
import { displayName, getLiteProduct, type LiteProduct } from "@/lib/catalog-lite";
import { money } from "@/lib/money";
import { assetsOf, compareSetOf, famClass, studioOf, textureOf } from "@/lib/studio";
import { SPF_SHADES } from "@/data/ranges";
import { goodFor, pricePer10ml, rampFor, stepUpNote } from "@/lib/product-guidance";
import { SHIPPING, SITE, VITALITY_DISCLAIMER } from "@/data/site";
import { ACTIVES } from "@/data/actives";

// The gallery is full bleed on phones. At desktop widths it shares an 88rem
// container with the product details, two gutters and a 4rem column gap.
const GALLERY_SIZES = "(min-width: 1408px) 624px, (min-width: 1024px) calc(50vw - 4rem), 100vw";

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
    openGraph: { title, images: [{ url: assetsOf(p.slug).scene, width: 960, height: 1120, alt: p.imageAlt }] },
  };
}

function Accordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group border-b border-ink/10" open={open}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="relative size-4 shrink-0">
          <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
          <span className="absolute inset-y-0 left-1/2 w-px bg-current transition-transform duration-200 group-open:scale-y-0" />
        </span>
      </summary>
      <div className="pb-6 text-[0.9375rem]">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  // The catalogue is static. Stream only the interactive gallery so that
  // price, copy and buying controls are always in the initial HTML.
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const range = rangeOf(p);
  const meta = studioOf(p.slug);
  const art = assetsOf(p.slug);
  const name = meta?.name ?? displayName(p);
  const family = familyOf(p.slug);
  const concerns = goodFor(p.slug);
  const ramp = rampFor(p.slug);
  const actives = ACTIVES.filter((a) => a.products.includes(p.slug));
  const texture = textureOf(p.slug);
  const stepUp = stepUpNote(p);
  const per10 = pricePer10ml(p);
  const related = relatedProducts(p).map((r) => getLiteProduct(r.slug)).filter(Boolean) as LiteProduct[];
  const isSupplement = p.range === "supplements";
  const chips = [...new Set([...(meta?.format.split(" · ") ?? []), ...(meta?.what ? [meta.what] : [])])].filter((c) => c && !c.startsWith("Shade"));

  const compare: CompareItem[] = compareSetOf(p.slug)
    .map((s) => {
      const lp = getLiteProduct(s);
      const m = studioOf(s);
      return lp && { slug: s, name: m?.short ?? displayName(lp), image: assetsOf(s).cutout, format: m?.format ?? "", what: m?.what ?? "", size: lp.size ?? "", price: lp.price, inStock: lp.inStock };
    })
    .filter(Boolean)
    .slice(0, 4) as CompareItem[];

  const ask = `${SITE.whatsapp}?text=${encodeURIComponent(`Hi Nita Glow, I have a question about ${p.name}.`)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    image: [`${SITE.url}${art.scene}`, `${SITE.url}${art.studio}`, `${SITE.url}${p.image}`],
    description: summary(p, 300),
    brand: { "@type": "Brand", name: "Vivanté" },
    offers: {
      "@type": "Offer",
      priceCurrency: "ZAR",
      price: (p.price / 100).toFixed(2),
      availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${SITE.url}/product/${p.slug}`,
      seller: { "@type": "Organization", name: SITE.name },
      shippingDetails: SHIPPING.methods.map((m) => ({
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: (m.price / 100).toFixed(2), currency: "ZAR" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "ZA" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: m.days[0], maxValue: m.days[1], unitCode: "DAY" },
        },
      })),
    },
  };

  return (
    <div className={famClass(p.range)}>
      <TrackView slug={p.slug} />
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

      <div className="container-x grid gap-6 pb-14 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-8">
        <div>
          <div className="lg:sticky lg:top-24">
            <Suspense fallback={
              <div aria-busy="true" aria-label="Loading product images">
                <Image
                  src={art.scene}
                  alt={p.imageAlt}
                  width={960}
                  height={1120}
                  sizes={GALLERY_SIZES}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[6/7] w-full bg-mist max-lg:-mx-[var(--gutter)] max-lg:w-screen max-lg:max-w-none lg:rounded-[2rem_2rem_0.875rem_0.875rem]"
                />
                <div className="mx-auto mt-3 h-12 w-2/3 rounded bg-mist" />
              </div>
            }>
              <ProductGallery
                slug={p.slug}
                sizes={GALLERY_SIZES}
                alt={p.imageAlt}
                views={[
                  { id: "scene", label: "Editorial", src: art.scene, w: 960, h: 1120 },
                  { id: "studio", label: "Studio", src: art.studio, w: 960, h: 1120 },
                  { id: "label", label: "Label", src: art.label, w: 647, h: 1998, contain: true },
                ]}
              />
            </Suspense>
          </div>
        </div>

        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-ink-soft">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/shop" className="hover:text-ink">Shop</Link></li>
              <li aria-hidden>/</li>
              <li><Link href={`/${range.slug}`} className="hover:text-ink">{range.slug === "supplements" ? "Vitality" : range.name}</Link></li>
            </ol>
          </nav>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h1 className="display text-[clamp(2.1rem,7.5vw,3.4rem)] leading-[1.02]">{name}</h1>
            <SaveButton slug={p.slug} name={name} className="mt-1 shrink-0 border border-ink/15" size={20} />
          </div>
          {meta?.why && <p className="mt-3 max-w-[46ch] text-ink-soft">{meta.why}</p>}

          <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-2xl font-bold tabular-nums">{money(p.price)}</span>
            {p.size && <span className="text-sm text-ink-soft">{p.size}</span>}
            {per10 && <span className="text-sm tabular-nums text-muted">{money(Math.round(per10 / 100) * 100)} per 10 ml</span>}
          </p>
          <InstalmentNote cents={p.price} className="mt-1" />

          {chips.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Formula">
              {chips.map((c) => (
                <li key={c} className="rounded-full bg-[var(--surface)] px-3 py-1.5 text-[0.8125rem]">
                  {c}
                </li>
              ))}
            </ul>
          )}

          {family && (
            <fieldset className="mt-6">
              <legend className="text-sm font-bold">
                {family.kind}: <span className="font-normal text-ink-soft">{family.names[family.slugs.indexOf(p.slug)]}</span>
              </legend>
              <ul className="mt-3 flex flex-wrap gap-2">
                {family.slugs.map((s, i) => {
                  const shade = SPF_SHADES[s];
                  return (
                    <li key={s}>
                      <Link href={`/product/${s}`} aria-current={s === p.slug ? "true" : undefined} className="chip" replace scroll={false}>
                        {shade && <span aria-hidden className="size-4 rounded-full ring-1 ring-black/15" style={{ background: shade }} />}
                        {family.names[i]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {family.kind === "Shade" && (
                <p className="mt-3 text-sm text-ink-soft">
                  Check the shade name on your current bottle, or{" "}
                  <a href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi Nita Glow, please help me choose my Tinted SPF shade. I'll send a photo in daylight.")}`} target="_blank" rel="noopener noreferrer" className="link text-ink">
                    send us a daylight photo
                  </a>{" "}
                  and we&apos;ll match you.
                </p>
              )}
            </fieldset>
          )}

          {stepUp && (
            <p className="mt-5 rounded-tile bg-[var(--surface)] px-4 py-3 text-sm text-ink-soft">
              {stepUp.text}{" "}
              <Link href={stepUp.href} className="link text-ink">
                {stepUp.cta}
              </Link>
            </p>
          )}

          <div className="mt-6">
            <ProductPurchase slug={p.slug} name={name} price={money(p.price)} inStock={p.inStock} />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-6">
            {compare.length > 1 && <CompareButton items={compare} current={p.slug} title={isSupplement ? "Compare supplements" : "Compare options"} />}
            <a href={ask} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-2 text-sm font-bold">
              <WhatsAppIcon width={16} height={16} /> Ask about this product
            </a>
          </div>

          <div className="mt-5">
            <DeliveryEstimate />
          </div>

          {p.cautions.length > 0 && (
            <div className="mt-5 flex gap-3 rounded-tile border border-[#e7c9a3] bg-[#fdf6ec] p-4 text-sm text-[#5b3d17]" role="note">
              <WarnIcon className="mt-0.5 shrink-0" />
              <div className="space-y-1">
                {p.cautions.map((c) => (
                  <p key={c}>{c}</p>
                ))}
              </div>
            </div>
          )}

          {isSupplement && (
            <p className="mt-5 rounded-tile bg-paper p-4 text-xs leading-relaxed text-ink-soft" role="note">
              {VITALITY_DISCLAIMER}
            </p>
          )}

          {p.overview && <div className="prose-copy mt-8" dangerouslySetInnerHTML={{ __html: p.overview }} />}

          {texture && (
            <figure className="mt-8">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem_1.75rem_1.75rem_0.5rem] bg-[#efe3d1]">
                <Image src={texture.src} alt="" fill sizes="(min-width: 1024px) 34rem, 92vw" quality={75} className="object-cover" />
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-sm">
                <span><span className="font-bold">Texture:</span> {texture.label.charAt(0).toLowerCase() + texture.label.slice(1)}</span>
                <span className="text-xs text-muted">Illustration, not a photo of this product</span>
              </figcaption>
            </figure>
          )}

          {actives.length > 0 && (
            <section aria-labelledby="actives-heading" className="mt-8">
              <h2 id="actives-heading" className="font-bold">
                Key actives in this formula
              </h2>
              <ul className="mt-3 grid gap-2">
                {actives.map((a) => (
                  <li key={a.slug}>
                    <details className="group rounded-tile border border-ink/10 bg-paper open:border-ink">
                      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                        <span>
                          <span className="block text-sm font-bold">{a.name}</span>
                          <span className="block text-xs text-muted">{a.does[0]}</span>
                        </span>
                        <span aria-hidden className="text-lg leading-none text-ink-soft transition-transform duration-[var(--duration-fast)] group-open:rotate-45">+</span>
                      </summary>
                      <div className="border-t border-ink/10 px-4 pb-4 pt-3 text-sm text-ink-soft">
                        <p>{a.definition}</p>
                        <p className="mt-2"><span className="font-bold text-ink">Go carefully: </span>{a.careful}</p>
                        <Link href={`/actives#${a.slug}`} className="link mt-3 inline-block font-bold text-ink">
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
            <section aria-labelledby="ramp-heading" className="mt-8 rounded-tile bg-[var(--surface)] p-5">
              <h2 id="ramp-heading" className="font-bold">
                {ramp.title}
              </h2>
              <ol className="relative mt-4 grid gap-4 pl-6">
                <span aria-hidden className="absolute bottom-2 left-[0.3125rem] top-2 w-px bg-ink/20" />
                {ramp.steps.map((st) => (
                  <li key={st.when} className="relative text-sm">
                    <span aria-hidden className="absolute -left-6 top-1 size-[0.6875rem] rounded-full border-2 border-[var(--surface)] bg-ink" />
                    <span className="block font-bold">{st.when}</span>
                    <span className="text-ink-soft">{st.what}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-ink/10 pt-3 text-sm text-ink-soft">{ramp.pause}</p>
            </section>
          )}

          <div className="mt-8 border-t border-ink/10">
            {(p.ingredients || p.howToUse) && (
              <Accordion title="Ingredients & directions" open={!p.overview}>
                {p.howToUse && (
                  <>
                    <h3 className="text-sm font-bold">{isSupplement ? "Directions for use" : "How to use"}</h3>
                    <div className="prose-copy mt-1" dangerouslySetInnerHTML={{ __html: p.howToUse }} />
                  </>
                )}
                {p.ingredients && (
                  <>
                    <h3 className="mt-5 text-sm font-bold">Ingredients</h3>
                    <div className="prose-copy mt-1" dangerouslySetInnerHTML={{ __html: p.ingredients }} />
                  </>
                )}
              </Accordion>
            )}
            {p.benefits && (
              <Accordion title="Benefits">
                <div className="prose-copy" dangerouslySetInnerHTML={{ __html: p.benefits }} />
              </Accordion>
            )}
            {p.sideEffects && (
              <Accordion title="Side effects">
                <div className="prose-copy" dangerouslySetInnerHTML={{ __html: p.sideEffects }} />
              </Accordion>
            )}
            <Accordion title="How to identify your pack">
              <div className="flex gap-4">
                <Image src={art.label} alt={`Label of ${p.name}`} width={647} height={1998} sizes="64px" className="h-40 w-auto shrink-0" />
                <div className="text-ink-soft">
                  <p>
                    Look for <span className="font-bold text-ink">{range.slug === "supplements" ? "Vivanté Vitality" : `Vivanté ${range.name}`}</span> and <span className="font-bold text-ink">{name}</span> printed on the label
                    {p.size ? `, in the ${p.size} size` : ""}.
                  </p>
                  <p className="mt-2">Reordering? Match the name on your current pack. If the label is worn, WhatsApp us a photo and we&apos;ll confirm it.</p>
                </div>
              </div>
            </Accordion>
            <Accordion title="Delivery, returns & payment">
              <ul className="grid gap-2 text-ink-soft">
                {SHIPPING.methods.map((m) => (
                  <li key={m.id}>
                    <span className="font-bold text-ink">{m.label}, {money(m.price)}.</span> {m.detail} {m.days[0]}–{m.days[1]} business days.
                  </li>
                ))}
                <li>Pay by card, Instant EFT or wallet with PayFast, in 3 interest-free payments with PayJustNow, in 4 with Payflex, or by bank transfer.</li>
                <li>
                  Unopened products can be returned.{" "}
                  <Link href="/returns" className="link text-ink">
                    Returns policy
                  </Link>
                </li>
                <li>If your skin reacts, stop using it and WhatsApp us a photo. We&apos;ll help you adjust your routine.</li>
              </ul>
            </Accordion>
          </div>

          {concerns.length > 0 && (
            <section aria-labelledby="goodfor-heading" className="mt-10">
              <h2 id="goodfor-heading" className="font-bold">
                Part of these routines
              </h2>
              <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
                {concerns.map((c) => (
                  <li key={c.concern}>
                    <Link href={`/skin-concerns?routine=${c.routineId}`} className="group flex min-h-14 items-center justify-between gap-4 py-3">
                      <span>
                        <span className="block text-sm font-bold">{c.label}</span>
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

      {(() => {
        const panel = panelForProduct(p.slug);
        return panel ? <IngredientPanelSection panel={panel} only={[p.slug]} layout="detail" currentSlug={p.slug} /> : null;
      })()}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-ink/[0.08]">
          <div className="container-x py-14">
            <h2 id="related-heading" className="display text-[clamp(1.9rem,6vw,2.75rem)] leading-[1.05]">
              {p.range === "vivante-tinted-spf" ? (
                <>Pair with a <em className="italic">Precision serum</em></>
              ) : related.every((r) => r.range === p.range) ? (
                <>More from <em className="italic">{range.name}</em></>
              ) : (
                <>You may <em className="italic">also need</em></>
              )}
            </h2>
            <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4">
              {related.map((r, i) => (
                <li key={r.slug} className="min-w-0">
                  <ProductCard product={r} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
