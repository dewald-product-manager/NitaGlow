import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowIcon } from "@/components/icons";
import type { LiteProduct } from "@/lib/catalog-lite";
import { packOf } from "@/lib/packs";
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

/**
 * The Studio Edit category scene: a tonal field that blends into a feathered
 * portrait, with the real packs standing on one floor (Round 5: no loose botanicals).
 * The next section overlaps it with `.contour`, so it pads its own bottom.
 */
export function CategoryHero({ family, edge, portrait, slug, plate = "neutral", light = "crown", eyebrow, title, line, products, cta, as: H = "h1", priority, children, className = "" }: Props) {
  const style = { "--edge-l": edge[0], "--edge-r": edge[1] } as CSSProperties;
  // Desktop: the portrait is exactly as tall as the stage plus the overlap of the
  // next section, so its base always runs under the next curve (no gap, no cut).
  return (
    <div
      data-range-hero={slug}
      style={style}
      className={`fam-${family} relative isolate overflow-hidden [--stage-h:clamp(30rem,37vw,36rem)] [--portrait:calc(var(--stage-h)+var(--contour))] bg-[linear-gradient(155deg,var(--surface)_0%,color-mix(in_oklab,var(--surface-2),var(--surface-3))_33%,var(--surface-2)_88%)] pb-[var(--contour)] md:grid md:grid-cols-[38.2%_1fr] md:bg-[linear-gradient(105deg,var(--surface)_0%,var(--surface)_21%,color-mix(in_oklab,var(--surface),var(--edge-l))_32%,var(--edge-l)_45%,var(--edge-r)_58%,color-mix(in_oklab,var(--edge-r),var(--surface-2))_74%,var(--surface-2)_100%)] ${className}`}
    >
      <span aria-hidden className="range-wash absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_251_244/0.93),rgb(255_251_244/0.69)_27%,rgb(255_251_244/0.17)_50%,transparent_72%)] md:bg-[linear-gradient(90deg,rgb(255_250_244/0.91),rgb(255_250_244/0.69)_27%,rgb(255_250_244/0.29)_46%,transparent_65%)]" />
      <span aria-hidden className={`leaf-light ${light === "crown" ? "" : `leaf-${light}`} inset-0 -z-[5]`} />
      <div className="rise container-x relative z-[2] flex flex-col pt-[calc(var(--lead,0px)+1.75rem)] md:justify-center md:py-16 md:pl-[max(var(--gutter),5.5vw)] md:pr-8">
        <p className="eyebrow">{eyebrow}</p>
        <H className="display mt-2 text-[clamp(2.4rem,10.5vw,4rem)] leading-none">{title}</H>
        <div className="mt-2.5 max-w-[42ch] text-[0.9375rem] text-ink-soft md:text-base">{line}</div>
        {cta && (
          <Link href={cta.href} className="btn btn-primary mt-4 self-start">
            {cta.label} <ArrowIcon width={18} height={18} />
          </Link>
        )}
        {children}
      </div>
      <div className="stage-band relative isolate mt-1 md:mt-0 md:h-auto md:min-h-[var(--stage-h)]">
        {/* Aura in the portrait’s own edge tones: the feathered photo fades into its own colour, not into a box. */}
        <span
          aria-hidden
          className="range-aura absolute left-1/2 top-[2%] z-0 aspect-[5/4] w-[min(124%,40rem)] -translate-x-1/2 bg-[linear-gradient(90deg,var(--edge-l),var(--edge-r))] [mask-image:radial-gradient(closest-side,#000_46%,rgb(0_0_0/0.72)_62%,rgb(0_0_0/0.36)_78%,rgb(0_0_0/0.1)_91%,transparent)] md:bottom-[calc(-1*var(--contour))] md:left-[calc(-13%-0.3*var(--portrait))] md:top-auto md:aspect-auto md:h-[calc(1.1*var(--portrait))] md:w-[calc(1.6*var(--portrait))] md:translate-x-0"
        />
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
          sizes="(min-width: 768px) 40vw, 86vw"
          className="drift photo-tone feather relative z-[1] mx-auto block aspect-square w-[min(88%,24rem)] bg-[var(--surface-2)] md:absolute md:bottom-[calc(-1*var(--contour))] md:left-[-13%] md:z-[2] md:mx-0 md:h-[var(--portrait)] md:w-auto"
        />
        {products.length > 0 && (
          <div className="pack-stage relative z-[3] -mt-6 px-[var(--gutter,1.25rem)] pb-10 md:absolute md:inset-y-0 md:right-[2%] md:mt-0 md:flex md:w-[52%] md:flex-col md:justify-center md:p-0 lg:w-[48%]">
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
            <ul className="relative flex items-end justify-center gap-[clamp(0.75rem,3vw,2.5rem)]" aria-label="In this range">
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
                            sizes="(min-width: 768px) 140px, 90px"
                            style={{ "--rel": pack.rel } as CSSProperties}
                            className="pack-img relative block w-auto max-w-full object-contain"
                          />
                        ) : (
                          <Image src={assetsOf(p.slug).hero} alt="" width={400} height={600} loading="lazy" sizes="120px" className="pack-img relative block w-auto max-w-full object-contain" />
                        )}
                      </span>
                      <span className="mt-3 flex min-h-11 items-center gap-1 text-center text-[0.75rem] font-bold leading-tight md:text-[0.8125rem]">
                        {name}
                        <ArrowIcon width={14} height={14} className="shrink-0 transition-transform duration-500 [@media(hover:hover)]:group-hover:translate-x-0.5" />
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
