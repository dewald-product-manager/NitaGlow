import "server-only";
import { RANGE_BY_SLUG } from "@/data/ranges";
import { PRODUCTS } from "@/lib/catalog";
import { buildSearchText } from "@/lib/search";
import { regimesUsing } from "@/data/regimes";
import { ACTIVES } from "@/data/actives";
import { studioOf } from "@/lib/studio";

/**
 * Search text per product: name, highlight, range, actives (primary), then
 * ingredients, benefits and the concerns whose routines use it (secondary).
 */
export const SEARCH_INDEX: Record<string, string> = Object.fromEntries(
  PRODUCTS.map((p) => {
    const m = studioOf(p.slug);
    return [
      p.slug,
      buildSearchText(
        [p.name, m?.short, p.sku, p.highlight, m?.kind, m?.tags, RANGE_BY_SLUG[p.range]?.name, RANGE_BY_SLUG[p.range]?.short, ...ACTIVES.filter((a) => a.products.includes(p.slug)).map((a) => `${a.name} ${a.aka}`)],
        [p.size, m?.what, m?.format, p.ingredients, p.benefits, ...regimesUsing(p.slug).map((r) => `${r.concern} ${r.skinType}`)],
      ),
    ];
  }),
);
