import type { Metadata } from "next";
import { CartView } from "./cart-view";

export const metadata: Metadata = { title: "Your bag", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="container-x pb-20 pt-10 lg:pt-14">
      <h1 className="display text-[clamp(2.5rem,5vw,4rem)]">Your bag</h1>
      <CartView />
    </div>
  );
}
