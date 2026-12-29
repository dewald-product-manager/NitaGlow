import type { Metadata } from "next";
import Link from "next/link";
import { SHIPPING, SITE } from "@/data/site";
import { money } from "@/lib/money";
import { ArrowIcon, BagIcon, CheckIcon, ChatIcon, DropIcon, MailIcon, PhoneIcon, TruckIcon, WarnIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Returns and refunds",
  description: "What to do if something isn't right with your Nita Glow order: damaged or wrong items, unopened returns and skin reactions.",
  alternates: { canonical: "/returns" },
};

// CONFIRM: owner to confirm the returns window, delivery fees and dispatch
// times. The copy below avoids committing to numbers that aren't agreed.

const STEPS = [
  { title: "Message us", body: "Send your order number on WhatsApp or by email. Add a photo if something is damaged or wrong.", icon: <ChatIcon width={20} height={20} /> },
  { title: "We arrange it", body: "We confirm what happens next and, if anything needs to come back, how to send it. Please don't post anything before we reply.", icon: <TruckIcon width={20} height={20} /> },
  { title: "Replaced or refunded", body: "Once it's sorted we send a replacement or refund you to your original payment method.", icon: <CheckIcon width={20} height={20} /> },
];

const CASES = [
  {
    title: "Damaged or wrong item",
    body: "Tell us as soon as possible with your order number and a photo. We'll replace the product or refund you.",
    icon: <BagIcon width={20} height={20} />,
  },
  {
    title: "Changed your mind",
    body: "For hygiene reasons we can only take back unopened products in their original packaging. Contact us before sending anything.",
    icon: <ArrowIcon width={20} height={20} className="rotate-180" />,
  },
  {
    title: "Your skin reacts",
    body: "Active skincare can take some getting used to. Stop using the product and message us: we'll help you adjust your routine. For a severe reaction, see a doctor.",
    icon: <DropIcon width={20} height={20} />,
  },
];

export default function ReturnsPage() {
  return (
    <>
      <section aria-labelledby="returns" className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#ead9c6,#f3e7d8_52%,#f8f1e7)] pb-[calc(var(--contour)+2.5rem)] md:pb-[calc(var(--contour)+4rem)]">
        <span aria-hidden className="leaf-light leaf-left inset-0 -z-[1]" />
        <div className="container-x pt-8 md:pt-16">
          <p className="eyebrow">Returns and refunds</p>
          <h1 id="returns" className="display mt-3 max-w-[14ch] text-[clamp(2.6rem,9vw,5rem)] leading-[0.98]">
            Something not right? <em className="italic">We&rsquo;ll sort it.</em>
          </h1>
          <p className="mt-4 max-w-[46ch] text-ink-soft md:text-lg">Tell us what happened and we&rsquo;ll replace the product, refund you or help you adjust your routine.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi Nita Glow, I need help with my order NG-")}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsAppIcon width={18} height={18} /> Start a return on WhatsApp
            </a>
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Return or refund")}`} className="link inline-flex min-h-11 items-center gap-1.5 text-sm font-bold">
              Or email us <ArrowIcon width={16} height={16} />
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="how" className="contour seam-382 bg-porcelain pb-16 pt-[calc(var(--contour)+2rem)] md:pb-24 md:pt-[calc(var(--contour)+3.5rem)]">
        <div className="container-x">
          <h2 id="how" className="display text-[clamp(1.9rem,6vw,3rem)] leading-tight">
            How a return <em className="italic">works</em>
          </h2>
          <ol className="relative mt-9 grid gap-7 md:grid-cols-3 md:gap-8">
            <span aria-hidden className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-[repeating-linear-gradient(180deg,rgb(57_4_31/0.25)_0_4px,transparent_4px_9px)] md:bottom-auto md:left-[2.75rem] md:right-[calc(33.3%-2.75rem)] md:top-[1.375rem] md:h-px md:w-auto md:bg-[repeating-linear-gradient(90deg,rgb(57_4_31/0.25)_0_4px,transparent_4px_9px)]" />
            {STEPS.map((s, i) => (
              <li key={s.title} className="reveal relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 md:block">
                <span className={`relative z-[1] grid size-11 place-items-center rounded-full shadow-[0_0.5rem_1rem_-0.5rem_rgb(74_32_18/0.35)] ${i === 2 ? "bg-ink text-porcelain" : "bg-[#f3e7d6] text-ink"}`}>{s.icon}</span>
                <div className="md:mt-5">
                  <p className="text-xs font-bold text-muted">Step {i + 1}</p>
                  <h3 className="mt-0.5 font-bold">{s.title}</h3>
                  <p className="mt-1.5 max-w-[34ch] text-sm text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="display mt-16 text-[clamp(1.7rem,5vw,2.4rem)] leading-tight">
            What we can <em className="italic">help with</em>
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
            {CASES.map((c) => (
              <li key={c.title} className="reveal rounded-[1.5rem] border border-ink/10 bg-[linear-gradient(160deg,#fffdf9,#f5ecdf)] p-5 shadow-[0_1.25rem_2rem_-1.75rem_rgb(74_32_18/0.4)] md:p-6">
                <span className="grid size-10 place-items-center rounded-full bg-[#f3e7d6] text-ink">{c.icon}</span>
                <h3 className="mt-4 font-bold">{c.title}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{c.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-start gap-3 rounded-tile bg-[#f6eee2] p-4 text-sm text-ink-soft">
            <WarnIcon width={18} height={18} className="mt-0.5 shrink-0 text-ink" />
            <p>Your rights under the Consumer Protection Act are not affected.</p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-12">
            <div className="rounded-[1.75rem] bg-[linear-gradient(135deg,#f8f3e9,#efe5d2)] p-6 md:p-8">
              <h2 className="display text-2xl">Delivery at a glance</h2>
              <ul className="mt-4 divide-y divide-ink/10">
                {SHIPPING.methods.map((m) => (
                  <li key={m.id} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                    <span className="font-bold">{m.label}</span>
                    <span className="text-ink-soft">
                      {money(m.price)} · {m.days[0]}–{m.days[1]} business days
                    </span>
                  </li>
                ))}
              </ul>
              <Link href="/shipping-details" className="link mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold">
                Delivery details and tracking <ArrowIcon width={16} height={16} />
              </Link>
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="display text-2xl">Talk to us</h2>
              <ul className="mt-4 grid gap-2 text-sm">
                <li>
                  <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-2 font-bold">
                    <WhatsAppIcon width={18} height={18} /> {SITE.phone} on WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="link inline-flex min-h-11 items-center gap-2">
                    <MailIcon width={18} height={18} /> {SITE.email}
                  </a>
                </li>
                <li>
                  <a href={SITE.phoneHref} className="link inline-flex min-h-11 items-center gap-2">
                    <PhoneIcon width={18} height={18} /> Call {SITE.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
