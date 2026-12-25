import Link from "next/link";
import { RANGES } from "@/data/ranges";
import { SITE } from "@/data/site";
import { NewsletterForm } from "./newsletter-form";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nitaglow-logo.svg" alt="NitaGlow" width={335} height={141} className="h-14 w-auto invert" />
          <p className="mt-6 max-w-sm text-sm">
            NitaGlow is a proud distributor of Vivanté cosmeceutical skincare and Vivanté Vitality supplements, made in South Africa.
          </p>
          <div className="mt-8 max-w-sm">
            <p className="font-semibold text-white">Get exclusive updates</p>
            <p className="mt-1 text-sm">New products, routine advice and member offers. No spam.</p>
            <NewsletterForm />
          </div>
        </div>

        <nav aria-label="Ranges" className="md:col-span-3">
          <p className="font-semibold text-white">Ranges</p>
          <ul className="mt-4 grid gap-2 text-sm">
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

        <nav aria-label="Help" className="md:col-span-2">
          <p className="font-semibold text-white">Help</p>
          <ul className="mt-4 grid gap-2 text-sm">
            <li><Link href="/skin-concerns" className="hover:text-white">Find your routine</Link></li>
            <li><Link href="/shipping-details" className="hover:text-white">Track an order</Link></li>
            <li><Link href="/my-account" className="hover:text-white">My account</Link></li>
            <li><Link href="/about" className="hover:text-white">About Vivanté</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact us</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="font-semibold text-white">Contact us</p>
          <ul className="mt-4 grid gap-2 text-sm">
            <li><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></li>
            <li><a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a></li>
            <li><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp us</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:justify-between">
          <p>© NitaGlow. All prices in South African rand.</p>
          <p>Payments secured by PayFast. Bank transfers welcome.</p>
        </div>
      </div>
    </footer>
  );
}
