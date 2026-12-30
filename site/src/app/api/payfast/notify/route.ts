import { revalidateTag } from "next/cache";
import { payfastConfig, payfastSignature } from "@/lib/payfast";
import { getOrder, updateOrder } from "@/lib/orders";

// PayFast Instant Transaction Notification (ITN).
// https://developers.payfast.co.za/docs#step_4_confirm_payment
export async function POST(request: Request) {
  const body = await request.text();
  const fields = [...new URLSearchParams(body).entries()] as [string, string][];
  const data = Object.fromEntries(fields);

  // 1. Signature matches the data PayFast sent
  if (payfastConfig.signed && payfastSignature(fields) !== data.signature) return new Response("Invalid signature", { status: 400 });

  // 2. Amount matches the order we stored
  const order = await getOrder(data.m_payment_id ?? "");
  if (!order) return new Response("Unknown order", { status: 404 });
  if (Math.abs(Number(data.amount_gross) * 100 - order.total) > 1) return new Response("Amount mismatch", { status: 400 });

  // 3. PayFast confirms the data came from them
  const check = await fetch(payfastConfig.validateUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: fields
      .filter(([k]) => k !== "signature")
      .map(([k, v]) => `${k}=${encodeURIComponent(v).replace(/%20/g, "+")}`)
      .join("&"),
  }).then((r) => r.text(), () => "");
  if (check.trim() !== "VALID") return new Response("Validation failed", { status: 400 });

  const status = data.payment_status === "COMPLETE" ? "paid" : data.payment_status === "CANCELLED" ? "cancelled" : "payment-failed";
  const updated = await updateOrder(order.id, (o) => ({
    ...o,
    status,
    payfast: { paymentId: data.pf_payment_id, status: data.payment_status, amountGross: data.amount_gross, updatedAt: new Date().toISOString() },
  }));
  if (updated?.status === "paid" || order.status === "paid") revalidateTag("trending-products", { expire: 0 });
  // TODO: send the paid-order email and notify the dispatch team.
  return new Response("OK");
}
