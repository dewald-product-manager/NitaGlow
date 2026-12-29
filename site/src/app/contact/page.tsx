import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Contact Nita Glow by email, phone or WhatsApp for help choosing a Vivanté routine or with an order.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-x pb-24 pt-12 lg:pt-16">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)]">Contact us</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        Questions about an order, or not sure which products suit your skin? Message us and we&apos;ll help you choose.
      </p>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        <li>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col rounded-tile bg-[#1f7a4d] p-7 text-white hover:bg-[#17633e]">
            <WhatsAppIcon width={28} height={28} />
            <span className="display mt-8 text-2xl">WhatsApp</span>
            <span className="mt-1 text-white/80">The quickest way to reach us. {SITE.phone}</span>
          </a>
        </li>
        <li>
          <a href={`mailto:${SITE.email}`} className="flex h-full flex-col rounded-tile bg-paper p-7 hover:bg-mist">
            <MailIcon width={28} height={28} />
            <span className="display mt-8 text-2xl">Email</span>
            <span className="mt-1 text-ink-soft">{SITE.email}</span>
          </a>
        </li>
        <li>
          <a href={SITE.phoneHref} className="flex h-full flex-col rounded-tile bg-paper p-7 hover:bg-mist">
            <PhoneIcon width={28} height={28} />
            <span className="display mt-8 text-2xl">Phone</span>
            <span className="mt-1 text-ink-soft">{SITE.phone}</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
