import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowIcon } from "@/components/icons";
import type { LiteProduct } from "@/lib/catalog-lite";
import imageLoader from "@/lib/image-loader";
import { packOf, type Pack } from "@/lib/packs";
import { assetsOf, studioOf } from "@/lib/studio";

type Props = {
  family: string;
  /** Sampled left/right tones of the portrait, so the backdrop runs into the photo. */
  edge: [string, string];
  portrait: string;
  /** Range slug, used for test hooks (data-range-hero). */
  slug?: string;
  /** Empty studio photograph behind the packs: soft window light ("water") or plain cyclorama. */
  plate?: "water" | "neutral";
  /** Which photographic leaf light falls across the scene. */
  light?: "left" | "right" | "crown";
  eyebrow: string;
  title: ReactNode;
  line: ReactNode;
  products: LiteProduct[];
  cta?: { href: string; label: string };
  /** Heading level: h1 on a category page, h3 inside the home carousel. */
  as?: "h1" | "h2" | "h3";
  /** Preload the portrait (above the fold). */
  priority?: boolean;
  /** Extra content under the call to action, such as carousel controls. */
  children?: ReactNode;
  className?: string;
};

// Browsers without sizes="auto" can estimate the width from the pack's
// aspect ratio and the maximum --row heights in .pack-stage.
function packSizes({ w, h, rel }: Pack) {
  const ratio = (w / h) * rel;
  return `auto, (min-width: 768px) ${(17.5 * ratio).toFixed(2)}rem, ${(10.5 * ratio).toFixed(2)}rem`;
}

/** This soft shadow needs only one small rendition, even on high-density displays. */
export function LeafLight({ light, className, eager = false }: { light: NonNullable<Props["light"]>; className: string; eager?: boolean }) {
  const src = imageLoader({ src: `/studio/texture/leaf-light-${light}.webp`, width: 828 });
  return (
    <Image
      alt=""
      src={src}
      fill
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={`leaf-light leaf-${light} ${className}`}
    />
  );
}

/**
 * The Studio Edit category scene: a tonal field that blends into a feathered
 * portrait, with the real packs standing on one floor (Round 5: no loose botanicals).
 * The portrait reaches the base of the scene, leaving space around the pack labels.
 */
export function CategoryHero({ family, edge, portrait, slug, plate = "neutral", light = "crown", eyebrow, title, line, products, cta, as: H = "h1", priority, children, className = "" }: Props) {
  const style = { "--edge-l": edge[0], "--edge-r": edge[1] } as CSSProperties;
  return (
    <div
      data-range-hero={slug}
      style={style}
      className={`fam-${family} relative isolate overflow-hidden [--stage-h:clamp(22rem,37vw,36rem)] [--portrait:min(43vw,calc(var(--stage-h)+var(--contour)))] bg-[var(--surface)] bg-[linear-gradient(155deg,var(--surface)_0%,color-mix(in_oklab,var(--surface-2),var(--surface-3))_33%,var(--surface-2)_88%)] grid grid-rows-[1fr_auto] pb-[var(--contour)] md:grid-cols-[36%_1fr] md:grid-rows-1 md:bg-[linear-gradient(105deg,var(--surface)_0%,var(--surface)_21%,color-mix(in_oklab,var(--surface),var(--edge-l))_32%,var(--edge-l)_45%,var(--edge-r)_58%,color-mix(in_oklab,var(--edge-r),var(--surface-2))_74%,var(--surface-2)_100%)] ${className}`}
    >
      <span aria-hidden className="range-wash absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_251_244/0.93),rgb(255_251_244/0.69)_27%,rgb(255_251_244/0.17)_50%,transparent_72%)] md:bg-[linear-gradient(90deg,rgb(255_250_244/0.91),rgb(255_250_244/0.69)_27%,rgb(255_250_244/0.29)_46%,transparent_65%)]" />
      <LeafLight light={light} eager={priority} className="-z-[5]" />
      <div className="container-x relative z-[2] flex min-w-0 flex-col pt-7 md:justify-center md:py-12 md:pl-[max(var(--gutter),calc((100vw-88rem)/2+var(--gutter)))] md:pr-3">
        <p className="eyebrow">{eyebrow}</p>
        <H data-ng-heading className="display mt-2 text-[clamp(2.4rem,10.5vw,4rem)] md:text-[clamp(2rem,4.6vw,4rem)]">{title}</H>
        <div className="mt-2.5 max-w-[42ch] text-[0.9375rem] text-ink-soft md:text-base">{line}</div>
        {cta && (
          <Link href={cta.href} data-ng-action className="btn btn-primary mt-4 self-start">
            {cta.label} <ArrowIcon width={18} height={18} />
          </Link>
        )}
        {children}
      </div>
      <div className="stage-band relative isolate mt-4 md:mt-0 md:h-auto md:min-h-[var(--stage-h)]">
        {/* Aura in the portrait’s own edge tones: the feathered photo fades into its own colour, not into a box. */}
        <span
          aria-hidden
          className="range-aura absolute left-1/2 top-[2%] z-0 aspect-[5/4] w-[min(124%,40rem)] -translate-x-1/2 bg-[linear-gradient(90deg,var(--edge-l),var(--edge-r))] [mask-image:radial-gradient(closest-side,#000_46%,rgb(0_0_0/0.72)_62%,rgb(0_0_0/0.36)_78%,rgb(0_0_0/0.1)_91%,transparent)] md:bottom-[calc(-1*var(--contour))] md:left-[calc(-13%-0.3*var(--portrait))] md:top-auto md:aspect-auto md:h-[calc(1.1*var(--portrait))] md:w-[calc(1.6*var(--portrait))] md:translate-x-0"
        />
        <div className="feather relative z-[1] mx-auto aspect-square w-[min(88%,24rem)] bg-[var(--surface-2)] bg-cover md:absolute md:bottom-[calc(-1*var(--contour))] md:left-[22%] md:z-[2] md:w-[var(--portrait)] md:-translate-x-1/2">
          <Image
            data-range-portrait
            src={portrait}
            alt=""
            width={625}
            height={625}
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
            loading={priority ? undefined : "lazy"}
            quality={90}
            sizes="(min-width: 1440px) 618px, (min-width: 768px) 43vw, (min-width: 440px) 384px, 88vw"
            className="photo-tone block aspect-square w-full"
          />
        </div>
        {products.length > 0 && (
          <div className="pack-stage relative z-[3] -mt-4 px-[var(--gutter,1.25rem)] pb-7 md:absolute md:inset-y-0 md:right-[2%] md:mt-0 md:flex md:w-[48%] md:flex-col md:justify-center md:p-0">
            {/* One empty studio photograph behind all packs, blended into the hero: no boxed plate. */}
            <Image
              src={plate === "water" ? "/studio/range-scenes/water-studio.webp" : "/studio/range-scenes/neutral-studio.webp"}
              alt=""
              width={1536}
              height={1024}
              loading="lazy"
              sizes="(min-width: 768px) 40vw, 90vw"
              className="pack-plate pointer-events-none absolute inset-x-0 top-1/2 -z-[1] h-auto w-full -translate-y-1/2"
            />
            <ul className="relative flex items-end justify-center gap-[clamp(0.5rem,1.25vw,1.5rem)]" aria-label="In this range">
              {products.slice(0, 3).map((p) => {
                const pack = packOf(p.slug);
                const name = studioOf(p.slug)?.short ?? p.name;
                return (
                  <li key={p.slug} className="min-w-0 flex-1 basis-0 md:max-w-[11rem]">
                    <Link href={`/product/${p.slug}`} data-range-product={p.slug} className="pack-tile group flex flex-col items-center rounded-[0.75rem] outline-offset-4">
                      <span className="pack-floor relative flex w-full items-end justify-center">
                        <span aria-hidden className="pack-shadow" />
                        {pack ? (
                          <Image
                            src={pack.src}
                            alt=""
                            width={pack.w}
                            height={pack.h}
                            loading="lazy"
                            sizes={packSizes(pack)}
                            style={{ "--rel": pack.rel } as CSSProperties}
                            className="pack-img relative block w-auto max-w-full object-contain"
                          />
                        ) : (
                          <Image src={assetsOf(p.slug).hero} alt="" width={400} height={600} loading="lazy" sizes="120px" className="pack-img relative block w-auto max-w-full object-contain" />
                        )}
                      </span>
                      <span className="mt-3 flex min-h-11 items-center gap-1 text-center text-[0.75rem] font-bold leading-tight lg:text-[0.8125rem]">
                        {name}
                        <ArrowIcon width={14} height={14} className="hidden shrink-0 transition-transform lg:block duration-500 [@media(hover:hover)]:group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
