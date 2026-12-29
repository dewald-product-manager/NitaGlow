import type { Metadata } from "next";
import { SavedView } from "./saved-view";

export const metadata: Metadata = { title: "Saved products", robots: { index: false }, alternates: { canonical: "/saved" } };

export default function SavedPage() {
  return (
    <section className="container-x pb-20 pt-8 lg:pt-14">
      <p className="eyebrow">Kept on this device</p>
      <h1 className="display mt-3 text-[clamp(2.6rem,9vw,4.5rem)] leading-none">
        Saved <em className="italic">for later.</em>
      </h1>
      <SavedView />
    </section>
  );
}
