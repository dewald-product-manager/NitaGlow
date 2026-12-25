import "server-only";
import { createHash } from "node:crypto";

// PayFast custom integration (https://developers.payfast.co.za/docs#step_1_form_fields).
// Configure with environment variables; without them the PayFast sandbox is used.

const LIVE = process.env.PAYFAST_MODE === "live";

export const payfastConfig = {
  live: LIVE,
  processUrl: LIVE ? "https://www.payfast.co.za/eng/process" : "https://sandbox.payfast.co.za/eng/process",
  validateUrl: LIVE ? "https://www.payfast.co.za/eng/query/validate" : "https://sandbox.payfast.co.za/eng/query/validate",
  // Public sandbox test merchant, published in the PayFast developer docs.
  merchantId: process.env.PAYFAST_MERCHANT_ID ?? "10000100",
  merchantKey: process.env.PAYFAST_MERCHANT_KEY ?? "46f0cd694581a",
  passphrase: process.env.PAYFAST_PASSPHRASE ?? "",
  /**
   * The shared sandbox merchant's passphrase is not public, so requests to it
   * are sent unsigned (PayFast accepts that). With your own merchant account,
   * every request is signed.
   */
  signed: Boolean(process.env.PAYFAST_MERCHANT_ID),
};

/** PHP-style urlencode, which PayFast uses to build its signature string. */
function phpUrlencode(value: string) {
  return encodeURIComponent(value)
    .replace(/[!'()*~]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase())
    .replace(/%20/g, "+");
}

/** Signs fields in the order given, skipping empty values, as PayFast requires. */
export function payfastSignature(fields: [string, string][], passphrase = payfastConfig.passphrase) {
  const parts = fields.filter(([k, v]) => k !== "signature" && v !== "").map(([k, v]) => `${k}=${phpUrlencode(v.trim())}`);
  if (passphrase) parts.push(`passphrase=${phpUrlencode(passphrase.trim())}`);
  return createHash("md5").update(parts.join("&")).digest("hex");
}

export function buildPayfastForm(input: {
  orderId: string;
  amountCents: number;
  itemName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  baseUrl: string;
}) {
  const fields: [string, string][] = [
    ["merchant_id", payfastConfig.merchantId],
    ["merchant_key", payfastConfig.merchantKey],
    ["return_url", `${input.baseUrl}/checkout/complete?order=${input.orderId}`],
    ["cancel_url", `${input.baseUrl}/checkout?cancelled=1`],
    ["notify_url", `${input.baseUrl}/api/payfast/notify`],
    ["name_first", input.firstName.slice(0, 100)],
    ["name_last", input.lastName.slice(0, 100)],
    ["email_address", input.email.slice(0, 100)],
    ["cell_number", input.phone.replace(/\D/g, "").replace(/^27/, "0").slice(0, 10)],
    ["m_payment_id", input.orderId],
    ["amount", (input.amountCents / 100).toFixed(2)],
    ["item_name", input.itemName.slice(0, 100)],
  ];
  const signed: [string, string][] = payfastConfig.signed ? [...fields, ["signature", payfastSignature(fields)]] : fields;
  return { action: payfastConfig.processUrl, fields: signed };
}
