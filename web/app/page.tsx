import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { CtaBand } from '@/components/CtaBand';
import { Distance } from '@/components/Distance';
import { Globe } from '@/components/Globe';
import { Icon } from '@/components/Icon';
import { NextRoadmap } from '@/components/NextRoadmap';
import { FilmToggle, HeroFilm, SoundToggle } from '@/components/HeroFilm';
import { NextUp } from '@/components/NextUp';
import { PartnerMarquee } from "@/components/Partners";
import { Newspaper } from '@/components/Newspaper';
import { TeamReveal } from '@/components/TeamReveal';
import { asset, siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Oribi Namibia | Import Substitution & Agribusiness Investment Platform',
  description:
    'We identify what Namibia imports and build local production to replace it. One operating farm, two projects in development. Strategic investors and partners invited.',
  keywords: [
    'import substitution Namibia',
    'Namibia agribusiness investment',
    'local food production Namibia',
    'commercial greenhouse Namibia',
  ],
  alternates: { canonical: asset('/') },
  openGraph: {
    type: 'website',
    siteName: 'Oribi Namibia',
    title: 'Oribi Namibia | Import Substitution & Agribusiness Investment Platform',
    description:
      'We identify what Namibia imports and build local production to replace it. One operating farm, two projects in development. Strategic investors and partners invited.',
    url: asset('/'),
    images: [asset('/assets/img/farm-illustration-og.jpg')],
  },
};

export default function Page() {
  const siteRoot = new URL(asset('/'), siteUrl).toString();
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteRoot}#organization`,
    name: 'Oribi Namibia',
    alternateName: 'Oribi',
    url: siteRoot,
    description:
      'A Namibia-focused collective of investors and operators developing and operating local food production and processing to replace imports.',
    areaServed: { '@type': 'Country', name: 'Namibia' },
    knowsAbout: [
      'Agribusiness investment in Namibia',
      'Food import substitution',
      'Commercial horticulture',
      'Aquaponics',
      'Food processing',
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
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
            <p className="lede reveal" style={{ "--d": ".16s" }}>Oribi Namibia is an import-substitution and agribusiness investment platform: we identify food Namibia imports, then structure, build and run local production or processing to replace it. The Okahandja farm is our operating proof point; potato processing and fish-feed production are in development.</p>
            <div className="hero-actions reveal" style={{ "--d": ".24s" }}><Link className="btn btn-primary" href="/contact?as=investor#enquiry">Talk to us about a project <Arrow /></Link> <a className="btn btn-ghost" href="#proof">See the proof</a></div>
          </div>
          <figure className="hero-oribi" aria-hidden="true">
            <img src={asset('/assets/img/oribi-engraving.webp')} srcSet={`${asset('/assets/img/oribi-engraving-900.webp')} 1000w, ${asset('/assets/img/oribi-engraving.webp')} 2000w`} sizes="34vw" alt="" width={2000} height={2763} loading="lazy" decoding="async" />
          </figure>
          <aside className="hero-inside" aria-label="Inside the project">
            <h2>Inside the project</h2>
            <ol>
              <li><a href="#proof"><span className="n">01</span><div><b>Import substitution</b><em>Turning import dependence into local production</em></div></a></li>
              <li><a href="#farm"><span className="n">02</span><div><b>The Okahandja farm</b><em>Our operating proof point</em></div></a></li>
              <li><a href="#next"><span className="n">03</span><div><b>What&apos;s next</b><em>Potato processing and fish-feed production</em></div></a></li>
            </ol>
            <p className="hero-fig">Fig. 1&nbsp;&nbsp;The oribi (<i>Ourebia ourebi</i>), a symbol of agility and resilience across southern Africa.</p>
          </aside>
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
          <div className="pstage" data-pstage>
          <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}><defs><clipPath id="pp-wave" clipPathUnits="objectBoundingBox"><path d="M0 0H0.97C0.95 0.22 0.88 0.38 0.83 0.5C0.77 0.64 0.7 0.78 0.74 0.88C0.77 0.95 0.82 0.99 0.84 1H0Z" /></clipPath></defs></svg>
          <div className="proof-panel">
            <figure className="pp-img reveal-img"><img data-i="0" src={asset("/assets/img/beds-wide-900.webp")} srcSet={`${asset("/assets/img/beds-wide-900.webp")} 1200w, ${asset("/assets/img/beds-wide.webp")} 1920w`} sizes="(max-width: 860px) 100vw, 60vw" alt="Rows of lettuce growing in recirculating water at the Okahandja farm" fetchPriority="high" decoding="async" /><img className="pp-alt" data-i="1" src={asset("/assets/img/tilapia-school-900.webp")} srcSet={`${asset("/assets/img/tilapia-school-900.webp")} 1200w, ${asset("/assets/img/tilapia-school.webp")} 1920w`} sizes="60vw" alt="Red tilapia, the nutrient base of the aquaponic system" loading="lazy" decoding="async" /><img className="pp-alt" data-i="2" src={asset("/assets/img/harvest-crates-900.webp")} srcSet={`${asset("/assets/img/harvest-crates-900.webp")} 1200w, ${asset("/assets/img/harvest-crates.webp")} 1920w`} sizes="60vw" alt="Crates of freshly cut lettuce at the farm packhouse" loading="lazy" decoding="async" /><img className="pp-alt" data-i="3" src={asset("/assets/img/herbs-shelf-900.webp")} srcSet={`${asset("/assets/img/herbs-shelf-900.webp")} 1200w, ${asset("/assets/img/herbs-shelf.webp")} 1620w`} sizes="60vw" alt="Packed herbs kept chilled for the journey to store shelves" loading="lazy" decoding="async" /><svg className="pp-edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M97 0 C95 22 88 38 83 50 C77 64 70 78 74 88 C77 95 82 99 84 100" vectorEffect="non-scaling-stroke" /></svg><figcaption className="pp-cap" aria-hidden="true"><span data-i="0">Grown in recirculating water</span><span data-i="1">Fish provide nutrients for the plants</span><span data-i="2">Harvested and packed at the farm</span><span data-i="3">Kept cold to the shelf</span></figcaption></figure>
            <div className="pp-nums">
              <div className="item reveal">
                <span className="pp-k"><i>01</i> The proof</span>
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
              <div className="item reveal" style={{ "--d": ".06s" }}>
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
              <div className="item reveal" style={{ "--d": ".12s" }}>
                <span className="pp-k"><i>03</i> Water</span>
                <div className="pp-top">
                  <h3 className="pp-h">Up to <span className="pp-big"><span data-count="90">90</span>%</span><br /><em>less water</em> than field farming.</h3>
                  <p className="pp-d">Our controlled growing systems recirculate water and keep it in use, cutting water demand by up to 90% compared to traditional field farming.</p>
                </div>
                <div className="pp-body">
                  <span className="pp-sub">Water use</span>
                  <div className="pp-row"><div className="pp-viz bars" aria-hidden="true"><span><em>Field farming</em><i style={{ "--w": "100%" }} /></span><span className="us"><em>Oribi, at the full saving</em><i style={{ "--w": "10%" }} /></span></div><img className="pp-art" src={asset("/assets/img/art-lettuce-leaf.webp")} alt="" loading="lazy" decoding="async" /></div>
                </div>
              </div>
              <div className="item reveal" style={{ "--d": ".18s" }}>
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
            </div>
          </div>
          </div>
          <div className="split wide-l globe-split" id="farm" style={{ marginTop: "clamp(40px,6vw,72px)" }}>
            <Globe />
            <Distance>
              <p className="lead">Every kilometre on the road adds cost, and every day in transit is a day of shelf life lost. One of the largest aquaponics facilities in Africa now grows lettuce and herbs a short drive from the shelf.</p>
              <Link className="btn btn-primary" href="/flagship">See the Okahandja farm <Arrow /></Link>
            </Distance>
            <span className="gb-fade" aria-hidden="true">
              {/* a moonlit cloud bank drawn from noise, between the night of 01 and the dark of 02 */}
              <svg viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" focusable="false">
                <defs>
                  <filter id="gbc-a" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.016" numOctaves="6" seed="7" /><feColorMatrix values="0 0 0 0 0.7  0 0 0 0 0.73  0 0 0 0 0.79  0 0 0 4.2 -2.15" /></filter>
                  <filter id="gbc-b" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0034 0.013" numOctaves="6" seed="21" /><feColorMatrix values="0 0 0 0 0.78  0 0 0 0 0.81  0 0 0 0 0.84  0 0 0 4.4 -1.95" /></filter>
                  <linearGradient id="gbc-ma" x1="0" y1="0" x2="0" y2="1"><stop offset="0.1" stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.7" stopColor="#fff" stopOpacity="0.12" /><stop offset="0.9" stopColor="#fff" stopOpacity="0" /></linearGradient>
                  <linearGradient id="gbc-mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0.18" stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.66" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.9" stopColor="#fff" stopOpacity="0" /></linearGradient>
                  <mask id="gbc-ka"><rect width="1600" height="400" fill="url(#gbc-ma)" /></mask>
                  <mask id="gbc-kb"><rect width="1600" height="400" fill="url(#gbc-mb)" /></mask>
                </defs>
                <rect width="1600" height="400" filter="url(#gbc-a)" mask="url(#gbc-ka)" />
                <rect width="1600" height="400" filter="url(#gbc-b)" mask="url(#gbc-kb)" />
              </svg>
            </span>
          </div>
        </div>
      </section>
      <section className="section next-light" id="next">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> What is next</div>
          <div className="p-head">
            <h2 className="reveal">The same method, <em>applied to the next gap.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>The Okahandja farm closed one import gap. The next one is in processing: a product Namibia buys entirely from outside the country.</p>
          </div>
          <NextRoadmap />
          <p className="reveal" style={{ marginTop: "clamp(28px,4vw,44px)" }}><Link className="clink" href="/projects"><span>All projects, and where each one stands</span><Arrow /></Link></p>
        </div>
      </section>
      <section className="partners" aria-labelledby="partners-h">
        <div className="wrap">
          <div className="sec-label reveal">Operating proof in the market</div>
          <div className="p-head">
            <h2 className="reveal" id="partners-h">Local production, <em>on Namibian shelves.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>The Okahandja farm supplies lettuce and herbs to established Namibian retailers and wholesalers. This route to market is the operating proof behind Oribi&apos;s next import-substitution projects.</p>
          </div>
          <PartnerMarquee />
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
            <article className="who-card reveal"><span className="wc-back" aria-hidden="true"><i /></span><span className="ico-chip"><Icon name="chart" /></span><h3>Investors</h3><p><b>We bring</b> an operating farm you can inspect and a pipeline built on import gaps that have been sized.</p><p><b>We look for</b> strategic and financial investors for the projects in development.</p><Link className="clink" href="/contact?as=investor#enquiry"><span>Start a conversation</span><Arrow /></Link></article>
            <article className="who-card reveal" style={{ "--d": ".06s" }}><span className="wc-back" aria-hidden="true"><i /></span><span className="ico-chip"><Icon name="globe" /></span><h3>Development finance institutions</h3><p><b>We bring</b> projects that replace imports, create local jobs and buy from local growers.</p><p><b>We look for</b> development finance partners for projects in development.</p><Link className="clink" href="/contact?as=development-finance#enquiry"><span>Start a conversation</span><Arrow /></Link></article>
            <article className="who-card reveal" style={{ "--d": ".12s" }}><span className="wc-back" aria-hidden="true"><i /></span><span className="ico-chip"><Icon name="sprout" /></span><h3>Operators and growers</h3><p><b>We bring</b> a structured project and a route to market around your crop or your skills.</p><p><b>We look for</b> growers who can supply the next projects, and operators who can run them.</p><Link className="clink" href="/contact?as=grower#enquiry"><span>Start a conversation</span><Arrow /></Link></article>
            <article className="who-card reveal" style={{ "--d": ".18s" }}><span className="wc-back" aria-hidden="true"><i /></span><span className="ico-chip"><Icon name="store" /></span><h3>Off-takers</h3><p><b>We bring</b> local supply on a shorter road, with fresher product and steadier availability.</p><p><b>We look for</b> retailers, wholesalers and processors who will buy what our projects make.</p><Link className="clink" href="/contact?as=off-taker#enquiry"><span>Start a conversation</span><Arrow /></Link></article>
          </div>
          <div className="wc-ctl reveal">
            <span className="wc-tile" aria-hidden="true"><i /><i /><i /></span>
            <span className="wc-tl"><b>Our deck</b><small>Four ways to work with us</small></span>
            <button type="button" className="wc-toggle" aria-pressed="false"><span>Close deck</span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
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
          <TeamReveal />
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
          <Newspaper />
          <p className="reveal" style={{ marginTop: "28px" }}><Link className="clink" href="/resources"><span>All coverage, plus our own articles</span><Arrow /></Link></p>
        </div>
      </section>
      <CtaBand image="tilapia-feeding.webp" label="Start here" title={<>Have a project, or the means to build one? <em>Talk to us.</em></>} secondary={{ href: "/projects", label: "See the projects" }}>
        Participation is discussed privately, one conversation at a time. Tell us who you are and what you are looking at, and a member of the Oribi team will reply personally.
      </CtaBand>
      <NextUp href="/about" title="Who we are, and how we work" />
    </>
  );
}
