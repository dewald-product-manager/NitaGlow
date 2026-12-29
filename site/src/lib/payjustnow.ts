import "server-only";

/*
  PayJustNow: 3 interest-free monthly payments (redirect flow).
  https://developers.payjustnow.com/docs/v2/online-checkout/api-environments

  The shopper picks PayJustNow, we create a checkout on PayJustNow's side,
  redirect them there, and they come back to /checkout/complete. Their
  callback confirms the payment server to server; only that marks the order paid.

  PayJustNow gives merchants their API credentials and the v2 request spec
  when the account is approved; those parts are not public, so createCheckout()
  is wired up but the request body must be checked against their spec before
  going live. See docs/INTEGRATIONS.md.

  Without credentials the store runs in demo mode: the order is saved as
  pending (nothing ships) and the shopper lands on the order page with a note.
*/

const LIVE = process.env.PAYJUSTNOW_MODE === "live";

export const payjustnowConfig = {
  configured: Boolean(process.env.PAYJUSTNOW_API_KEY && process.env.PAYJUSTNOW_MERCHANT_ID),
  live: LIVE,
  checkoutBase: LIVE ? "https://checkout.payjustnow.io/v2" : "https://sandbox-checkout.payjustnow.io/v2",
  apiKey: process.env.PAYJUSTNOW_API_KEY ?? "",
  merchantId: process.env.PAYJUSTNOW_MERCHANT_ID ?? "",
  /** CONFIRM with PayJustNow: the create-checkout path from their v2 spec. */
  createPath: process.env.PAYJUSTNOW_CREATE_PATH ?? "/checkouts",
};

export type PjnCheckout = { redirectUrl: string } | { demo: true };

export async function createPayJustNowCheckout(input: {
  orderId: string;
  amountCents: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  items: { name: string; sku: string; qty: number; unitPrice: number }[];
  baseUrl: string;
}): Promise<PjnCheckout> {
  if (!payjustnowConfig.configured) return { demo: true };

  const res = await fetch(payjustnowConfig.checkoutBase + payjustnowConfig.createPath, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${payjustnowConfig.apiKey}` },
    body: JSON.stringify({
      merchant_id: payjustnowConfig.merchantId,
      merchant_reference: input.orderId,
      amount: input.amountCents, // CONFIRM: cents or rands
      currency: "ZAR",
      customer: { first_name: input.firstName, last_name: input.lastName, email: input.email, mobile: input.phone },
      items: input.items.map((i) => ({ name: i.name, sku: i.sku, quantity: i.qty, price: i.unitPrice })),
      confirm_redirect_url: `${input.baseUrl}/checkout/complete?order=${input.orderId}`,
      cancel_redirect_url: `${input.baseUrl}/checkout?cancelled=1`,
      callback_url: `${input.baseUrl}/api/payjustnow/callback`,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`PayJustNow checkout failed: ${res.status}`);
  const data = (await res.json()) as { redirect_url?: string; checkout_url?: string };
  const redirectUrl = data.redirect_url ?? data.checkout_url;
  if (!redirectUrl?.startsWith("https://")) throw new Error("PayJustNow returned no redirect URL");
  return { redirectUrl };
}
