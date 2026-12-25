"use server";

import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { getProduct } from "@/lib/catalog";
import { saveOrder, type Order } from "@/lib/orders";
import { buildPayfastForm } from "@/lib/payfast";
import { SHIPPING } from "@/data/site";

export type CheckoutInput = {
  lines: { slug: string; qty: number }[];
  customer: { firstName: string; lastName: string; email: string; phone: string };
  shipping: { address1: string; address2: string; suburb: string; city: string; province: string; postalCode: string; method: string };
  notes: string;
  paymentMethod: "payfast" | "eft";
  acceptTerms: boolean;
};

export type CheckoutResult =
  | { ok: true; orderId: string; total: number; payfast?: { action: string; fields: [string, string][] } }
  | { ok: false; errors: Record<string, string>; message: string };

const REQUIRED: [string, (i: CheckoutInput) => string, string][] = [
  ["firstName", (i) => i.customer.firstName, "Enter your first name."],
  ["lastName", (i) => i.customer.lastName, "Enter your last name."],
  ["address1", (i) => i.shipping.address1, "Enter your street address."],
  ["city", (i) => i.shipping.city, "Enter your town or city."],
  ["province", (i) => i.shipping.province, "Choose your province."],
];

export async function placeOrder(input: CheckoutInput): Promise<CheckoutResult> {
  const errors: Record<string, string> = {};
  for (const [key, get, msg] of REQUIRED) if (!get(input)?.trim()) errors[key] = msg;
  if (!/^\S+@\S+\.\S+$/.test(input.customer.email ?? "")) errors.email = "Enter a valid email address, like name@example.com.";
  if ((input.customer.phone ?? "").replace(/\D/g, "").length < 9) errors.phone = "Enter a phone number we can reach you on, like 071 234 5678.";
  if (!/^\d{4}$/.test(input.shipping.postalCode?.trim() ?? "")) errors.postalCode = "Enter your 4-digit postal code.";
  if (!SHIPPING.provinces.some(([code]) => code === input.shipping.province)) errors.province ??= "Choose your province.";
  if (!["payfast", "eft"].includes(input.paymentMethod)) errors.paymentMethod = "Choose how you'd like to pay.";
  if (!input.acceptTerms) errors.acceptTerms = "Confirm that you've read the product cautions and delivery terms.";

  // Prices always come from the server-side catalog, never from the browser.
  const lines = (input.lines ?? []).flatMap((l) => {
    const p = getProduct(l.slug);
    const qty = Math.max(1, Math.min(20, Math.floor(Number(l.qty) || 0)));
    return p && p.inStock ? [{ slug: p.slug, sku: p.sku, name: p.name, qty, unitPrice: p.price, lineTotal: p.price * qty }] : [];
  });
  if (lines.length === 0) return { ok: false, errors, message: "Your cart is empty. Add a product before checking out." };
  if (Object.keys(errors).length) return { ok: false, errors, message: "A few details need another look. We've marked them above. Nothing has been charged." };

  const method = SHIPPING.methods.find((m) => m.id === input.shipping.method) ?? SHIPPING.methods[0];
  const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0);
  const total = subtotal + method.price;
  const orderId = `NG-${Date.now().toString(36).toUpperCase()}${randomBytes(2).toString("hex").toUpperCase()}`;

  const order: Order = {
    id: orderId,
    createdAt: new Date().toISOString(),
    status: input.paymentMethod === "payfast" ? "pending-payment" : "awaiting-eft",
    paymentMethod: input.paymentMethod,
    customer: {
      firstName: input.customer.firstName.trim(),
      lastName: input.customer.lastName.trim(),
      email: input.customer.email.trim(),
      phone: input.customer.phone.trim(),
    },
    shipping: { ...input.shipping, method: method.id },
    notes: (input.notes ?? "").slice(0, 1000),
    lines,
    subtotal,
    shippingTotal: method.price,
    total,
  };
  await saveOrder(order);
  // TODO: email the order confirmation to the customer and to info@nitaglow.co.za.

  if (input.paymentMethod === "payfast") {
    const h = await headers();
    const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
    const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
    const baseUrl = process.env.SITE_URL ?? `${proto}://${host}`;
    const payfast = buildPayfastForm({
      orderId,
      amountCents: total,
      itemName: `NitaGlow order ${orderId}`,
      firstName: order.customer.firstName,
      lastName: order.customer.lastName,
      email: order.customer.email,
      phone: order.customer.phone,
      baseUrl,
    });
    return { ok: true, orderId, total, payfast };
  }
  return { ok: true, orderId, total };
}
