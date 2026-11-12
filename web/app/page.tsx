import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { CtaBand } from '@/components/CtaBand';
import { Distance } from '@/components/Distance';
import { Icon } from '@/components/Icon';
import { Pipeline } from '@/components/Pipeline';
import { HeroFilm, SoundToggle } from '@/components/HeroFilm';
import { NextUp } from '@/components/NextUp';
import { PartnerMarquee } from "@/components/Partners";
import { PressList } from '@/components/Press';
import { Team } from '@/components/Team';
import { asset } from '@/lib/site';

export const metadata: Metadata = {
  title: "Oribi | Proven in Namibia, built for the next problem",
  description: "Oribi is a collective of investors and operators that builds local food production and processing to replace imports. The Okahandja farm is the proof; potato processing is in development.",
};

export default function Page() {
  return (
    <>
      <section className="hero">
        <HeroFilm />
        <SoundToggle />
        <div className="wrap hero-inner">
          <div className="eyebrow reveal">Namibia · Okahandja · Southern Africa</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Proven in Namibia.<br /><em>Built for the next problem.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Oribi is a collective of investors and operators. We look for food that Namibia imports at a cost it should not have to carry, then build and run the local production or processing that replaces it, with whichever technology does the job best.</p>
          <div className="hero-actions reveal" style={{ "--d": ".24s" }}><Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about a project <Arrow /></Link> <a className="btn btn-ghost" href="#proof">See the proof</a></div>
        </div>
        <div className="scroll-cue" aria-hidden="true">Scroll to explore</div>
      </section>
      <section className="partners" aria-labelledby="partners-h">
        <div className="wrap">
          <div className="sec-label reveal">Where to find us</div>
          <div className="p-head">
            <h2 className="reveal" id="partners-h">On the shelves of <em>Namibia's retailers and wholesalers.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Oribi lettuce and herbs are stocked by some of the best-known names in Namibian food retail and wholesale. That shelf space is earned on quality and consistency, week after week.</p>
          </div>
          <PartnerMarquee />
        </div>
      </section>
      <section className="section sky-fade" id="proof">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> The proof</div>
          <div className="p-head">
            <h2 className="reveal">An import gap, <em>closed on the ground.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Most of Namibia's lettuce and herbs came by road from South Africa. Since late 2023, the Okahandja farm has supplied Namibian retailers from 70 km outside Windhoek, at shelf prices the imports have had to follow.</p>
          </div>
          <div className="proof-panel">
            <figure className="pp-img reveal-img"><img src={asset("/assets/img/aerial-2026.webp")} srcSet={`${asset("/assets/img/aerial-2026-900.webp")} 1200w, ${asset("/assets/img/aerial-2026.webp")} 1600w`} sizes="(max-width: 860px) 100vw, 60vw" alt="The Okahandja farm from the air: aquaponic greenhouse, net house, water storage under net, packhouse and solar field" loading="lazy" decoding="async" /></figure>
            <div className="pp-nums">
              <div className="item reveal"><div className="num"><span data-count="9800" data-format="group">9,800</span><small>m²</small></div><div className="cap">under cover: a 5,000 m² aquaponic greenhouse and a 4,800 m² herb net house</div></div>
              <div className="item reveal" style={{ "--d": ".06s" }}><div className="num"><span data-count="12000" data-format="group">12,000</span><small>+</small></div><div className="cap">lettuce plants planted out every week, as capacity</div></div>
              <div className="item reveal" style={{ "--d": ".12s" }}><div className="num"><span className="pre">Up to</span><span data-count="90">90</span><small>%</small></div><div className="cap">less water than field farming</div></div>
              <div className="item reveal" style={{ "--d": ".18s" }}><div className="num"><span data-count="30">30</span>–<span data-count="50">50</span><small>%</small></div><div className="cap">estimated fall in fancy lettuce prices since late 2023 (Oribi estimate)</div></div>
            </div>
          </div>
          <div className="split wide-l" style={{ marginTop: "clamp(40px,6vw,72px)" }}>
            <div>
              <p className="lead reveal">Every kilometre on the road adds cost, and every day in transit is a day of shelf life lost. One of the largest aquaponics facilities in Africa now grows lettuce and herbs a short drive from the shelf.</p>
              <Link className="btn btn-line reveal" href="/flagship">See the Okahandja farm <Arrow /></Link>
            </div>
            <Distance />
          </div>
        </div>
      </section>
      <section className="section navy" id="next">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> What is next</div>
          <div className="p-head">
            <h2 className="reveal">The same method, <em>applied to the next gap.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>The Okahandja farm closed one import gap. The next one is in processing: a product Namibia buys entirely from outside the country.</p>
          </div>
          <article className="next-feature reveal">
            <div className="nf-body">
              <span className="nf-chip"><i aria-hidden="true" />Next project · In development</span>
              <h3>Potato processing, Namibia</h3>
              <p>Namibia imports all of its frozen French fries. Oribi is developing a processing plant to make them locally, supplied increasingly by Namibian growers. We are now speaking to strategic and financial investors.</p>
              <ul className="nf-ticks">
                <li>Feasibility work complete</li>
                <li>Financial model complete</li>
                <li>Detail shared under a non-disclosure agreement</li>
              </ul>
              <div className="nf-actions">
                <Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about this project <Arrow /></Link>
                <Link className="btn btn-ghost" href="/projects#potato">See the project</Link>
              </div>
            </div>
            <div className="nf-stat" aria-label="About 4,800 tonnes of frozen fries imported a year">
              <span className="nf-k">Imported today</span>
              <span className="nf-v"><span data-count="4800" data-format="group">4,800</span><small>t</small></span>
              <span className="nf-l">of frozen French fries a year, all of them from outside Namibia</span>
              <span className="nf-bar" aria-hidden="true"><i /></span>
              <span className="nf-scale" aria-hidden="true"><span>Made locally: 0%</span><span>Imported: 100%</span></span>
              <span className="src">Oribi estimate based on Namibian Agronomic Board data, 2023/24</span>
            </div>
          </article>
          <div className="ladder-head reveal">
            <span className="k">Where each project stands</span>
            <span className="lh-note">Six stages, from a sized import gap to a plant supplying customers</span>
          </div>
          <Pipeline />
          <p className="reveal" style={{ marginTop: "clamp(28px,4vw,44px)" }}><Link className="clink" href="/projects"><span>All projects, and where each one stands</span><Arrow /></Link></p>
        </div>
      </section>
      <section className="section tint" id="partners-wanted">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> Who we want to hear from</div>
          <div className="p-head">
            <h2 className="reveal">Four ways <em>to work with us.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Every project needs capital, people who can run it, growers who can supply it and buyers who will take what it makes.</p>
          </div>
          <div className="who-cards rail">
            <article className="who-card reveal"><span className="ico-chip"><Icon name="chart" /></span><h3>Investors</h3><p><b>We bring</b> an operating farm you can inspect and a pipeline built on import gaps that have been sized.</p><p><b>We look for</b> strategic and financial investors for the projects in development.</p><Link className="clink" href="/contact?as=investor#enquiry"><span>Start a conversation</span><Arrow /></Link></article>
            <article className="who-card reveal" style={{ "--d": ".06s" }}><span className="ico-chip"><Icon name="globe" /></span><h3>Development finance institutions</h3><p><b>We bring</b> projects that replace imports, create local jobs and buy from local growers.</p><p><b>We look for</b> development finance partners for projects in development.</p><Link className="clink" href="/contact?as=development-finance#enquiry"><span>Start a conversation</span><Arrow /></Link></article>
            <article className="who-card reveal" style={{ "--d": ".12s" }}><span className="ico-chip"><Icon name="sprout" /></span><h3>Operators and growers</h3><p><b>We bring</b> a structured project and a route to market around your crop or your skills.</p><p><b>We look for</b> growers who can supply the next projects, and operators who can run them.</p><Link className="clink" href="/contact?as=grower#enquiry"><span>Start a conversation</span><Arrow /></Link></article>
            <article className="who-card reveal" style={{ "--d": ".18s" }}><span className="ico-chip"><Icon name="store" /></span><h3>Off-takers</h3><p><b>We bring</b> local supply on a shorter road, with fresher product and steadier availability.</p><p><b>We look for</b> retailers, wholesalers and processors who will buy what our projects make.</p><Link className="clink" href="/contact?as=off-taker#enquiry"><span>Start a conversation</span><Arrow /></Link></article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-label reveal"><b>04</b> The people</div>
          <div className="p-head">
            <h2 className="reveal">A collective of <em>investors and operators.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Finance, structuring, energy and growing, brought together in Agtech Management Trust, the management collective behind Oribi.</p>
          </div>
          <Team bios={false} />
          <p className="reveal" style={{ marginTop: "clamp(28px,4vw,44px)" }}><Link className="clink" href="/about"><span>Who we are and how we work</span><Arrow /></Link></p>
        </div>
      </section>
      <section className="section tint" id="press">
        <div className="wrap">
          <div className="sec-label reveal"><b>05</b> In the press</div>
          <div className="p-head">
            <h2 className="reveal">What the trade has <em>written about us.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Independent coverage of the farm and of the plans for the next projects, from the horticulture and farming press.</p>
          </div>
          <PressList cols={4} />
          <p className="reveal" style={{ marginTop: "28px" }}><Link className="clink" href="/resources"><span>All coverage, plus our own articles</span><Arrow /></Link></p>
        </div>
      </section>
      <CtaBand label="Start here" title={<>Have a project, or the means to build one? <em>Talk to us.</em></>} secondary={{ href: "/projects", label: "See the projects" }}>
        Participation is discussed privately, one conversation at a time. Tell us who you are and what you are looking at, and a member of the Oribi team will reply personally.
      </CtaBand>
      <NextUp href="/about" title="Who we are, and how we work" />
    </>
  );
}
