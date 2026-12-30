"use client";

import dynamic from "next/dynamic";
import { useCart } from "@/lib/cart";

const CartDrawer = dynamic(() => import("@/components/cart-drawer").then((module) => module.CartDrawer), { loading: () => null });

export function CartDrawerLoader() {
  const { drawerOpen } = useCart();
  return drawerOpen ? <CartDrawer /> : null;
}
