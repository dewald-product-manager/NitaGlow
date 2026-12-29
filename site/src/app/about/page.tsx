import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { ABOUT, BRAND, FOUNDER, SITE } from "@/data/site";
import { RangeGrid } from "@/components/range-grid";

export const metadata: Metadata = {
  title: "Our story: Nita Glow and Vivanté",
  description: "Nita Glow is a proud distributor of Vivanté cosmeceutical skincare and Vitality supplements, curated by Dr. Aniali.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* The face behind Nita Glow */}
      <section aria-labelledby="story" className="bg-[linear-gradient(125deg,#f8f3e9,#fbf9f5)] pb-[calc(var(--contour)+2rem)] md:grid md:min-h-[clamp(40rem,70vw,64rem)] md:grid-cols-[61.8%_1fr] md:pb-0">
        <div className="relative aspect-[390/360] md:aspect-auto">
          <Image
            src="/studio/portraits/owner-story.webp"
            alt="Portrait of the face behind Nita Glow"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 768px) 62vw, 100vw"
            className="photo-tone object-cover object-[50%_22%]"
          />
        </div>
        <div className="container-x pt-6 md:flex md:flex-col md:justify-center md:py-20 md:pb-[calc(var(--contour)+4rem)] md:pl-[clamp(2rem,5.5vw,5rem)]">
          <p className="eyebrow">Our story</p>
          <h1 id="story" className="display mt-3 text-[clamp(2.4rem,10vw,5.25rem)] leading-[0.95]">
            The face behind <br className="hidden md:block" />
            <em className="italic">Nita Glow.</em>
          </h1>
          <div className="mt-5 max-w-[40ch] space-y-4 text-[0.9375rem] text-ink-soft md:text-[1.0625rem]">
            <p>Everyday skincare should feel familiar, considered and personal. Nita Glow makes it easier to explore Vivanté and find the essentials that fit your routine.</p>
            <p>Based in South Africa, Nita Glow distributes Vivanté skincare and Vitality supplements. We&rsquo;re here to help you understand the range and find your favourites again when it&rsquo;s time to replenish.</p>
          </div>
          <p className="mt-5 max-w-[30ch] text-xs text-muted">Portrait concept · likeness approval before publication</p>
          <Link href="/shop" className="btn btn-primary mt-6 self-start">
            Explore the collection <ArrowIcon width={18} height={18} />
          </Link>
        </div>
      </section>

      {/* Behind Vivanté */}
      <section aria-labelledby="dr" className="contour seam-618 bg-[linear-gradient(125deg,#fbf9f5,#efe5d2)] pt-[calc(var(--contour)+1.25rem)] md:grid md:grid-cols-[38.2%_1fr] md:items-center md:pt-[calc(var(--contour)+2.75rem)]">
        <div className="relative mx-auto aspect-square w-full max-w-[34rem] md:order-2 md:mr-[4%] md:aspect-[890/979] md:max-w-[36rem]">
          <span className="niche-a absolute inset-0 overflow-hidden bg-[radial-gradient(at_70%_15%,#f8f1e4,#e9dcc4_95%)]">
            <Image src={FOUNDER.image} alt={`Portrait of ${FOUNDER.name}`} fill sizes="(min-width: 768px) 36rem, 100vw" className="object-cover object-[50%_18%]" />
          </span>
          <p className="absolute bottom-[6%] right-[8%] rounded-full bg-porcelain/85 px-3 py-1 text-[0.6875rem] text-muted backdrop-blur">Portrait concept · likeness approval before publication</p>
        </div>
        <div className="container-x pb-[calc(var(--contour)+2.5rem)] pt-7 md:order-1 md:py-24 md:pl-[max(var(--gutter),5.5vw)]">
          <p className="eyebrow">Behind Vivanté</p>
          <h2 id="dr" className="display mt-3 text-[clamp(2.6rem,10vw,4.5rem)] leading-none">
            Dr. <em className="italic">Aniali</em>
          </h2>
          <div className="mt-5 max-w-[42ch] space-y-4 text-[0.9375rem] text-ink-soft md:text-[1.0625rem]">
            {FOUNDER.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <a href={SITE.whatsapp} className="link mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold" target="_blank" rel="noopener noreferrer">
            Ask Nita Glow <ArrowIcon width={16} height={16} />
          </a>
        </div>
      </section>

      {/* About the range */}
      <section aria-labelledby="vivante" className="contour seam-382 bg-porcelain pb-16 pt-[calc(var(--contour)+2.5rem)] md:pb-24 md:pt-[calc(var(--contour)+4.5rem)]">
        <div className="container-x grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <p className="eyebrow">{BRAND.essence}</p>
            <h2 id="vivante" className="display mt-3 text-[clamp(2.1rem,8vw,3.5rem)] leading-[1.02]">
              Focused care, <br />
              <em className="italic">with fewer products.</em>
            </h2>
            <p className="mt-5 max-w-[44ch] text-lg text-ink">{ABOUT.intro}</p>
            <div className="mt-4 max-w-[60ch] space-y-4 text-ink-soft">
              {ABOUT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="grid content-start gap-6 md:pt-14">
            {BRAND.beliefs.map((b) => (
              <li key={b.title} className="border-t border-ink/10 pt-5">
                <h3 className="display text-xl">{b.title}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-x mt-16 md:mt-24">
          <h2 className="display text-[clamp(1.9rem,6vw,2.75rem)] leading-tight">
            The <em className="italic">ranges</em>
          </h2>
          <RangeGrid className="mt-8" />
        </div>
      </section>
    </>
  );
}
