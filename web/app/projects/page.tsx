import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { HeroArt, heroFig } from '@/components/HeroArt';
import { HeroInside } from '@/components/HeroInside';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { NextUp } from '@/components/NextUp';
import { Pipeline } from '@/components/Pipeline';
import { PortfolioTimeline } from '@/components/PortfolioTimeline';
import { HChip } from '@/components/HChip';
import { asset } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/projects',
  title: 'Projects: the Okahandja farm and the pipeline | Oribi',
  description: 'Every Oribi project starts with an import gap that has been sized. The Okahandja farm is operating; potato processing and fish feed production are in development. See the milestones and dates for each project.',
});

export default function Page() {
  return (
    <>
      <section className="page-hero hero-ed">
        <HeroArt animal="buffalo" />
        <div className="wrap">
          <div className="eyebrow reveal">Projects</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>One method, <em>gap by gap.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Every Oribi project starts with an import gap that has been sized. We build the case, put supply, offtake and funding in place, then build and operate. Each project has its own timeline, so you can see exactly where it stands.</p>
          <div className="hero-actions reveal" style={{ "--d": ".24s" }}><a className="btn btn-primary" href="#pipeline">See the pipeline <Arrow /></a> <Link className="btn btn-ghost" href="/flagship">The Okahandja farm</Link></div>
        </div>
        <HeroInside className="page-inside" title="On this page" fig={heroFig("buffalo")} items={[
          { href: '#pipeline', title: 'The pipeline', note: 'Where each project stands' },
          { href: '#projects', title: 'The projects', note: 'One operating, two in development' },
        ]} />
      </section>

      <section className="section" id="pipeline">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> The pipeline</div>
          <div className="p-head">
            <h2 className="reveal">Where each project <em>stands.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Choose a project to see its milestones, from funding to operation. A project is listed once real work exists behind it.</p>
          </div>
          <Pipeline />
        </div>
      </section>

      <section className="section tint" id="projects">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> The projects</div>
          <h2 className="reveal" style={{ maxWidth: "20ch" }}>One operating, <HChip src="/assets/img/beds-wide-900.webp" cap="Rows of lettuce growing in recirculating water at the Okahandja farm" /> <em>two in development.</em></h2>
          <PortfolioTimeline />
          <div className="proj-cards pj-rows" data-deck="" data-deck-label="The projects">
            <article className="proj-card reveal" id="okahandja">
              <figure className="pj-img pj-tri">
                <img src={asset("/assets/img/hero-still-960.webp")} srcSet={`${asset("/assets/img/hero-still-960.webp")} 960w, ${asset("/assets/img/hero-still.webp")} 1920w`} sizes="(max-width: 860px) 66vw, 34vw" alt="The Okahandja farm from the air: greenhouse bays, the herb net house and the bushveld around them" loading="lazy" decoding="async" />
                <img src={asset("/assets/img/greenhouse-rows-900.webp")} sizes="(max-width: 860px) 34vw, 17vw" alt="Rows of lettuce inside the aquaponic greenhouse" loading="lazy" decoding="async" />
                <img src={asset("/assets/img/oribi-pillow-packs-900.webp")} sizes="(max-width: 860px) 34vw, 17vw" alt="Oribi mixed leaf, cos, spinach and butter lettuce in branded pillow packs" loading="lazy" decoding="async" />
              </figure>
              <div className="pj-body">
                <span className="pj-stage on"><i aria-hidden="true" />Operating since 2023</span>
                <h3>The Okahandja farm</h3>
                <p>An aquaponic greenhouse and a soil-based herb net house outside Okahandja, 9,800 m² under cover and one of the largest aquaponics facilities in Africa. It supplies lettuce and herbs to Namibian retailers all year, on off-grid solar.</p>
                <div className="pj-links">
                  <Link className="clink" href="/flagship"><span>The farm</span><Arrow /></Link>
                  <Link className="clink" href="/produce"><span>What it grows</span><Arrow /></Link>
                  <Link className="clink" href="/supply"><span>For buyers</span><Arrow /></Link>
                </div>
              </div>
            </article>
            <article className="proj-card dev reveal" id="potato" style={{ "--d": ".08s" }}>
              <figure className="pj-img"><img src={asset("/assets/img/potato-hydroponic-900.webp")} srcSet={`${asset("/assets/img/potato-hydroponic-900.webp")} 900w, ${asset("/assets/img/potato-hydroponic.webp")} 1448w`} sizes="(max-width: 860px) 100vw, 50vw" alt="Potato tubers forming on the hanging roots of plants grown hydroponically" loading="lazy" decoding="async" /></figure>
              <div className="pj-body">
                <span className="pj-stage"><i aria-hidden="true" />In development</span>
                <h3>Potato processing, Namibia</h3>
                <p>Namibia imports all of its frozen French fries, about 4,800 tonnes a year. Oribi is developing a processing plant to make them locally, supplied increasingly by Namibian growers. The feasibility work and financial model are complete, and we are working with the regulator, growers, equipment suppliers and funders. We are now speaking to strategic and financial investors. Detail is shared under a non-disclosure agreement.</p>
                <p className="pj-src">Import figure: Oribi estimate based on Namibian Agronomic Board data, 2023/24.</p>
                <div className="pj-links">
                  <Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about this project <Arrow /></Link>
                </div>
              </div>
            </article>
            <article className="proj-card dev wide reveal" id="fish" style={{ "--d": ".16s" }}>
              <figure className="pj-img"><img src={asset("/assets/img/fish-feed-pellets-900.webp")} srcSet={`${asset("/assets/img/fish-feed-pellets-900.webp")} 900w, ${asset("/assets/img/fish-feed-pellets.webp")} 1800w`} sizes="(max-width: 860px) 100vw, 40vw" alt="Brown cylindrical pellets filling an open woven sack" style={{ objectPosition: "50% 50%" }} loading="lazy" decoding="async" /></figure>
              <div className="pj-body">
                <span className="pj-stage"><i aria-hidden="true" />In development</span>
                <h3>Fish feed production</h3>
                <p>Feasibility is complete. The project is in development and we are looking for technical industry partners. Funding is targeted for 2028/2029.</p>
                <div className="pj-links">
                  <Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about this project <Arrow /></Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <NextUp href="/flagship" title="The Okahandja farm: the proof, in detail" />
    </>
  );
}
