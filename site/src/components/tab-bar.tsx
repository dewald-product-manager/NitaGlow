"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { SITE } from "@/data/site";
import { BagIcon, ChatIcon, DropIcon, GridIcon, HomeIcon } from "./icons";

/**
 * Mobile tab bar, like a native app: the five things people do most, always
 * under the thumb. Hidden on desktop and inside checkout, where the only job
 * is to finish paying.
 */
export function TabBar() {
  const pathname = usePathname();
  const { count, ready, openDrawer } = useCart();
  if (pathname.startsWith("/checkout")) return null;

  const isShop = pathname === "/shop" || pathname.startsWith("/vivante-") || pathname === "/supplements" || pathname.startsWith("/product/");
  const tabs = [
    { href: "/", label: "Home", icon: HomeIcon, active: pathname === "/" },
    { href: "/shop", label: "Shop", icon: GridIcon, active: isShop },
    { href: "/skin-concerns", label: "Routine", icon: DropIcon, active: pathname.startsWith("/skin-concerns") },
  ];
  const item = "relative flex flex-1 flex-col items-center justify-center gap-0.5 pt-2 pb-1.5 text-[0.6875rem] font-medium transition-[color,transform] duration-150 active:scale-90";

  return (
    <nav
      data-tabbar
      aria-label="Quick"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-porcelain/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <ul className="mx-auto flex h-16 max-w-lg items-stretch">
        {tabs.map(({ href, label, icon: Icon, active }) => (
          <li key={href} className="flex flex-1">
            <Link href={href} aria-current={active ? "page" : undefined} className={`${item} ${active ? "text-cobalt" : "text-ink-soft"}`}>
              <span aria-hidden className={`absolute top-0 h-0.5 w-8 rounded-full bg-cobalt transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`} />
              <Icon width={23} height={23} strokeWidth={active ? 1.9 : 1.6} />
              {label}
            </Link>
          </li>
        ))}
        <li className="flex flex-1">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={`${item} text-ink-soft`}>
            <ChatIcon width={23} height={23} />
            Ask us
          </a>
        </li>
        <li className="flex flex-1">
          <button type="button" onClick={openDrawer} className={`${item} text-ink-soft`} aria-label={`Cart, ${ready ? count : 0} ${count === 1 ? "item" : "items"}`}>
            <span className="relative">
              <BagIcon width={23} height={23} />
              {ready && count > 0 && (
                <span key={count} className="badge-pop absolute -right-2 -top-1.5 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-cobalt px-1 text-[0.625rem] font-bold tabular-nums text-white">
                  {count}
                </span>
              )}
            </span>
            Cart
          </button>
        </li>
      </ul>
    </nav>
  );
}
