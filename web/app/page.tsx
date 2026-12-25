import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { CtaBand } from '@/components/CtaBand';
import { Distance } from '@/components/Distance';
import { NextEditorial } from '@/components/NextEditorial';
import { HomeHero } from '@/components/HomeHero';
import { NextUp } from '@/components/NextUp';
import { ShelvesSpread } from "@/components/Partners";
import { SliderRail } from "@/components/SliderRail";
import { WorkWithUs } from '@/components/WorkWithUs';
import { ProjectPosters } from '@/components/mobile/ProjectPosters';
import { StoryPanels } from '@/components/mobile/StoryPanels';
import { asset } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/',
  title: 'Oribi | Import substitution in Namibia and Southern Africa',
  description: 'A collective of investors and operators replacing food imports with local production in Namibia, and building the next projects across Southern Africa. One farm operating since 2023, two projects in development.',
});

export default function Page() {
  return (
    <>
      <HomeHero
        label="Namibia · Okahandja · Southern Africa"
        title={<>Replacing Namibia’s food imports with locally built, locally run businesses.</>}
        lede="Oribi Namibia is an import-substitution and agribusiness investment platform: we identify food Namibia imports, then structure, build and run local production or processing to replace it."
        actions={<><Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about a project <Arrow /></Link> <a className="btn btn-ghost" href="#proof">See the proof</a></>}
      />
      <section className="section sky-fade has-wash" id="proof">
        <div className="wrap">
          <div className="pcar" data-pcar>
            <div className="pc-pin">
              <div className="sec-label reveal">The proof</div>
              <div className="p-head">
                <h2 className="reveal">An import gap, <em>closed on the ground.</em></h2>
                <p className="reveal" style={{ "--d": ".08s" }}>Most of Namibia’s lettuce and herbs came by road from South Africa. Since late 2023, the Okahandja farm has supplied Namibian retailers from 70 km outside Windhoek, at shelf prices the imports have had to follow.</p>
              </div>
              <div className="pc-track" data-deck="" data-deck-label="Proof points">
              <article className="pc-card on" data-i="0">
                <figure className="pc-img"><img src={asset("/assets/img/beds-wide-900.webp")} srcSet={`${asset("/assets/img/beds-wide-900.webp")} 1200w, ${asset("/assets/img/beds-wide.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 40vw" alt="Rows of lettuce growing in recirculating water at the Okahandja farm" loading="eager" decoding="async" /><figcaption>Grown in recirculating water</figcaption></figure>
                <div className="pc-body item on">
                <span className="pp-k"><i>01</i> The farm</span>
                <div className="pp-top">
                  <h3 className="pp-h">One of the largest commercial aquaponics facilities <em>in Africa.</em></h3>
                  <p className="pp-d">A 5,000 m² aquaponic greenhouse and a 4,500 m² herb net house.</p>
                </div>
                <div className="pp-body">
                  <span className="pp-sub">Growing area</span>
                  <div className="pp-row"><div className="num"><span data-count="9500" data-format="group">9,500</span><small>m²</small></div></div>
                  <div className="cap">under cover</div>
                  <div className="pp-viz split" aria-hidden="true"><i style={{ "--w": "53%" }}><em>Greenhouse</em></i><i style={{ "--w": "47%" }}><em>Net house</em></i></div>
                </div>
                </div>
              </article>
              <article className="pc-card" data-i="1">
                <figure className="pc-img"><img src={asset("/assets/img/tilapia-school-900.webp")} srcSet={`${asset("/assets/img/tilapia-school-900.webp")} 1200w, ${asset("/assets/img/tilapia-school.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 40vw" alt="Red tilapia, the nutrient base of the aquaponic system" loading="lazy" decoding="async" /><figcaption>Fish provide the nutrient base</figcaption></figure>
                <div className="pc-body item">
                <span className="pp-k"><i>02</i> Capacity</span>
                <div className="pp-top">
                  <h3 className="pp-h">A productive cycle <em>at full capacity.</em></h3>
                  <p className="pp-d">Fish provide the nutrient base. We measure the water, add precisely what each crop stage needs, and recirculate it. The plants clean the water for the fish.</p>
                </div>
                <div className="pp-body">
                  <div className="pp-row"><div className="num"><span data-count="12000" data-format="group">12,000</span>+</div></div>
                  <div className="cap">lettuce plants a week at full capacity</div>
                  <div className="pp-viz dots" aria-hidden="true">{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ "--k": i }} />)}<em>Each dot is 250 plants</em></div>
                </div>
                </div>
              </article>
              <article className="pc-card" data-i="2">
                <figure className="pc-img"><img src={asset("/assets/img/harvest-crates-900.webp")} srcSet={`${asset("/assets/img/harvest-crates-900.webp")} 1200w, ${asset("/assets/img/harvest-crates.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 40vw" alt="Crates of freshly cut lettuce at the farm packhouse" loading="lazy" decoding="async" /><figcaption>Harvested and packed at the farm</figcaption></figure>
                <div className="pc-body item">
                <span className="pp-k"><i>03</i> Water</span>
                <div className="pp-top">
                  <h3 className="pp-h">Up to <span className="pp-big"><span data-count="90">90</span>%</span><br /><em>less water</em> than field farming.</h3>
                  <p className="pp-d">Our controlled growing systems recirculate water and keep it in use, cutting water demand by up to 90% compared to traditional field farming.</p>
                </div>
                <div className="pp-body">
                  <span className="pp-sub">Water use</span>
                  <div className="pp-row"><div className="pp-viz bars" aria-hidden="true"><span><em>Field farming</em><i style={{ "--w": "100%" }} /><b>100</b></span><span className="us"><em>Oribi, at the full saving</em><i style={{ "--w": "10%" }} /><b>10</b></span></div></div>
                </div>
                </div>
              </article>
              <article className="pc-card" data-i="3">
                <figure className="pc-img"><img src={asset("/assets/img/herbs-shelf-900.webp")} srcSet={`${asset("/assets/img/herbs-shelf-900.webp")} 1200w, ${asset("/assets/img/herbs-shelf.webp")} 1620w`} sizes="(max-width: 860px) 100vw, 40vw" alt="Packed herbs kept chilled for the journey to store shelves" loading="lazy" decoding="async" /><figcaption>Kept cold to the shelf</figcaption></figure>
                <div className="pc-body item">
                <span className="pp-k"><i>04</i> Shelf price</span>
                <div className="pp-top">
                  <h3 className="pp-h">Fancy lettuce an estimated <em><span data-count="30">30</span>–<span data-count="50">50</span>% cheaper</em> since late 2023.</h3>
                  <p className="pp-d">Oribi’s estimate of the market price. Quality rose as the price fell.</p>
                </div>
                <div className="pp-body">
                  <span className="pp-sub">Estimated price change</span>
                  <div className="pp-row"><div className="num"><span data-count="30">30</span>–<span data-count="50">50</span>%</div></div>
                  <div className="pp-viz range" aria-hidden="true"><i /><em style={{ "--x": "0%" }}>0%</em><em style={{ "--x": "30%" }}>30%</em><em style={{ "--x": "50%" }}>50%</em><em style={{ "--x": "100%" }}>100%</em></div>
                </div>
                </div>
              </article>
              </div>
              <SliderRail total={4} />
            </div>
          </div>
          <StoryPanels label="The proof, in three figures" items={[
            { img: '/assets/img/tilapia-school.webp', alt: 'Red tilapia, the nutrient base of the aquaponic system', k: 'Lettuce plants a week, at capacity', fig: <>12,000+</>, text: 'Fish provide the nutrient base. We measure the water and add precisely what each crop stage needs.' },
            { img: '/assets/img/cos-roots.webp', alt: 'Cos lettuce lifted from the raft, white roots grown in water', k: 'Less water than field farming', fig: <><small>Up to</small> 90%</>, text: 'Our controlled growing systems recirculate water and keep it in use.' },
            { img: '/assets/img/herbs-shelf.webp', alt: 'Packed herbs kept chilled for the journey to store shelves', k: 'Lower prices', fig: <>30–50%</>, text: 'Fancy lettuce, an estimated 30–50% cheaper since late 2023.', note: 'Oribi estimate' },
          ]} />
          <div className="dist-ed" id="farm">
            <Distance>
              <p className="lead">Every kilometre on the road adds cost, and every day in transit is a day of shelf life lost. The Okahandja farm now grows lettuce and herbs a short drive from the shelf.</p>
              <Link className="btn btn-primary" href="/flagship">See the Okahandja farm <Arrow /></Link>
            </Distance>
          </div>
        </div>
      </section>
      <section className="section next-light" id="next">
        <div className="wrap">
          <div className="sec-label reveal">What is next</div>
          <div className="p-head">
            <h2 className="reveal">The same method, <em>applied to the next gap.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>The Okahandja farm closed one import gap. The next one is in processing: a product Namibia buys entirely from outside the country.</p>
          </div>
          <ProjectPosters />
          <NextEditorial />
          <p className="reveal" style={{ marginTop: "clamp(28px,4vw,44px)" }}><Link className="clink" href="/projects"><span>All projects, and where each one stands</span><Arrow /></Link></p>
        </div>
      </section>
      <ShelvesSpread />
      <WorkWithUs />
      <CtaBand image="team-hairnets.webp" label="Start here" title={<>Have a project, or the means to build one? <em>Talk to us.</em></>} secondary={{ href: "/projects", label: "See the projects" }}>
        Participation is discussed privately, one conversation at a time. Tell us who you are and what you are looking at, and a member of the Oribi team will reply personally.
      </CtaBand>
      <NextUp href="/about" title="Who we are, and how we work" />
    </>
  );
}
