import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/catalog";
import { RANGES } from "@/data/ranges";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/skin-concerns", "/actives", "/about", "/contact", "/returns", "/privacy", "/shipping-details"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...RANGES.map((r) => ({ url: `${SITE.url}/${r.slug}`, priority: 0.8 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE.url}/product/${p.slug}`, priority: 0.9 })),
  ];
}
