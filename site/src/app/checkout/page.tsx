import type { Metadata } from "next";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="container-x pb-20 pt-10 lg:pt-14">
      <h1 className="display text-[clamp(2.5rem,5vw,4rem)]">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
