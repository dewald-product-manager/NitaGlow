import "server-only";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

// Minimal file-based order store so the checkout works end to end in
// development. Replace with a database (or push orders into WooCommerce /
// an ERP) before going live: serverless hosts do not keep local files.

export type OrderLine = { slug: string; sku: string; name: string; qty: number; unitPrice: number; lineTotal: number };

export type PickupPoint = { provider: "pudo" | "pargo"; code: string; name: string; address?: string };

export type Order = {
  id: string;
  createdAt: string;
  status: "pending-payment" | "awaiting-eft" | "paid" | "cancelled" | "payment-failed";
  paymentMethod: "payfast" | "payflex" | "payjustnow" | "eft";
  /** Locker or pickup point for Pudo and Pargo orders. */
  pickupPoint?: PickupPoint;
  /** Placed while a payment provider was not connected yet: never ship. */
  demo?: boolean;
  customer: { firstName: string; lastName: string; email: string; phone: string };
  shipping: { address1: string; address2: string; suburb: string; city: string; province: string; postalCode: string; method: string };
  notes: string;
  lines: OrderLine[];
  subtotal: number;
  shippingTotal: number;
  total: number;
  payfast?: { paymentId?: string; status?: string; amountGross?: string; updatedAt?: string };
};

const DIR = path.join(process.cwd(), ".data", "orders");
const file = (id: string) => path.join(DIR, `${id.replace(/[^A-Z0-9-]/gi, "")}.json`);

export async function saveOrder(order: Order) {
  await mkdir(DIR, { recursive: true });
  await writeFile(file(order.id), JSON.stringify(order, null, 2));
}

export async function getOrder(id: string): Promise<Order | null> {
  try {
    return JSON.parse(await readFile(file(id), "utf8")) as Order;
  } catch {
    return null;
  }
}

/** Aggregate only confirmed, non-demo product units; customer/order details never leave this module. */
export async function paidProductSales(): Promise<{ slug: string; units: number; lastSoldAt: string }[]> {
  let names: string[];
  try {
    names = (await readdir(DIR)).filter((name) => name.endsWith(".json"));
  } catch {
    return [];
  }
  const sales = new Map<string, { units: number; lastSoldAt: string }>();
  for (const name of names) {
    try {
      const order = JSON.parse(await readFile(path.join(DIR, name), "utf8")) as Partial<Order>;
      if (order.status !== "paid" || order.demo || !Array.isArray(order.lines)) continue;
      const soldAt = typeof order.createdAt === "string" && Number.isFinite(Date.parse(order.createdAt)) ? order.createdAt : "";
      for (const line of order.lines) {
        if (!line || typeof line.slug !== "string" || !/^[a-z0-9-]{1,100}$/i.test(line.slug)) continue;
        const qty = Number(line.qty);
        if (!Number.isSafeInteger(qty) || qty <= 0 || qty > 1000) continue;
        const current = sales.get(line.slug) ?? { units: 0, lastSoldAt: "" };
        current.units += qty;
        if (soldAt && (!current.lastSoldAt || soldAt > current.lastSoldAt)) current.lastSoldAt = soldAt;
        sales.set(line.slug, current);
      }
    } catch {
      // Ignore an incomplete or malformed order record; never break the homepage.
    }
  }
  return [...sales].map(([slug, totals]) => ({ slug, ...totals }));
}

export async function updateOrder(id: string, patch: (o: Order) => Order) {
  const o = await getOrder(id);
  if (!o) return null;
  const next = patch(o);
  await saveOrder(next);
  return next;
}
