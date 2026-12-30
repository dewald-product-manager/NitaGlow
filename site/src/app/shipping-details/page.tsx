import type { Metadata } from "next";
import Link from "next/link";
import { TrackForm } from "./track-form";
import { SHIPPING, SITE } from "@/data/site";
import { money } from "@/lib/money";
import { ArrowIcon, BagIcon, ClockIcon, PinIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";
import { DeliveryEstimate } from "@/components/delivery-estimate";
import { PhotoHero } from "@/components/photo-hero";

export const metadata: Metadata = {
  title: "Track your order",
  description: "Check the status of your Nita Glow order with your order number or tracking reference.",
  alternates: { canonical: "/shipping-details" },
};

const STEPS = [
  { title: "Order placed", body: "You get an email with your order number, which starts with NG-.", icon: <BagIcon width={20} height={20} /> },
  { title: "Packed and sent", body: "Orders before 12:00 on a business day leave the same day. Others go the next business day.", icon: <TruckIcon width={20} height={20} /> },
  { title: "Delivered or ready to collect", body: "The Courier Guy delivers to your door, or Pudo or Pargo SMS you a code when your parcel is ready to collect.", icon: <PinIcon width={20} height={20} /> },
];

// CONFIRM with the owner before launch (same as SHIPPING in data/site.ts).
const FAQ = [
  { q: "Where do you deliver?", a: "Anywhere in South Africa by courier. Express delivery covers the main centres. Pudo lockers and Pargo pickup points are in most towns." },
  { q: "When does my order leave?", a: "Orders placed before 12:00 on a business day are usually sent the same day. Weekends and public holidays aren't business days. Bank-transfer orders are sent once the payment clears." },
  { q: "How do I follow my parcel?", a: "Enter your order number (NG-…) or the courier's tracking reference at the top of this page, or message us on WhatsApp." },
  { q: "My parcel is late or damaged", a: "Message us with your order number, plus a photo if anything is damaged. We'll follow up with the courier and replace or refund as needed." },
];

export default function ShippingDetailsPage() {
  return (
    <>
      <PhotoHero
        labelledBy="track"
        photo={{ src: "/studio/scenes/delivery-desktop.webp", w: 2560, h: 1707 }}
        mobile={{ src: "/studio/scenes/delivery-mobile.webp", w: 1440, h: 1800 }}
        mobilePosition="50% 78%"
        wall="#f2e8e0"
      >
        <p className="eyebrow">Delivery</p>
        <h1 id="track" className="display mt-3 text-[clamp(2.6rem,9vw,5rem)] leading-[0.98]">
          Track your <em className="italic">order.</em>
        </h1>
        <p className="mt-4 max-w-[40ch] text-ink-soft md:text-lg">Enter your order number or the courier&rsquo;s tracking reference.</p>
        <TrackForm />
      </PhotoHero>

      <section aria-labelledby="steps" className="contour seam-382 bg-porcelain pb-16 pt-[calc(var(--contour)+2rem)] md:pb-24 md:pt-[calc(var(--contour)+3.5rem)]">
        <div className="container-x">
          <p className="eyebrow">From our shelf to you</p>
          <h2 id="steps" className="display mt-3 text-[clamp(1.9rem,6vw,3rem)] leading-tight">
            How your order <em className="italic">reaches you</em>
          </h2>

          {/* A connected route: vertical on phones, horizontal from tablet up. */}
          <ol className="relative mt-9 grid gap-7 md:grid-cols-3 md:gap-8">
            <span aria-hidden className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-[repeating-linear-gradient(180deg,rgb(57_4_31/0.25)_0_4px,transparent_4px_9px)] md:bottom-auto md:left-[2.75rem] md:right-[calc(33.3%-2.75rem)] md:top-[1.375rem] md:h-px md:w-auto md:bg-[repeating-linear-gradient(90deg,rgb(57_4_31/0.25)_0_4px,transparent_4px_9px)]" />
            {STEPS.map((s, i) => (
              <li key={s.title} className="reveal relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 md:block">
                <span className={`relative z-[1] grid size-11 place-items-center rounded-full shadow-[0_0.5rem_1rem_-0.5rem_rgb(74_32_18/0.35)] ${i === 2 ? "bg-ink text-porcelain" : "bg-[#f3e7d6] text-ink"}`}>
                  {s.icon}
                </span>
                <div className="md:mt-5">
                  <p className="text-xs font-bold text-muted">Step {i + 1}</p>
                  <h3 className="mt-0.5 font-bold">{s.title}</h3>
                  <p className="mt-1.5 max-w-[34ch] text-sm text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(1.7rem,5vw,2.4rem)] leading-tight">Choose how it <em className="italic">arrives</em></h2>
            <p className="text-sm text-ink-soft">Prices include VAT. You choose at checkout.</p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {SHIPPING.methods.map((m) => (
              <li key={m.id} className="reveal flex flex-col rounded-[1.5rem] border border-ink/10 bg-[linear-gradient(160deg,#fffdf9,#f5ecdf)] p-5 shadow-[0_1.25rem_2rem_-1.75rem_rgb(74_32_18/0.4)] md:p-6">
                <span className="flex items-center justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-[#f3e7d6] text-ink">
                    {m.kind === "point" ? <PinIcon width={20} height={20} /> : m.id === "express" ? <ClockIcon width={20} height={20} /> : <TruckIcon width={20} height={20} />}
                  </span>
                  {m.id === "express" && <span className="rounded-full bg-ink px-2.5 py-1 text-[0.6875rem] font-bold text-porcelain">Fastest</span>}
                </span>
                <span className="mt-4 font-bold">{m.label}</span>
                <span className="text-xs font-semibold text-ink-soft">{m.carrier}</span>
                <span className="mt-1 flex-1 text-sm text-ink-soft">{m.detail}</span>
                <span className="mt-5 flex items-baseline justify-between border-t border-ink/10 pt-4">
                  <span className="display text-3xl">{money(m.price)}</span>
                  <span className="text-sm text-ink-soft">{m.days[0]}–{m.days[1]} business days</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start md:gap-12">
            <div>
              <h3 className="font-bold">When would it arrive?</h3>
              <p className="mt-1 text-sm text-ink-soft">Worked out from today, skipping weekends and public holidays.</p>
              <div className="mt-3">
                <DeliveryEstimate />
              </div>
            </div>
            <div>
              <h3 className="font-bold">Good to know</h3>
              <div className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
                {FAQ.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden className="text-lg leading-none text-ink-soft transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="pb-4 text-sm text-ink-soft">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-5 rounded-[1.75rem] bg-ink p-6 text-porcelain md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <h2 className="display text-[1.75rem] leading-tight">Need a hand with an order?</h2>
              <p className="mt-1.5 max-w-[44ch] text-sm text-porcelain/75">Send us your order number on WhatsApp and we&rsquo;ll reply with an update.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-porcelain text-ink hover:bg-white">
                <WhatsAppIcon width={18} height={18} /> WhatsApp us
              </a>
              <Link href="/returns" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline decoration-porcelain/40 underline-offset-4">
                Returns and refunds <ArrowIcon width={16} height={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
