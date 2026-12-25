import type { Metadata } from "next";
import { OrderComplete } from "./order-complete";

export const metadata: Metadata = { title: "Order placed", robots: { index: false } };

export default function CompletePage() {
  return (
    <div className="container-x max-w-3xl pb-24 pt-14">
      <OrderComplete />
    </div>
  );
}
