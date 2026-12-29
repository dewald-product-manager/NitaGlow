import type { Metadata } from "next";
import Link from "next/link";
import { TrackForm } from "./track-form";
import { SHIPPING, SITE } from "@/data/site";
import { money } from "@/lib/money";
import { ArrowIcon, BagIcon, ClockIcon, PinIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";
import { DeliveryEstimate } from "@/components/delivery-estimate";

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
      <section aria-labelledby="track" className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#e9d8bb,#f1e5d1_52%,#f7efe3)] pb-[calc(var(--contour)+2.5rem)] md:pb-[calc(var(--contour)+4rem)]">
        <span aria-hidden className="leaf-light leaf-right inset-0 -z-[1]" />
        <div className="container-x grid items-center gap-6 pt-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-12 md:pt-16">
          <div>
            <p className="eyebrow">Delivery</p>
            <h1 id="track" className="display mt-3 text-[clamp(2.6rem,9vw,5rem)] leading-[0.98]">
              Track your <em className="italic">order.</em>
            </h1>
            <p className="mt-4 max-w-[40ch] text-ink-soft md:text-lg">Enter your order number or the courier&rsquo;s tracking reference.</p>
            <TrackForm />
          </div>
          <TrackIllustration className="order-first mx-auto w-[min(78%,20rem)] md:order-none md:w-full md:max-w-[30rem]" />
        </div>
      </section>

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

/**
 * Line illustration in the brand's botanical linework: a parcel tied with a
 * sprig, travelling a dotted route to a pin. Decorative.
 */
function TrackIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 400" aria-hidden focusable="false" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <radialGradient id="tk-glow" cx="50%" cy="46%" r="50%">
          <stop offset="0" stopColor="#fffaf1" />
          <stop offset="0.6" stopColor="#f6ecdb" stopOpacity="0.7" />
          <stop offset="1" stopColor="#efe5d2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tk-box" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e3c8" />
          <stop offset="1" stopColor="#e2c9a4" />
        </linearGradient>
        <linearGradient id="tk-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6cfac" />
          <stop offset="1" stopColor="#cfb18a" />
        </linearGradient>
      </defs>
      <ellipse cx="240" cy="196" rx="236" ry="190" fill="url(#tk-glow)" />

      {/* Route: a golden-section arc from the parcel to the pin */}
      <path d="M86 318 C150 352 250 352 300 300 S 384 182 404 132" stroke="#3a0a24" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 9" />

      {/* Pin */}
      <g transform="translate(404 112)">
        <ellipse cx="0" cy="34" rx="15" ry="4.5" fill="#3a0a24" fillOpacity="0.1" />
        <path d="M0 32 C-14 14 -20 4 -20 -6 A20 20 0 0 1 20 -6 C20 4 14 14 0 32Z" fill="#d7263d" fillOpacity="0.88" />
        <circle cx="0" cy="-6" r="7" fill="#fff6ef" />
      </g>

      {/* Parcel shadow */}
      <ellipse cx="226" cy="304" rx="118" ry="17" fill="#3a0a24" fillOpacity="0.08" />
      {/* Parcel: isometric box */}
      <path d="M128 168 L226 128 L324 168 L226 208 Z" fill="#f8ecd8" stroke="#3a0a24" strokeOpacity="0.55" strokeWidth="1.6" />
      <path d="M128 168 L226 208 L226 300 L128 260 Z" fill="url(#tk-box)" stroke="#3a0a24" strokeOpacity="0.55" strokeWidth="1.6" />
      <path d="M324 168 L226 208 L226 300 L324 260 Z" fill="url(#tk-side)" stroke="#3a0a24" strokeOpacity="0.55" strokeWidth="1.6" />
      {/* Ribbon */}
      <path d="M177 148 L275 188 L275 280" stroke="#3a0a24" strokeOpacity="0.75" strokeWidth="5" />
      <path d="M275 148 L177 188 L177 280" stroke="#3a0a24" strokeOpacity="0.75" strokeWidth="5" />
      <path d="M226 168 C206 150 196 140 206 132 C216 126 224 146 226 168 C228 146 238 126 248 132 C258 140 246 150 226 168Z" fill="#3a0a24" fillOpacity="0.82" />
      {/* Label */}
      <path d="M144 214 L196 235 L196 258 L144 237 Z" fill="#fffaf3" stroke="#3a0a24" strokeOpacity="0.4" strokeWidth="1.2" />
      <path d="M152 226 L186 240 M152 234 L178 245" stroke="#3a0a24" strokeOpacity="0.35" strokeWidth="1.4" />

      {/* Botanical sprig tucked under the ribbon */}
      <g stroke="#4f6b4a" strokeWidth="1.6">
        <path d="M232 160 C256 132 286 112 320 102" />
        <path d="M262 132 C258 118 266 108 280 104 C282 118 274 128 262 132Z" fill="#9fbf93" fillOpacity="0.85" />
        <path d="M282 118 C290 104 304 100 316 104 C310 116 298 122 282 118Z" fill="#b6d1a8" fillOpacity="0.85" />
        <path d="M250 146 C240 134 242 122 252 116 C258 128 256 138 250 146Z" fill="#9fbf93" fillOpacity="0.85" />
        <path d="M300 108 C304 96 314 90 326 92" />
      </g>
      {/* Chamomile */}
      <g transform="translate(326 92)">
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse key={i} cx="0" cy="-9" rx="3.2" ry="7" fill="#fffdf7" stroke="#3a0a24" strokeOpacity="0.3" strokeWidth="0.8" transform={`rotate(${i * 36})`} />
        ))}
        <circle r="4.6" fill="#e8b84a" />
      </g>

      {/* Phyllotaxis linework, quiet, top left */}
      <g stroke="#3a0a24" strokeOpacity="0.12" strokeWidth="1">
        <circle cx="74" cy="92" r="30" />
        <circle cx="74" cy="92" r="48" />
        <path d="M74 44 C96 70 96 114 74 140 M74 44 C52 70 52 114 74 140 M26 92 C52 70 96 70 122 92 M26 92 C52 114 96 114 122 92" />
      </g>
    </svg>
  );
}
