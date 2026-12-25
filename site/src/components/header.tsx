"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { RANGES } from "@/data/ranges";
import { NAV } from "@/data/site";
import { useCart } from "@/lib/cart";
import { Logo } from "./logo";
import { BagIcon, ChevronIcon, CloseIcon, MenuIcon } from "./icons";

const LINKS = NAV;

export function Header() {
  const pathname = usePathname();
  const { count, ready, openDrawer } = useCart();
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shopRef = useRef<HTMLDivElement>(null);

  // Close menus on navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setShopOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!shopOpen) return;
    const onDown = (e: MouseEvent) => !shopRef.current?.contains(e.target as Node) && setShopOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShopOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [shopOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-porcelain/90 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="container-x flex h-[4.5rem] items-center gap-6">
        <button
          type="button"
          className="-ml-2 grid size-11 place-items-center lg:hidden"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
        >
          <MenuIcon />
        </button>

        <Logo className="h-11 lg:h-12" />

        <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
          <div ref={shopRef} className="relative">
            <button
              type="button"
              aria-expanded={shopOpen}
              aria-controls="shop-menu"
              onClick={() => setShopOpen((o) => !o)}
              className={`flex h-11 items-center gap-1 rounded-full px-4 text-sm font-medium hover:bg-mist ${shopOpen || isActive("/shop") ? "bg-mist" : ""}`}
            >
              Shop
              <ChevronIcon width={16} height={16} className={`transition-transform duration-200 ${shopOpen ? "rotate-180" : ""}`} />
            </button>
            {shopOpen && (
              <div id="shop-menu" className="absolute left-0 top-[calc(100%+0.75rem)] w-[40rem] rounded-tile border border-line bg-paper p-3 shadow-[0_24px_60px_-24px_rgba(22,26,51,0.35)]">
                <ul className="grid grid-cols-2 gap-x-2">
                  {RANGES.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.slug}`} className="group flex items-center gap-3 rounded-tile px-3 py-2.5 hover:bg-porcelain">
                        <span aria-hidden className="h-8 w-1.5 rounded-full" style={{ background: r.color }} />
                        <span>
                          <span className="block text-sm font-semibold">{r.name}</span>
                          <span className="block text-xs text-muted">{r.short}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/shop" className="mt-2 flex items-center justify-between rounded-tile bg-porcelain px-4 py-3 text-sm font-semibold hover:bg-mist">
                  Shop all 42 products
                </Link>
              </div>
            )}
          </div>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`flex h-11 items-center rounded-full px-4 text-sm font-medium hover:bg-mist ${isActive(l.href) ? "bg-mist" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link href="/my-account" className="hidden h-11 items-center rounded-full px-4 text-sm font-medium hover:bg-mist sm:flex">
            Account
          </Link>
          <button
            type="button"
            onClick={openDrawer}
            className="relative flex h-11 items-center gap-2 rounded-full bg-ink pl-4 pr-4 text-sm font-semibold text-white hover:bg-cobalt"
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <BagIcon width={18} height={18} />
            <span className="tabular-nums" aria-hidden>
              {ready ? count : 0}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {/* Portalled: the header's backdrop-filter would otherwise trap this fixed sheet inside it */}
      {mobileOpen &&
        createPortal(
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sheet-fade absolute inset-0 bg-ink/40" onClick={() => setMobileOpen(false)} />
          <div className="sheet-left absolute inset-y-0 left-0 flex w-[min(24rem,88vw)] flex-col overflow-y-auto overscroll-contain bg-porcelain pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]">
            <div className="flex h-[4.5rem] items-center justify-between px-5">
              <Logo className="h-10" />
              <button type="button" className="grid size-11 place-items-center" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
                <CloseIcon />
              </button>
            </div>
            <nav aria-label="Mobile" className="px-5 pb-10">
              <Link href="/skin-concerns" className="btn btn-primary mb-4 w-full">
                Find your routine
              </Link>
              <Link href="/shop" className="display block py-3 text-xl">
                Shop all
              </Link>
              <ul className="mb-4 border-y border-line py-2">
                {RANGES.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/${r.slug}`} className="flex items-center gap-3 py-2.5 text-sm font-medium">
                      <span aria-hidden className="h-5 w-1.5 rounded-full" style={{ background: r.color }} />
                      {r.name}
                      <span className="text-muted">{r.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {[...LINKS.slice(1), { href: "/contact", label: "Contact" }, { href: "/my-account", label: "Account" }].map((l) => (
                <Link key={l.href} href={l.href} className="display block py-2.5 text-xl">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      ,
          document.body,
        )}
    </header>
  );
}
