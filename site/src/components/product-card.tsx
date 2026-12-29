import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { money } from "@/lib/money";
import { displayName } from "@/lib/catalog-lite";
import type { LiteProduct as Product } from "@/lib/catalog-lite";
import { RANGE_BY_SLUG } from "@/data/ranges";
import { assetsOf, cardNote, famClass, studioOf } from "@/lib/studio";
import { AddToCartButton } from "./add-to-cart";
import { QuickLookButton, SaveButton } from "./product-actions";

const NICHES = ["", "niche-left", "niche-right"] as const;

/**
 * Studio tile: the grounded pack shot in its range's colour niche.
 * The whole image and title are links; save, quick look and add sit on top.
 */
export function ProductCard({
  product,
  preload = false,
  title,
  shades,
  index = 0,
}: {
  product: Product;
  preload?: boolean;
  /** Overrides the display name, e.g. "Tinted SPF 50" for a collapsed shade family. */
  title?: string;
  /** When set, the card stands for a whole shade family. */
  shades?: { slug: string; color: string }[];
  /** Position in the grid: varies the niche shape. */
  index?: number;
}) {
  const meta = studioOf(product.slug);
  const name = title ?? meta?.short ?? displayName(product);
  const range = RANGE_BY_SLUG[product.range];
  const img = assetsOf(product.slug);
  return (
    <article className={`reveal group relative flex min-w-0 flex-col ${famClass(product.range)}`}>
      <div className="relative">
        <div className={`niche tile-glow ${NICHES[index % 3]} relative aspect-[6/7]`}>
          <ViewTransition name={`product-${product.slug}`} share="morph" default="none">
            <Image
              src={img.scene}
              alt=""
              fill
              preload={preload}
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"
              className="object-cover transition-transform duration-500 ease-[var(--ease-settle)] [@media(hover:hover)]:group-hover:scale-[1.035]"
            />
          </ViewTransition>
        </div>
        <div className="absolute right-2 top-2 z-10 flex flex-col gap-1.5 sm:right-3 sm:top-3">
          <SaveButton slug={product.slug} name={name} />
          <QuickLookButton slug={product.slug} name={name} className="max-sm:hidden" />
        </div>
      </div>
      <p className="mt-3 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-soft">{range?.name === "Vitality supplements" ? "Vitality" : range?.name}</p>
      <h3 className="mt-1 text-[0.98rem] leading-snug text-balance">
        <Link href={`/product/${product.slug}`} className="after:absolute after:inset-x-0 after:top-0 after:aspect-[6/7] [@media(hover:hover)]:hover:underline [@media(hover:hover)]:hover:underline-offset-4">
          {name}
        </Link>
      </h3>
      {shades ? (
        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
          <span className="flex -space-x-1">
            {shades.map((s) => (
              <span key={s.slug} aria-hidden className="size-3.5 rounded-full ring-2 ring-porcelain" style={{ background: s.color }} />
            ))}
          </span>
          {shades.length} shades
        </p>
      ) : (
        <p className="mt-0.5 line-clamp-2 text-[0.8125rem] text-muted">{cardNote(product.slug) || product.size}</p>
      )}
      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <span className="whitespace-nowrap font-bold tabular-nums">{money(product.price)}</span>
        {shades ? (
          <Link href={`/product/${product.slug}`} className="pill relative z-10">
            Shades
          </Link>
        ) : (
          <AddToCartButton slug={product.slug} inStock={product.inStock} compact label={`Add ${name} to bag`} className="relative z-10" />
        )}
      </div>
    </article>
  );
}

export function ProductGrid({ products, preloadFirst = 0 }: { products: Product[]; preloadFirst?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.slug} className="flex">
          <ProductCard product={p} preload={i < preloadFirst} index={i} />
        </li>
      ))}
    </ul>
  );
}
