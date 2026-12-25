import type { Metadata } from "next";
import { TrackForm } from "./track-form";

export const metadata: Metadata = {
  title: "Track your order",
  description: "Check the status of your NitaGlow order with your order number or tracking reference.",
  alternates: { canonical: "/shipping-details" },
};

export default function ShippingDetailsPage() {
  return (
    <div className="container-x max-w-3xl pb-24 pt-12 lg:pt-16">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)]">Track your order</h1>
      <p className="mt-4 text-lg text-ink-soft">Enter your order number or courier tracking reference below.</p>
      <TrackForm />
    </div>
  );
}
