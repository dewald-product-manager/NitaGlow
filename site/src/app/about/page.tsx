import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ABOUT, BRAND, FOUNDER } from "@/data/site";
import { RANGES } from "@/data/ranges";

export const metadata: Metadata = {
  title: "Considered skin: about NitaGlow and Vivanté",
  description: "NitaGlow is a proud distributor of Vivanté cosmeceutical skincare and Vitality supplements, curated by Dr. Aniali.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="container-x grid gap-10 pb-16 pt-12 lg:grid-cols-12 lg:pt-16">
        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(2.75rem,6vw,5rem)]">Focused care, with fewer products.</h1>
          <p className="mt-6 max-w-2xl text-xl text-ink">{ABOUT.intro}</p>
          <div className="prose-copy mt-6 space-y-4 text-lg">
            {ABOUT.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[3600/2048] self-center overflow-hidden rounded-tile lg:col-span-5">
          <Image src="/images/regimes/sensitive-normal.jpg" alt="A Vivanté skincare and Vitality supplement routine" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section aria-labelledby="manifesto-heading" className="bg-ink text-white">
        <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <h2 id="manifesto-heading" className="text-sm font-semibold text-white/70">
              {BRAND.essence}
            </h2>
            <div className="mt-6 space-y-5">
              {BRAND.manifesto.map((line, i) => (
                <p
                  key={line}
                  className={i === BRAND.manifesto.length - 1 ? "display text-[clamp(2.25rem,5vw,4rem)]" : "display-light text-[clamp(1.35rem,2.4vw,2rem)] text-white/90"}
                >
                  {line}
                </p>
              ))}
              <p className="display text-[clamp(2.25rem,5vw,4rem)] text-[#9fb0ff]">This is considered skin.</p>
            </div>
          </div>
          <ul className="grid content-start gap-6 lg:col-span-4 lg:col-start-9">
            {BRAND.beliefs.map((b) => (
              <li key={b.title} className="border-t border-white/15 pt-5">
                <h3 className="font-semibold text-white">{b.title}</h3>
                <p className="mt-1 text-sm text-white/70">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="founder-heading" className="border-y border-line bg-paper">
        <div className="container-x grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="relative aspect-[535/582] w-full max-w-sm overflow-hidden rounded-tile lg:col-span-4">
            <Image src={FOUNDER.image} alt={`Portrait of ${FOUNDER.name}`} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 id="founder-heading" className="display text-[clamp(2rem,4vw,3.25rem)]">{FOUNDER.title}</h2>
            <div className="prose-copy mt-6 space-y-4 text-lg">
              {FOUNDER.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24" aria-labelledby="ranges-heading">
        <h2 id="ranges-heading" className="display text-[clamp(2rem,4vw,3.25rem)]">The ranges</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {RANGES.map((r) => (
            <li key={r.slug} className="flex gap-4">
              <span aria-hidden className="w-1.5 shrink-0 rounded-full" style={{ background: r.color }} />
              <div>
                <Link href={`/${r.slug}`} className="display text-2xl hover:text-cobalt">{r.name}</Link>
                <p className="mt-1 text-ink-soft">{r.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
