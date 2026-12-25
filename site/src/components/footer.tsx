import Link from "next/link";
import { RANGES } from "@/data/ranges";
import { BRAND, SITE, VITALITY_DISCLAIMER } from "@/data/site";
import { NewsletterForm } from "./newsletter-form";

const LEARN = [
  { href: "/skin-concerns", label: "Find your routine" },
  { href: "/actives", label: "The Actives" },
  { href: "/about", label: "Considered skin" },
  { href: "/about#founder-heading", label: "Dr. Aniali" },
];

const HELP = [
  { href: "/returns", label: "Delivery and returns" },
  { href: "/shipping-details", label: "Track an order" },
  { href: "/my-account", label: "My orders" },
  { href: "/contact", label: "Contact us" },
];

export function Footer() {
  return (
    <footer className="mt-auto overflow-hidden bg-ink text-white/80">
      <div className="container-x grid gap-12 pb-12 pt-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="display text-[clamp(1.75rem,3vw,2.5rem)] text-white">{BRAND.tagline}</p>
          <div className="mt-8 max-w-sm">
            <p className="font-semibold text-white">Skin notes, once a month</p>
            <p className="mt-1 text-sm">Routine advice, new products and member offers. Unsubscribe any time.</p>
            <NewsletterForm />
          </div>
        </div>

        <nav aria-label="Ranges" className="md:col-span-3 md:col-start-6">
          <p className="font-semibold text-white">Shop</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1">
            {RANGES.map((r) => (
              <li key={r.slug}>
                <Link href={`/${r.slug}`} className="inline-flex items-center gap-2.5 hover:text-white">
                  <span aria-hidden className="h-3 w-1 rounded-full" style={{ background: r.color }} />
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Learn" className="md:col-span-2">
          <p className="font-semibold text-white">Learn</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {LEARN.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-semibold text-white">Help</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {HELP.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="font-semibold text-white">Talk to us</p>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={SITE.phoneHref} className="hover:text-white">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-white">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x border-t border-white/10 py-6 text-xs leading-relaxed text-white/55">
        <p className="max-w-4xl">{VITALITY_DISCLAIMER}</p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-between">
          <p>© NitaGlow. A Vivanté distributor. All prices in South African rand.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy (POPIA)
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-white">
                Returns
              </Link>
            </li>
            <li>
              <Link href="/credits" className="hover:text-white">
                Photo credits
              </Link>
            </li>
            <li>Payments secured by PayFast</li>
          </ul>
        </div>
      </div>

      {/* Sign-off: the logo set large and quiet */}
      <div aria-hidden className="container-x -mb-[2%] select-none pt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/nitaglow-logo.svg" alt="" width={335} height={141} className="w-full max-w-[44rem] opacity-[0.07] invert" />
      </div>
    </footer>
  );
}
