import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy policy (POPIA)",
  description: "How Nita Glow collects, uses and protects your personal information under the Protection of Personal Information Act (POPIA).",
  alternates: { canonical: "/privacy" },
};

// CONFIRM: owner to add the registered company name, Information Officer and
// physical address before launch.
export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy" intro="How we collect, use and protect your personal information, in line with the Protection of Personal Information Act (POPIA).">
      <h2>What we collect</h2>
      <p>When you place an order we collect your name, email address, phone number and delivery address, and the products you ordered. We need these to process, deliver and support your order.</p>
      <p>If you message us on WhatsApp or email, we keep that conversation so we can help you.</p>
      <h2>What stays on your device</h2>
      <p>Your cart and a list of your recent orders are stored in your own browser (local storage) so they are there when you come back. We don&apos;t use them to track you, and you can clear them at any time by clearing your browser data.</p>
      <p>Nita, our skincare guide, remembers a few words you use and the answers you pick, in your own browser, so her suggestions fit you better. She never saves words about health or personal details. Use &ldquo;Reset learning&rdquo; in Nita to clear it.</p>
      <h2>How Nita improves</h2>
      <p>To make Nita more helpful for everyone, we count which answers people choose, whether they mark an answer as helpful, and short versions of questions she couldn&apos;t answer. These counts are anonymous: no name, email, phone number, IP address or device ID is attached, emails and numbers are removed, and questions about health are only counted, never saved as text. Please don&apos;t type personal details into Nita.</p>
      <h2>Payments</h2>
      <p>Card and Instant EFT payments are processed by PayFast. We never see or store your card details. If you pay by bank transfer, we only see the payment reference and amount.</p>
      <h2>Marketing</h2>
      <p>We only send marketing emails or WhatsApp messages if you opt in. Every message includes a way to unsubscribe.</p>
      <h2>Who we share it with</h2>
      <p>Only the service providers needed to complete your order: our payment provider and courier. We do not sell your information.</p>
      <h2>Your rights</h2>
      <p>You can ask us what personal information we hold about you, ask us to correct or delete it, or object to how we use it. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. You may also lodge a complaint with the Information Regulator of South Africa.</p>
    </PolicyPage>
  );
}
