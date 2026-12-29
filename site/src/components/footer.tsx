import Image from "next/image";
import Link from "next/link";
import { BRAND, SITE, VITALITY_DISCLAIMER } from "@/data/site";
import { ArrowIcon, LockIcon, TruckIcon, WhatsAppIcon } from "./icons";
import { Wordmark } from "./logo";
import { NewsletterForm } from "./newsletter-form";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All skincare" },
      { href: "/vivante-tinted-spf", label: "Tinted SPF" },
      { href: "/supplements", label: "Vitality supplements" },
      { href: "/skin-concerns", label: "Find your routine" },
      { href: "/actives", label: "Ingredients" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/shipping-details", label: "Track an order" },
      { href: "/returns", label: "Delivery & returns" },
      { href: "/contact", label: "Contact us" },
      { href: "/my-account", label: "My orders" },
      { href: "/saved", label: "Saved products" },
    ],
  },
  {
    title: "Nita Glow",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/privacy", label: "Privacy (POPIA)" },
    ],
  },
];

const PROMISES = [
  { Icon: LockIcon, title: "Secure checkout", body: "Card, Instant EFT, PayJustNow and Payflex instalments." },
  { Icon: TruckIcon, title: "Delivered across South Africa", body: "To your door, a Pudo locker or a Pargo point." },
  { Icon: WhatsAppIcon, title: "Advice before you buy", body: "Ask us on WhatsApp. It costs nothing." },
];

export function Footer() {
  return (
    <footer className="contour seam-618 relative isolate mt-auto overflow-hidden bg-[linear-gradient(160deg,#f3e9d8_0%,#ecdfc8_55%,#e5d5ba_100%)] pt-[calc(var(--contour)+2.5rem)] md:pt-[calc(var(--contour)+4rem)]">
      {/* A single protea bud, quietly at the edge */}
      <Image
        src="/studio/botanical/sa/protea-bud.webp"
        alt=""
        width={621}
        height={621}
        sizes="(min-width: 768px) 300px, 180px"
        loading="lazy"
        className="sway pointer-events-none absolute -right-10 top-[calc(var(--contour)+0.5rem)] -z-10 w-[11rem] [transform:rotate(18deg)] opacity-80 md:-right-6 md:w-[19rem]"
      />

      <div className="container-x">
        {/* Brand + newsletter */}
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-end md:gap-16">
          <div>
            <p className="text-ink">
              <Wordmark className="h-10 w-auto md:h-14" />
              <span className="sr-only">{SITE.name}</span>
            </p>
            <p className="display mt-4 max-w-[22ch] text-[clamp(1.5rem,4vw,2.25rem)] leading-[1.1]">
              Skincare that fits you, <em className="italic">delivered with care.</em>
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-[rgb(255_252_246/0.72)] p-5 shadow-[0_1px_0_rgb(255_255_255/0.6)_inset,0_18px_40px_-24px_rgb(58_10_36/0.25)] backdrop-blur-sm md:p-7">
            <p className="font-bold">Skin notes, once a month</p>
            <p className="mt-1 text-sm text-ink-soft">Routine advice and new products. Unsubscribe any time.</p>
            <NewsletterForm />
          </div>
        </div>

        {/* Promises */}
        <ul className="mt-12 grid gap-5 border-y border-ink/10 py-7 md:mt-16 md:grid-cols-3 md:gap-8">
          {PROMISES.map(({ Icon, title, body }) => (
            <li key={title} className="flex items-start gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[rgb(255_252_246/0.8)] text-ink">
                <Icon width={18} height={18} />
              </span>
              <span>
                <span className="block text-sm font-bold">{title}</span>
                <span className="mt-0.5 block text-sm text-ink-soft">{body}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* Links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.3fr)] md:py-14">
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="eyebrow">{c.title}</p>
              <ul className="mt-3 grid text-[0.9375rem]">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-11 items-center decoration-ink/40 underline-offset-4 [@media(hover:hover)]:hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 md:col-span-1">
            <p className="eyebrow">Talk to us</p>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="group mt-3 flex min-h-11 items-center gap-2 text-[0.9375rem] font-bold">
              <WhatsAppIcon width={18} height={18} /> {SITE.phone}
              <ArrowIcon width={16} height={16} className="transition-transform [@media(hover:hover)]:group-hover:translate-x-1" />
            </a>
            <a href={`mailto:${SITE.email}`} className="flex min-h-11 items-center break-all text-[0.9375rem] underline-offset-4 [@media(hover:hover)]:hover:underline">
              {SITE.email}
            </a>
            <p className="mt-3 max-w-[30ch] text-sm text-ink-soft">{BRAND.signoff}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-ink/10 bg-[rgb(58_10_36/0.03)]">
        <div className="container-x py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-xs leading-relaxed text-ink-soft">
          <p className="max-w-4xl">{VITALITY_DISCLAIMER}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-between">
            <p>© Nita Glow · South Africa · Prices in rand, VAT included</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              <li>
                <Link href="/returns" className="underline-offset-4 hover:underline">Shopping terms</Link>
              </li>
              <li>Payments secured by PayFast</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
