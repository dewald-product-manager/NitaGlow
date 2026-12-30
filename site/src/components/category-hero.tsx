import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowIcon } from "@/components/icons";
import type { LiteProduct } from "@/lib/catalog-lite";
import { assetsOf, studioOf, type Scene, type Still } from "@/lib/studio";

type Props = {
  family: string;
  /** Sampled left/right tones of the portrait, so the backdrop runs into the photo. */
  edge: [string, string];
  portrait: string;
  /** Botanical for the scene: one large, soft-focus piece behind the packs, cropped by the hero edge (only `back` is used). */
  still?: Still;
  /** A whole range still life. When set it replaces the cutout packs and botanical, and on phones the portrait too. */
  scene?: Scene;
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
 * portrait, with the hero packs standing on a colour band shaped by the low seam.
 * The next section overlaps it with `.contour`, so it pads its own bottom.
 */
export function CategoryHero({ family, edge, portrait, still, scene, light = "crown", eyebrow, title, line, products, cta, as: H = "h1", priority, children, className = "" }: Props) {
  const style = { "--edge-l": edge[0], "--edge-r": edge[1] } as CSSProperties;
  // Desktop: the portrait is exactly as tall as the stage plus the overlap of the
  // next section, so its base always runs under the next curve (no gap, no cut).
  return (
    <div
      style={style}
      className={`fam-${family} relative isolate overflow-hidden [--stage-h:clamp(30rem,37vw,36rem)] [--portrait:calc(var(--stage-h)+var(--contour))] bg-[linear-gradient(155deg,var(--surface)_0%,color-mix(in_oklab,var(--surface-2),var(--surface-3))_33%,var(--surface-2)_88%)] pb-[var(--contour)] md:grid md:grid-cols-[38.2%_1fr] md:bg-[linear-gradient(105deg,var(--surface)_0%,var(--surface)_21%,color-mix(in_oklab,var(--surface),var(--edge-l))_32%,var(--edge-l)_45%,var(--edge-r)_58%,color-mix(in_oklab,var(--edge-r),var(--surface-2))_74%,var(--surface-2)_100%)] ${className}`}
    >
      <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_251_244/0.93),rgb(255_251_244/0.69)_27%,rgb(255_251_244/0.17)_50%,transparent_72%)] md:bg-[linear-gradient(90deg,rgb(255_250_244/0.91),rgb(255_250_244/0.69)_27%,rgb(255_250_244/0.29)_46%,transparent_65%)]" />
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
      <div className={`stage-band relative isolate mt-1 md:mt-0 md:h-auto md:min-h-[var(--stage-h)] ${scene ? "" : "h-[33rem]"}`}>
        {/* Aura in the portrait's own edge tones: the feathered photo fades into its own colour, not into a box. */}
        <span
          aria-hidden
          className={`${scene ? "hidden md:block" : ""} absolute left-1/2 top-[2%] z-0 aspect-[5/4] w-[min(124%,40rem)] -translate-x-1/2 bg-[linear-gradient(90deg,var(--edge-l),var(--edge-r))] [mask-image:radial-gradient(closest-side,#000_46%,rgb(0_0_0/0.72)_62%,rgb(0_0_0/0.36)_78%,rgb(0_0_0/0.1)_91%,transparent)] md:bottom-[calc(-1*var(--contour))] md:left-[calc(-13%-0.3*var(--portrait))] md:top-auto md:aspect-auto md:h-[calc(1.1*var(--portrait))] md:w-[calc(1.6*var(--portrait))] md:translate-x-0`}
        />
        <Image
          src={portrait}
          alt=""
          width={625}
          height={625}
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? undefined : "lazy"}
          quality={90}
          sizes="(min-width: 768px) 40vw, 86vw"
          className={`${scene ? "hidden md:block" : ""} drift photo-tone feather absolute bottom-[19%] left-1/2 z-[1] aspect-square w-[min(88%,26rem)] -translate-x-1/2 md:bottom-[calc(-1*var(--contour))] md:left-[-13%] md:z-[2] md:h-[var(--portrait)] md:w-auto md:translate-x-0`}
        />
        {scene ? (
          <div className="relative z-[3] px-[var(--gutter,1.25rem)] pb-3 pt-2 md:absolute md:inset-y-0 md:right-[1.5%] md:flex md:w-[50%] lg:w-[47%] md:flex-col md:justify-center md:p-0">
            {/* The whole photograph, never cropped: a soft edge lets its backdrop meet the hero's own colour. */}
            <Image
              src={scene.src}
              alt={scene.alt}
              width={scene.w}
              height={scene.h}
              preload={priority}
              fetchPriority={priority ? "high" : undefined}
              loading={priority ? undefined : "lazy"}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="scene-fade block aspect-[3/2] h-auto w-full"
            />
            {products.length > 0 && (
              <ul className="-mt-1 flex flex-wrap justify-center gap-2" aria-label="In this range">
                {products.slice(0, 3).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/product/${p.slug}`} className="group flex min-h-11 items-center gap-1.5 rounded-full bg-[#fbf8f1]/90 px-4 py-2 text-[0.8125rem] font-bold leading-tight shadow-[0_0_0_1px_rgb(57_4_31/0.08)] transition-colors [@media(hover:hover)]:hover:bg-white">
                      {studioOf(p.slug)?.short ?? p.name}
                      <ArrowIcon width={14} height={14} className="shrink-0 transition-transform [@media(hover:hover)]:group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : products.length > 0 && (
          <div className="absolute inset-x-3 bottom-[1.1rem] z-[3] md:inset-y-[7%] md:left-auto md:right-[2%] md:w-[62%]">
            {still && (
              <Image
                src={still.back.src}
                alt=""
                width={still.back.w}
                height={still.back.h}
                loading="lazy"
                sizes="(min-width: 768px) 24rem, 14rem"
                className={
                  still.soft
                    ? "pointer-events-none absolute bottom-[-1rem] right-[-14%] z-0 h-[19rem] w-auto max-w-none object-contain opacity-90 md:bottom-[-2rem] md:right-[-10%] md:h-[34rem]"
                    : "pointer-events-none absolute bottom-[1.5rem] right-[-18%] z-0 h-[14rem] w-auto max-w-none origin-bottom object-contain opacity-70 blur-[3px] saturate-[0.85] [transform:rotate(-14deg)] md:bottom-[0.5rem] md:right-[-12%] md:h-[26rem] md:blur-[4px]"
                }
              />
            )}
            <ul className="relative z-[1] grid h-full grid-cols-3 gap-1.5 md:gap-2">
              {products.slice(0, 3).map((p) => (
                <li key={p.slug} className={`flex min-w-0 flex-col justify-end ${products.length === 1 ? "col-start-2" : ""}`}>
                  <Link href={`/product/${p.slug}`} className="group flex h-full flex-col">
                    <span className="relative block min-h-[11rem] flex-1">
                      <Image src={assetsOf(p.slug).hero} alt="" fill sizes="(min-width: 768px) 170px, 120px" className="cutout-shadow object-contain object-bottom transition-transform duration-500 [@media(hover:hover)]:group-hover:-translate-y-1 [@media(hover:hover)]:group-hover:scale-[1.04]" style={{ transformOrigin: "50% 95%" }} />
                    </span>
                    <span className="mt-1.5 flex min-h-12 items-center justify-between gap-1 rounded-[0.4375rem] bg-[#fbf8f1] px-2.5 py-1.5 text-[0.75rem] font-bold leading-tight md:text-[0.8125rem]">
                      {studioOf(p.slug)?.short ?? p.name}
                      <ArrowIcon width={14} height={14} className="shrink-0" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
