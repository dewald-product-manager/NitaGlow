"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useCart } from "@/lib/cart";

const CartDrawer = dynamic(() => import("@/components/cart-drawer").then((module) => module.CartDrawer), { loading: () => null });

export function CartDrawerLoader() {
  const { drawerOpen } = useCart();
  const [mounted, setMounted] = useState(false);
  if (drawerOpen && !mounted) setMounted(true);
  return mounted ? <CartDrawer onClosed={() => setMounted(false)} /> : null;
}
