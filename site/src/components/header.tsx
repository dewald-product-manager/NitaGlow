"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { useSaved } from "@/lib/local-list";
import { scrollRangeTo } from "@/lib/motion.mjs";
import { openSheet } from "@/lib/ui-store";
import { Logo } from "./logo";
import { BagIcon, ChevronIcon, HeartIcon, MenuIcon, SearchIcon } from "./icons";

const SHORTNAV = [
  { href: "/shop", label: "Skincare" },
  { href: "/vivante-tinted-spf", label: "Tinted SPF" },
  { href: "/supplements", label: "Supplements" },
  { href: "/skin-concerns", label: "Skin needs" },
  { href: "/actives", label: "Ingredients" },
];

/** Hides on scroll down, returns on scroll up (phones), like a native app bar. */
function useHideOnScroll(enabled: boolean) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const mobile = matchMedia("(width < 64rem)");
    let last = window.scrollY;
    let tucked = false;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const dy = y - last;
      if (Math.abs(dy) <= 6 && y > 0) return;
      last = y;
      const next = dy > 0 && y > 140;
      if (tucked === next) return;
      tucked = next;
      setHidden(next);
    };
    const sync = () => {
      last = window.scrollY;
      tucked = false;
      setHidden(false);
      if (mobile.matches) window.addEventListener("scroll", onScroll, { passive: true });
      else window.removeEventListener("scroll", onScroll);
    };
    sync();
    mobile.addEventListener("change", sync);
    return () => {
      mobile.removeEventListener("change", sync);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);
  return hidden;
}

export function Header() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const categoryRail = useRef<HTMLUListElement>(null);
  const { count, ready, openDrawer } = useCart();
  const { saved } = useSaved();
  const inCheckout = pathname.startsWith("/checkout");
  const hidden = useHideOnScroll(!inCheckout);
  // Lets sticky toolbars below the header slide up when it tucks away.
  useEffect(() => {
    document.documentElement.dataset.header = hidden && !inCheckout ? "hidden" : "shown";
  }, [hidden, inCheckout]);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const bagLabel = `Bag, ${ready ? count : 0} ${count === 1 ? "item" : "items"}`;

  useEffect(() => {
    const rail = categoryRail.current;
    const active = rail?.querySelector<HTMLElement>('[aria-current="page"]');
    scrollRangeTo(rail, active ?? null);
  }, [pathname]);

  useEffect(() => {
    const bar = header.current;
    if (!bar) return;
    const root = document.documentElement;
    const measure = () => root.style.setProperty("--ng-header-height", bar.offsetHeight + "px");
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--ng-header-height");
    };
  }, []);

  return (
    <>
      <header
        ref={header}
        data-ng-header
        className="sticky top-0 z-40 border-b border-ink/[0.07] bg-porcelain pt-[env(safe-area-inset-top)] transition-transform duration-[var(--duration-drawer)] ease-[var(--ease-settle)] max-lg:data-[hidden=true]:-translate-y-full"
        data-hidden={hidden && !inCheckout}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-porcelain">
          Skip to content
        </a>
        <div className="container-x grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 lg:h-[4.25rem]">
          {/* Left */}
          <div className="flex items-center gap-1">
            {!inCheckout && (
              <>
                <button type="button" data-ng-icon className="icon-btn -ml-2 bg-transparent lg:hidden" aria-label="Shop menu" aria-haspopup="dialog" onClick={() => openSheet({ kind: "menu" })}>
                  <MenuIcon />
                </button>
                <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
                  <button type="button" aria-haspopup="dialog" onClick={() => openSheet({ kind: "menu" })} className="flex h-11 items-center gap-1 rounded-full px-3 text-sm font-bold hover:bg-mist">
                    Shop <ChevronIcon width={14} height={14} />
                  </button>
                  {SHORTNAV.slice(0, 4).map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className="flex h-11 items-center rounded-full px-3 text-sm hover:bg-mist aria-[current=page]:underline aria-[current=page]:underline-offset-[0.6em]"
                    >
                      {l.label}
                    </Link>
                  ))}
                </nav>
              </>
            )}
          </div>

          {/* Centre: wordmark */}
          <Logo className="h-11 lg:h-[3.4rem]" />

          {/* Right */}
          <div className="flex items-center justify-end gap-0.5">
            {!inCheckout && (
              <>
                <Link href="/shipping-details" className="hidden h-11 items-center rounded-full px-3 text-sm hover:bg-mist xl:flex">
                  Delivery
                </Link>
                <button type="button" onClick={() => openSheet({ kind: "search" })} data-ng-icon className="icon-btn bg-transparent lg:flex lg:w-auto lg:gap-2 lg:rounded-full lg:px-3 lg:text-sm lg:hover:bg-mist" aria-label="Search" aria-haspopup="dialog">
                  <SearchIcon />
                  <span className="hidden lg:inline">Search</span>
                </button>
                <Link href="/saved" data-ng-icon className="icon-btn relative hidden bg-transparent hover:bg-mist lg:grid" aria-label={`Saved, ${saved.length} ${saved.length === 1 ? "product" : "products"}`}>
                  <HeartIcon filled={saved.length > 0} />
                </Link>
              </>
            )}
            <button type="button" onClick={openDrawer} data-ng-icon className="icon-btn relative -mr-2 bg-transparent lg:mr-0 lg:flex lg:w-auto lg:gap-2 lg:rounded-full lg:px-3 lg:text-sm lg:hover:bg-mist" aria-label={bagLabel}>
              <BagIcon />
              <span className="hidden lg:inline">Bag ({ready ? count : 0})</span>
              {ready && count > 0 && (
                <span key={count} aria-hidden className="badge-pop absolute right-0.5 top-1 grid min-w-[1.15rem] place-items-center rounded-full bg-ink px-1 text-[0.65rem] font-bold leading-[1.15rem] text-porcelain lg:hidden">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Phones: category shortcuts under the bar, scrolling away with the page */}
      {!inCheckout && (
        <nav aria-label="Categories" className="border-b border-ink/[0.07] lg:hidden">
          <ul ref={categoryRail} className="rail container-x gap-1 py-1 [scroll-snap-type:none]">
            {SHORTNAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="flex h-11 items-center px-3 text-sm aria-[current=page]:font-bold aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[0.7em]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
