"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { money } from "@/lib/money";
import { Sheet } from "./sheet";
import { AddToCartButton } from "./add-to-cart";

export type CompareItem = { slug: string; name: string; image: string; format: string; what: string; size: string; price: number; inStock: boolean };

/** Side-by-side comparison of the products a shopper usually weighs up together. */
export function CompareButton({ items, current, title }: { items: CompareItem[]; current: string; title: string }) {
  const [open, setOpen] = useState(false);
  if (items.length < 2) return null;
  const rows: [string, (i: CompareItem) => string][] = [
    ["Price", (i) => money(i.price)],
    ["Size", (i) => i.size || "–"],
    ["Format", (i) => i.format || "–"],
    ["Key ingredient", (i) => i.what || "Ask us for the current label"],
  ];
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="link min-h-11 text-sm font-bold" aria-haspopup="dialog">
        Compare {items.length} options
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} label={title} title={<span className="display text-2xl">{title}</span>}>
        <div className="-mx-5 overflow-x-auto px-5">
          <table className="w-full min-w-[20rem] table-fixed border-collapse text-left text-sm">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[5.5rem]">
                  <span className="sr-only">Detail</span>
                </th>
                {items.map((i) => (
                  <th key={i.slug} scope="col" className="px-1.5 pb-3 align-bottom font-normal">
                    <Link href={`/product/${i.slug}`} className="block" onClick={() => setOpen(false)}>
                      <span className="relative block aspect-[6/7] rounded-[0.75rem] bg-mist/60">
                        <Image src={i.image} alt="" fill sizes="120px" className="object-contain object-bottom p-1" />
                      </span>
                      <span className={`mt-2 block text-[0.8125rem] leading-snug ${i.slug === current ? "font-bold" : ""}`}>
                        {i.name}
                        {i.slug === current && <span className="block text-xs font-normal text-muted">Viewing</span>}
                      </span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, get]) => (
                <tr key={label} className="border-t border-ink/10">
                  <th scope="row" className="py-3 pr-2 align-top text-xs font-bold text-ink-soft">
                    {label}
                  </th>
                  {items.map((i) => (
                    <td key={i.slug} className="px-1.5 py-3 align-top tabular-nums">
                      {get(i)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-ink/10">
                <td />
                {items.map((i) => (
                  <td key={i.slug} className="px-1.5 pt-3">
                    <AddToCartButton slug={i.slug} inStock={i.inStock} compact />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Sheet>
    </>
  );
}
