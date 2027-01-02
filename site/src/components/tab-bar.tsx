"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { useSaved } from "@/lib/local-list";
import { openSheet, useSheet } from "@/lib/ui-store";
import { BagIcon, GridIcon, HeartIcon, HomeIcon, SearchIcon } from "./icons";

/**
 * The dock: five destinations, always under the thumb (phones only).
 * Search opens a full-screen sheet instead of a page, so nothing is lost.
 */
export function TabBar() {
  const pathname = usePathname();
  const { count, ready, openDrawer } = useCart();
  const { saved } = useSaved();
  const sheet = useSheet();
  const bar = useRef<HTMLElement>(null);
  const inCheckout = pathname.startsWith("/checkout");
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const root = document.documentElement;
    // Safe-area padding is counted separately by every floating control.
    const measure = () => {
      const height = el.offsetHeight - parseFloat(getComputedStyle(el).paddingBottom);
      root.style.setProperty("--ng-tab-height", Math.max(0, height) + "px");
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--ng-tab-height");
    };
  }, [inCheckout]);
  if (inCheckout) return null;

  const isShop =
    pathname === "/shop" || pathname.startsWith("/vivante-") || pathname === "/supplements" || pathname.startsWith("/product/");
  const searching = sheet.kind === "search";
  const item =
    "relative flex flex-1 flex-col items-center justify-center gap-1 pt-2 pb-1.5 text-xs leading-none select-none transition-[color,transform] duration-150 active:scale-[0.92]";
  const tone = (on: boolean) => (on ? "font-bold text-ink" : "text-ink-soft");

  return (
    <nav
      ref={bar}
      data-tabbar
      aria-label="Quick"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/[0.08] bg-porcelain/94 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <ul className="mx-auto flex h-[3.75rem] max-w-lg items-stretch">
        <li className="flex flex-1">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={`${item} ${tone(pathname === "/" && !searching)}`}>
            <HomeIcon width={22} height={22} strokeWidth={pathname === "/" ? 1.9 : 1.5} />
            Home
          </Link>
        </li>
        <li className="flex flex-1">
          <Link href="/shop" aria-current={isShop ? "page" : undefined} className={`${item} ${tone(isShop && !searching)}`}>
            <GridIcon width={22} height={22} strokeWidth={isShop ? 1.9 : 1.5} />
            Shop
          </Link>
        </li>
        <li className="flex flex-1">
          <button type="button" aria-haspopup="dialog" onClick={() => openSheet({ kind: "search" })} className={`${item} ${tone(searching)}`}>
            <SearchIcon width={22} height={22} strokeWidth={searching ? 1.9 : 1.5} />
            Search
          </button>
        </li>
        <li className="flex flex-1">
          <Link
            href="/saved"
            aria-current={pathname === "/saved" ? "page" : undefined}
            aria-label={`Saved, ${saved.length} ${saved.length === 1 ? "product" : "products"}`}
            className={`${item} ${tone(pathname === "/saved")}`}
          >
            <HeartIcon width={22} height={22} filled={saved.length > 0} />
            Saved
          </Link>
        </li>
        <li className="flex flex-1">
          <button type="button" onClick={openDrawer} className={`${item} ${tone(false)}`} aria-label={`Bag, ${ready ? count : 0} ${count === 1 ? "item" : "items"}`}>
            <span className="relative">
              <BagIcon width={22} height={22} />
              {ready && count > 0 && (
                <span key={count} className="badge-pop absolute -right-2.5 -top-1.5 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-ink px-1 text-[0.625rem] font-bold tabular-nums text-porcelain">
                  {count}
                </span>
              )}
            </span>
            Bag
          </button>
        </li>
      </ul>
    </nav>
  );
}
