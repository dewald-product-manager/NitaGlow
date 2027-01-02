import { getImageProps } from "next/image";
import type { CSSProperties, ReactNode } from "react";

type Photo = { src: string; w: number; h: number };

type Props = {
  /** Wide photograph with a quiet left side for the text (desktop). */
  photo: Photo;
  /** Optional portrait recomposition for phones; otherwise the wide photo is cropped. */
  mobile?: Photo;
  /** CSS object-position for the phone crop, so the subject stays in frame. */
  mobilePosition?: string;
  /** The photo's wall tone, sampled from its left edge: the text side and the fades use it. */
  wall: string;
  labelledBy: string;
  children: ReactNode;
};

/**
 * Hero with an editorial photograph. Desktop: the photo fills the section and its
 * quiet left side carries the text. Phones: the text first, then the photo, faded
 * into the same wall tone so there's no box edge. The text stays live HTML.
 * The next section overlaps it with `.contour`, so it pads its own bottom.
 */
export function PhotoHero({ photo, mobile, mobilePosition = "center", wall, labelledBy, children }: Props) {
  const common = { alt: "", sizes: "100vw", loading: "eager" as const };
  const desktop = getImageProps({ ...common, src: photo.src, width: photo.w, height: photo.h }).props;
  const phone = getImageProps({ ...common, fetchPriority: "high", ...(mobile ? { src: mobile.src, width: mobile.w, height: mobile.h } : { src: photo.src, width: photo.w, height: photo.h }) }).props;
  const style = { "--wall": wall, "--crop": mobilePosition } as CSSProperties;
  return (
    <section aria-labelledby={labelledBy} style={style} className="relative isolate overflow-hidden bg-[var(--wall)] pb-[var(--contour)] md:min-h-[clamp(34rem,50vw,46rem)] md:pb-[calc(var(--contour)+3rem)]">
      <div className="container-x relative z-[2] pt-8 md:flex md:min-h-[inherit] md:flex-col md:justify-center md:pb-0 md:pt-12">
        <div className="md:max-w-[min(34rem,46%)]">{children}</div>
      </div>
      <picture className="relative -mt-6 block aspect-[5/4] md:absolute md:inset-0 md:-z-[1] md:mt-0 md:aspect-auto">
        <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
        <img
          {...phone}
          alt=""
          className="size-full object-cover [object-position:var(--crop)] [mask-image:linear-gradient(transparent,#000_22%)] md:object-[72%_35%] md:[mask-image:none]"
        />
      </picture>
      {/* Desktop: the wall tone deepens behind the text, then clears to the photo. */}
      <span aria-hidden className="absolute inset-0 -z-[1] hidden bg-[linear-gradient(90deg,var(--wall)_0%,color-mix(in_oklab,var(--wall),transparent_15%)_30%,transparent_58%)] md:block" />
    </section>
  );
}
