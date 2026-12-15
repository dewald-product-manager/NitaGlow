import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { CtaBand } from '@/components/CtaBand';
import { Distance } from '@/components/Distance';
import { NextEditorial } from '@/components/NextEditorial';
import { FilmToggle, HeroFilm, SoundToggle } from '@/components/HeroFilm';
import { NextUp } from '@/components/NextUp';
import { ShelvesSpread } from "@/components/Partners";
import { WorkWithUs } from '@/components/WorkWithUs';
import { PeopleSpread } from '@/components/PeopleSpread';
import { PressList } from '@/components/PressList';
import { HeroInside, ORIBI_FIG } from '@/components/HeroInside';
import { HChip } from '@/components/HChip';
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
      <section className="hero hero-ed">
        <HeroFilm />
        <div className="hero-ctl"><FilmToggle /><SoundToggle /></div>
        <div className="wrap hero-inner">
          <aside className="hero-side" aria-hidden="true">
            <div className="hsd-cue"><span className="hsd-line" /><span className="hsd-txt">Scroll to explore</span><span className="hsd-bar" /></div>
          </aside>
          <div className="hero-copy">
            <div className="eyebrow reveal">Namibia · Okahandja · Southern Africa</div>
            <h1 className="reveal" style={{ "--d": ".08s" }}><span>Replacing Namibia&apos;s</span> <span>food imports with</span> <span>locally built, locally</span> <span>run businesses.</span></h1>
            <i className="hero-rule reveal" style={{ "--d": ".12s" }} aria-hidden="true" />
            <p className="lede reveal" style={{ "--d": ".16s" }}>Oribi Namibia is an import-substitution and agribusiness investment platform: we identify food Namibia imports, then structure, build and run local production or processing to replace it.<span className="ph-hide"> The Okahandja farm is our operating proof point; potato processing and fish-feed production are in development.</span></p>
            <div className="hero-actions reveal" style={{ "--d": ".24s" }}><Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about a project <Arrow /></Link> <a className="btn btn-ghost" href="#proof">See the proof</a></div>
          </div>
          <figure className="hero-oribi" aria-hidden="true">
            <img src={asset('/assets/img/oribi-engraving.webp')} srcSet={`${asset('/assets/img/oribi-engraving-900.webp')} 900w, ${asset('/assets/img/oribi-engraving.webp')} 2000w`} sizes="34vw" alt="" width={2000} height={2763} loading="lazy" decoding="async" />
          </figure>
          <HeroInside title="Inside the project" fig={ORIBI_FIG} items={[
            { href: '#proof', title: 'Import substitution', note: 'Turning import dependence into local production' },
            { href: '#farm', title: 'The Okahandja farm', note: 'Our operating proof point' },
            { href: '#next', title: "What's next", note: 'Potato processing and fish-feed production' },
          ]} />
        </div>
        <div className="scroll-cue" aria-hidden="true">Scroll to explore</div>
      </section>
      <section className="section sky-fade has-wash" id="proof">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> The proof</div>
          <div className="p-head">
            <h2 className="reveal">An import gap, <em>closed on the ground.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Most of Namibia's lettuce and herbs came by road from South Africa. Since late 2023, the Okahandja farm has supplied Namibian retailers from 70 km outside Windhoek, at shelf prices the imports have had to follow.</p>
          </div>
          <StoryPanels label="The proof, in three figures" items={[
            { img: '/assets/img/tilapia-school.webp', alt: 'Red tilapia, the nutrient base of the aquaponic system', k: 'Lettuce plants a week', fig: <>12,000+</>, text: 'At full capacity, fed by the nutrient-rich water from our fish.' },
            { img: '/assets/img/cos-roots.webp', alt: 'Cos lettuce lifted from the raft, white roots grown in water', k: 'Less water than field farming', fig: <><small>Up to</small> 90%</>, text: 'Our controlled growing systems recirculate water and keep it in use.' },
            { img: '/assets/img/herbs-shelf.webp', alt: 'Packed herbs kept chilled for the journey to store shelves', k: 'Lower prices', fig: <>30–50%</>, text: 'Estimated fall in fancy lettuce prices since late 2023.', note: 'Oribi estimate' },
          ]} />
          <div className="pcar" data-pcar>
            <div className="pc-pin">
              <div className="pc-track" data-deck="" data-deck-label="Proof points">
              <article className="pc-card on" data-i="0">
                <figure className="pc-img"><img src={asset("/assets/img/beds-wide-900.webp")} srcSet={`${asset("/assets/img/beds-wide-900.webp")} 1200w, ${asset("/assets/img/beds-wide.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 40vw" alt="Rows of lettuce growing in recirculating water at the Okahandja farm" loading="eager" decoding="async" /><figcaption>Grown in recirculating water</figcaption></figure>
                <div className="pc-body item on">
                <span className="pp-k"><i>01</i> <span className="pp-kw">The proof</span><span className="pp-kp" aria-hidden="true">Growing area</span></span>
                <div className="pp-top">
                  <h3 className="pp-h">An import gap, <em>closed on the ground.</em></h3>
                  <p className="pp-d">Most of Namibia&apos;s lettuce and herbs came by road from South Africa. Since late 2023, the Okahandja farm has supplied Namibian retailers from 70 km outside Windhoek, at shelf prices the imports have had to follow.</p>
                </div>
                <div className="pp-body">
                  <span className="pp-sub">Growing area</span>
                  <div className="pp-row"><div className="num"><span data-count="9800" data-format="group">9,800</span><small>m²</small></div><img className="pp-art" src={asset("/assets/img/art-cabbage.webp")} alt="" loading="lazy" decoding="async" /></div>
                  <div className="cap">under cover: a 5,000 m² aquaponic greenhouse and a 4,800 m² herb net house</div>
                  <div className="pp-viz split" aria-hidden="true"><i style={{ "--w": "51%" }}><em>Greenhouse</em></i><i style={{ "--w": "49%" }}><em>Net house</em></i></div>
                </div>
                </div>
              </article>
              <article className="pc-card" data-i="1">
                <figure className="pc-img"><img src={asset("/assets/img/tilapia-school-900.webp")} srcSet={`${asset("/assets/img/tilapia-school-900.webp")} 1200w, ${asset("/assets/img/tilapia-school.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 40vw" alt="Red tilapia, the nutrient base of the aquaponic system" loading="lazy" decoding="async" /><figcaption>Fish provide nutrients for the plants</figcaption></figure>
                <div className="pc-body item">
                <span className="pp-k"><i>02</i> Weekly output</span>
                <div className="pp-top">
                  <h3 className="pp-h">A productive cycle <em>at full capacity.</em></h3>
                  <p className="pp-d">Our fish generate nutrient-rich water that feeds the lettuce plants, allowing us to grow 12,000+ plants per week at full capacity.</p>
                </div>
                <div className="pp-body">
                  <div className="pp-row"><div className="num"><span data-count="12000" data-format="group">12,000</span><small>+</small></div><img className="pp-art" src={asset("/assets/img/art-fish.webp")} alt="" loading="lazy" decoding="async" /></div>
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
                  <div className="pp-row"><div className="pp-viz bars" aria-hidden="true"><span><em>Field farming</em><i style={{ "--w": "100%" }} /><b>100</b></span><span className="us"><em>Oribi, at the full saving</em><i style={{ "--w": "10%" }} /><b>10</b></span></div><img className="pp-art" src={asset("/assets/img/art-lettuce-leaf.webp")} alt="" loading="lazy" decoding="async" /></div>
                </div>
                </div>
              </article>
              <article className="pc-card" data-i="3">
                <figure className="pc-img"><img src={asset("/assets/img/herbs-shelf-900.webp")} srcSet={`${asset("/assets/img/herbs-shelf-900.webp")} 1200w, ${asset("/assets/img/herbs-shelf.webp")} 1620w`} sizes="(max-width: 860px) 100vw, 40vw" alt="Packed herbs kept chilled for the journey to store shelves" loading="lazy" decoding="async" /><figcaption>Kept cold to the shelf</figcaption></figure>
                <div className="pc-body item">
                <span className="pp-k"><i>04</i> Shelf price</span>
                <div className="pp-top">
                  <h3 className="pp-h">Fancy lettuce prices <em>fall <span data-count="30">30</span>–<span data-count="50">50</span>%.</em></h3>
                  <p className="pp-d">Estimated fall in fancy lettuce prices since late 2023 (Oribi estimate).</p>
                </div>
                <div className="pp-body">
                  <span className="pp-sub">Estimated price change</span>
                  <div className="pp-row"><div className="num"><span data-count="30">30</span>–<span data-count="50">50</span><small>%</small></div><img className="pp-art" src={asset("/assets/img/art-parsley.webp")} alt="" loading="lazy" decoding="async" /></div>
                  <div className="pp-viz range" aria-hidden="true"><i /><em style={{ "--x": "0%" }}>0%</em><em style={{ "--x": "30%" }}>30%</em><em style={{ "--x": "50%" }}>50%</em><em style={{ "--x": "100%" }}>100%</em></div>
                </div>
                </div>
              </article>
              </div>
              <div className="pc-rail" aria-hidden="true"><span className="pc-n"><b>01</b> / 04</span><span className="pc-bar"><i /></span></div>
            </div>
          </div>
          <div className="sec-next-wrap"><a className="sec-next" href="#farm" aria-label="Skip to the next section"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 5v13.5M6.5 13 12 18.5 17.5 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a></div>
          <div className="dist-ed" id="farm">
            <Distance>
              <p className="lead">Every kilometre on the road adds cost, and every day in transit is a day of shelf life lost. One of the largest aquaponics facilities in Africa now grows lettuce and herbs a short drive from the shelf.</p>
              <Link className="btn btn-primary" href="/flagship">See the Okahandja farm <Arrow /></Link>
            </Distance>
          </div>
        </div>
      </section>
      <section className="section next-light" id="next">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> What is next</div>
          <div className="p-head">
            <h2 className="reveal">The same <HChip src="/assets/img/greenhouse-rows-900.webp" cap="Raft beds of green and red lettuce, under the shade roof" /> method, <em>applied to the next <HChip src="/assets/img/potato-hydroponic-900.webp" cap="Potatoes grown hydroponically, tubers forming on the roots" /> gap.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>The Okahandja farm closed one import gap. The next one is in processing: a product Namibia buys entirely from outside the country.</p>
          </div>
          <ProjectPosters />
          <NextEditorial />
          <p className="reveal" style={{ marginTop: "clamp(28px,4vw,44px)" }}><Link className="clink" href="/projects"><span>All projects, and where each one stands</span><Arrow /></Link></p>
        </div>
      </section>
      <ShelvesSpread />
      <WorkWithUs />
      <PeopleSpread num="04" id="people" foot={<p>The farm is run day to day by its General Manager.<Link className="fn-link" href="/contact"><span>Contact details</span><span className="fn-arrow"><Arrow /></span></Link></p>} />
      <section className="section tint press-sec" id="press">
        <div className="wrap">
          <div className="sec-label reveal"><b>05</b> In the press</div>
          <div className="p-head">
            <h2 className="reveal">What the trade has <em>written about us.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Independent coverage of the farm and of the plans for the next projects, from the horticulture and farming press.</p>
          </div>
          <PressList />
          <p className="reveal" style={{ marginTop: "28px" }}><Link className="clink" href="/resources"><span>All coverage, plus our own articles</span><Arrow /></Link></p>
        </div>
      </section>
      <CtaBand image="team-hairnets.webp" label="Start here" title={<>Have a project, or the means to build one? <em>Talk to us.</em></>} secondary={{ href: "/projects", label: "See the projects" }}>
        Participation is discussed privately, one conversation at a time. Tell us who you are and what you are looking at, and a member of the Oribi team will reply personally.
      </CtaBand>
      <NextUp href="/about" title="Who we are, and how we work" />
    </>
  );
}
