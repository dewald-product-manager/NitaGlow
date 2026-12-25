import type { Metadata } from "next";
import { Suspense } from "react";
import { RoutineFinder } from "./routine-finder";

export const metadata: Metadata = {
  title: "Find your skincare routine by skin concern",
  description:
    "Vivanté morning, evening and supplement routines for sensitive, age-prevent, anti-ageing, pigmentation and acne-prone skin, matched to your skin type.",
  alternates: { canonical: "/skin-concerns" },
};

export default function SkinConcernsPage() {
  return (
    <>
      <section className="container-x pb-6 pt-12 lg:pt-16">
        <h1 className="display max-w-4xl text-[clamp(2.75rem,6vw,5rem)]">Find your routine</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Choose your main skin concern, then your skin type. You&apos;ll get the full Vivanté routine for morning and evening, with the supplements
          that support it.
        </p>
      </section>
      <Suspense fallback={<div className="container-x h-96 animate-pulse" aria-busy="true" aria-label="Loading routines" />}>
        <RoutineFinder />
      </Suspense>
    </>
  );
}
