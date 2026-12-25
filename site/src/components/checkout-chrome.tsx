"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/data/site";
import { LockIcon } from "./icons";

/**
 * Checkout is an enclosed flow: no promo bar, no newsletter, no mega-footer,
 * nothing that pulls attention away from finishing the order.
 */
export function HideInCheckout({ children, replacement = null }: { children: React.ReactNode; replacement?: React.ReactNode }) {
  const pathname = usePathname();
  return pathname.startsWith("/checkout") ? replacement : children;
}

export function CheckoutFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-3 py-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2">
          <LockIcon width={16} height={16} /> Payments secured by PayFast
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="link">Need help? WhatsApp us</a>
          <Link href="/returns" className="link">Returns</Link>
          <Link href="/privacy" className="link">Privacy</Link>
        </p>
      </div>
    </footer>
  );
}
