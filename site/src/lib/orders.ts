import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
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

export async function updateOrder(id: string, patch: (o: Order) => Order) {
  const o = await getOrder(id);
  if (!o) return null;
  const next = patch(o);
  await saveOrder(next);
  return next;
}
