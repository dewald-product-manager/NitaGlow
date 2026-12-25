import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/policy-page";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Delivery and returns",
  description: "How NitaGlow delivers Vivanté skincare across South Africa, and what to do if something isn't right with your order.",
  alternates: { canonical: "/returns" },
};

// CONFIRM: owner to confirm the returns window, delivery fees and dispatch
// times. The copy below avoids committing to numbers that aren't agreed.
export default function ReturnsPage() {
  return (
    <PolicyPage title="Delivery and returns" intro="Delivered by courier anywhere in South Africa. If something isn't right, tell us and we'll sort it out.">
      <h2>Delivery</h2>
      <p>We deliver door to door by courier across South Africa. Once your order is placed we&apos;ll confirm the expected delivery date. Orders paid by bank transfer are sent once the payment clears.</p>
      <p>You can check on an order any time on the <Link href="/shipping-details">track an order</Link> page, or by messaging us on <a href={SITE.whatsapp}>WhatsApp</a>.</p>
      <h2>If something arrives damaged or wrong</h2>
      <p>Contact us as soon as possible with your order number and a photo. We&apos;ll replace the product or refund you.</p>
      <h2>Returns</h2>
      <p>For hygiene reasons we can only accept returns of unopened products in their original packaging. Please contact us before sending anything back so we can arrange it.</p>
      <p>Your rights under the Consumer Protection Act are not affected.</p>
      <h2>Reactions</h2>
      <p>Active skincare can take some getting used to. If your skin reacts, stop using the product and message us: we&apos;ll help you adjust your routine. Seek medical advice for a severe reaction.</p>
      <h2>Contact</h2>
      <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, call <a href={SITE.phoneHref}>{SITE.phone}</a> or WhatsApp us.</p>
    </PolicyPage>
  );
}
