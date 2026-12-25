import Link from "next/link";
import { ViewTransition } from "react";
import { money } from "@/lib/money";
import { displayName } from "@/lib/catalog-lite";
import type { LiteProduct as Product } from "@/lib/catalog-lite";
import { SPF_SHADES } from "@/data/ranges";
import { ProductImage } from "./product-image";
import { RangeSwatch } from "./range-swatch";
import { AddToCartButton } from "./add-to-cart";

export function ProductCard({
  product,
  preload = false,
  title,
  shades,
}: {
  product: Product;
  preload?: boolean;
  /** Overrides the display name, e.g. "Tinted SPF" for a collapsed shade family. */
  title?: string;
  /** When set, the card stands for a whole shade family. */
  shades?: { slug: string; color: string }[];
}) {
  const shade = shades ? undefined : SPF_SHADES[product.slug];
  return (
    <article className="group relative flex flex-col">
      <Link href={`/product/${product.slug}`} className="block overflow-hidden rounded-tile outline-offset-4">
        <ViewTransition name={`product-${product.slug}`} share="morph" default="none">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"
            preload={preload}
            className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
          />
        </ViewTransition>
        <span className="sr-only">{product.name}</span>
      </Link>
      <div className="mt-3 flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <RangeSwatch range={product.range} />
          <h3 className="mt-1 text-[0.98rem] font-semibold leading-snug text-balance">
            <Link href={`/product/${product.slug}`} className="hover:text-cobalt">
              {title ?? displayName(product)}
            </Link>
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted">
            {shade && <span aria-hidden className="size-3 rounded-full ring-1 ring-black/10" style={{ background: shade }} />}
            <span className="whitespace-nowrap font-semibold text-ink tabular-nums">{money(product.price)}</span>
            {product.size && <span className="whitespace-nowrap">{product.size}</span>}
          </p>
          {shades && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
              <span className="flex -space-x-1">
                {shades.map((s) => (
                  <span key={s.slug} aria-hidden className="size-3.5 rounded-full ring-2 ring-porcelain" style={{ background: s.color }} />
                ))}
              </span>
              {shades.length} shades
            </p>
          )}
        </div>
        {!shades && <AddToCartButton slug={product.slug} inStock={product.inStock} compact label={`Add ${displayName(product)} to cart`} className="mt-1 shrink-0" />}
      </div>
    </article>
  );
}

export function ProductGrid({ products, preloadFirst = 0 }: { products: Product[]; preloadFirst?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.slug}>
          <ProductCard product={p} preload={i < preloadFirst} />
        </li>
      ))}
    </ul>
  );
}
