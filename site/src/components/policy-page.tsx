import type { ReactNode } from "react";

/** Simple long-form layout for policy and legal pages. */
export function PolicyPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <article className="container-x grid gap-10 pb-20 pt-12 lg:grid-cols-12 lg:pt-16">
      <header className="lg:col-span-4">
        <h1 className="display text-[clamp(2.5rem,5vw,4rem)]">{title}</h1>
        <p className="mt-5 text-ink-soft">{intro}</p>
      </header>
      <div className="policy prose-copy text-[1rem] lg:col-span-7 lg:col-start-6">
        {children}
      </div>
    </article>
  );
}
