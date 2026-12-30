import "server-only";
import { getLiteProduct, type LiteProduct } from "@/lib/catalog-lite";
import { paidProductSales } from "@/lib/orders";

/** Rank current in-stock products by confirmed units sold, with recent sales breaking ties. */
export async function trendingProducts(limit = 4): Promise<LiteProduct[]> {
  const sales = await paidProductSales();
  return sales
    .map((sale) => ({ product: getLiteProduct(sale.slug), ...sale }))
    .filter((row): row is { product: LiteProduct; slug: string; units: number; lastSoldAt: string } => Boolean(row.product?.inStock && row.units > 0))
    .sort((a, b) => b.units - a.units || b.lastSoldAt.localeCompare(a.lastSoldAt) || a.product.name.localeCompare(b.product.name))
    .slice(0, Math.max(0, limit))
    .map(({ product }) => product);
}
