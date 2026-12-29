import Image from "next/image";
import Link from "next/link";
import { RANGES } from "@/data/ranges";
import { LITE_PRODUCTS } from "@/lib/catalog-lite";
import { assetsOf, famClass, RANGE_ICON } from "@/lib/studio";
import { ArrowIcon } from "./icons";

const NICHES = ["niche-a", "niche-b", "niche-c"];

/** Every Vivanté range as a card: its signature pack standing in the family's niche. */
export function RangeGrid({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6 ${className}`}>
      {RANGES.map((r, i) => {
        const count = LITE_PRODUCTS.filter((p) => p.range === r.slug).length;
        const name = r.slug === "supplements" ? "Vitality" : r.name;
        const pack = RANGE_ICON[r.slug];
        return (
          <li key={r.slug} className={`reveal ${famClass(r.slug)}`}>
            <Link href={`/${r.slug}`} className="group block">
              <span className={`tile-field tile-glow ${NICHES[i % 3]} relative block aspect-[6/7] overflow-hidden`}>
                {pack && (
                  <Image
                    src={assetsOf(pack).cutout}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw"
                    className="cutout-shadow object-contain object-bottom p-[8%_10%_6%] transition-transform duration-500 ease-[var(--ease-settle)] [@media(hover:hover)]:group-hover:-translate-y-1.5 [@media(hover:hover)]:group-hover:scale-[1.04]"
                  />
                )}
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-2">
                <span className="display text-[1.35rem] leading-tight md:text-2xl">{name}</span>
                <span className="shrink-0 text-xs text-muted">{count} {count === 1 ? "product" : "products"}</span>
              </span>
              <span className="mt-1 line-clamp-3 block text-sm text-ink-soft">{r.description}</span>
              <span className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold">
                Shop {name} <ArrowIcon width={15} height={15} className="transition-transform [@media(hover:hover)]:group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
