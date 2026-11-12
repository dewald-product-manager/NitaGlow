import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/EnquiryForm';
import Link from 'next/link';
import { Arrow, ArrowOut } from '@/components/Arrow';
import { Icon } from '@/components/Icon';
import { NextUp } from '@/components/NextUp';
import { asset } from '@/lib/site';
import { Ring } from '@/components/Viz';

export const metadata: Metadata = {
  title: "Investors: Namibia first, Southern Africa next | Oribi",
  description: "Oribi is a collective of investors and operators building Namibia's capacity to grow and process its own food. Partnerships and investment are handled by conversation.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero has-img">
        <div className="bg" data-parallax="0.1"><img src={asset("/assets/img/aerial-oblique.webp")} srcSet={`${asset("/assets/img/aerial-oblique-900.webp")} 1200w, ${asset("/assets/img/aerial-oblique.webp")} 1920w`} sizes="100vw" alt="Aerial view of the Oribi farm in its dry Namibian setting" /></div>
        <div className="wrap">
          <div className="eyebrow reveal">Partnerships and investment</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>A team that has <em>already built it.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Most opportunities in this region ask you to fund a plan. This one asks you to inspect a farm. Our first asset, in Okahandja, operates at scale, and the next projects are being structured now, with investors, development finance institutions and operating partners who see the same gap.</p>
          <div className="hero-actions reveal" style={{ "--d": ".24s" }}><a className="btn btn-primary" href="#enquire">Request the investor briefing <Arrow /></a></div>
        </div>
      </section>
      <nav className="subnav" aria-label="On this page">
        <div className="wrap"><a href="#asset">The asset</a><a href="#thesis">Thesis</a><a href="#namibia">Why Namibia</a><a href="#sadc">South Africa and SADC</a><a href="#process">Process</a><a href="#references">References</a> <a className="cta" href="#enquire">Investor briefing</a></div>
      </nav>
      <section className="section navy" id="asset">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> Asset One</div>
          <h2 className="reveal" style={{ maxWidth: "22ch" }}>Before the pitch, <em>an inventory.</em></h2>
          <div className="thesis asset-cards rail" style={{ marginTop: "48px" }}>
            <div className="reveal">
              <span className="ico-chip"><Icon name="greenhouse" /></span>
              <div className="stat-big"><span data-count="9500" data-format="group">9,500</span><small>m²</small></div>
              <p>under cover, on one site</p>
            </div>
            <div className="reveal" style={{ "--d": ".08s" }}>
              <span className="ico-chip"><Icon name="drop" /></span>
              <div className="stat-big"><span data-count="6">6</span></div>
              <p>independent growing systems</p>
            </div>
            <div className="reveal" style={{ "--d": ".16s" }}>
              <span className="ico-chip"><Icon name="people" /></span>
              <div className="stat-big"><span data-count="35">35</span></div>
              <p>jobs, 22 of them permanent</p>
            </div>
            <div className="reveal" style={{ "--d": ".24s" }}>
              <span className="ico-chip"><Icon name="shield" /></span>
              <div className="stat-big">2</div>
              <p>certifications: Local GAP and Namibian Agronomic Board registration</p>
            </div>
          </div>
          <p className="reveal narrow" style={{ marginTop: "32px" }}>The farm began supplying Namibian retailers in late 2023 and doubled its growing area in 2026. Figures describe capacity and structure, not sales. <Link href="/flagship">See the farm in detail.</Link></p>
        </div>
      </section>
      <section className="section tint" id="thesis">
        <div className="wrap split">
          <div>
            <div className="sec-label reveal"><b>02</b> The thesis</div>
            <h2 className="reveal">Import <em>substitution.</em></h2>
            <p className="lead reveal">The simplest thesis in the book: Namibia buys in much of its fresh and processed food, so grow and process it locally, shorten the chain, and let the saving show up on the shelf.</p>
            <p className="muted reveal">We estimate fancy lettuce in Namibia now costs 30 to 50% less than before we entered the market in late 2023, and quality rose as the price fell. That is the evidence for the model.</p>
          </div>
          <div className="pillars">
            <div className="card pillar reveal">
              <span className="ico-chip"><Icon name="route" /></span>
              <div><span className="k">Thesis</span><p>Replace imports with local production and processing</p></div>
            </div>
            <div className="card pillar reveal" style={{ "--d": ".06s" }}>
              <span className="ico-chip"><Icon name="greenhouse" /></span>
              <div><span className="k">First asset</span><p>Oribi Aquaponics, Okahandja</p></div>
            </div>
            <div className="card pillar reveal" style={{ "--d": ".12s" }}>
              <span className="ico-chip"><Icon name="drop" /></span>
              <div><span className="k">Method</span><p>Aquaponics and net-house growing</p></div>
            </div>
            <div className="card pillar reveal" style={{ "--d": ".18s" }}>
              <span className="ico-chip"><Icon name="chart" /></span>
              <div><span className="k">Pipeline</span><p>Further projects in development</p></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="words wide">Investors back <em>execution.</em> Oribi has built the first asset, runs it on data, and is structuring the next.</p>
          <div className="prod-grid" style={{ marginTop: "clamp(48px,7vw,96px)" }}>
            <figure className="photo a px reveal-img">
              <img src={asset("/assets/img/beds-wide.webp")} srcSet={`${asset("/assets/img/beds-wide-900.webp")} 1200w, ${asset("/assets/img/beds-wide.webp")} 1920w`} sizes="100vw" alt="Long rows of lettuce on raft beds under the greenhouse roof" loading="lazy" />
              <figcaption>Aquaponic greenhouse</figcaption>
            </figure>
            <figure className="photo b px reveal-img" style={{ transitionDelay: ".1s" }}>
              <img src={asset("/assets/img/team-hairnets.webp")} srcSet={`${asset("/assets/img/team-hairnets-900.webp")} 1200w, ${asset("/assets/img/team-hairnets.webp")} 1920w`} sizes="100vw" alt="Growers working along the lettuce raft beds in the greenhouse" loading="lazy" style={{ objectPosition: "60% 50%" }} />
              <figcaption>35 people, 22 permanent</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section navy" id="namibia">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> Why Namibia first</div>
          <h2 className="reveal" style={{ maxWidth: "24ch" }}>A proving ground for <em>Southern Africa.</em></h2>
          <div className="grid g3 rail" style={{ marginTop: "48px" }}>
            <div className="card reveal">
              <span className="ico-chip"><Icon name="globe" /></span>
              <h3>A real import gap</h3>
              <p className="muted">Fresh produce reaches Namibian shelves by road, often from more than a thousand kilometres away. A local producer at retail scale and standard changes the price and the freshness.</p>
            </div>
            <div className="card reveal" style={{ "--d": ".08s" }}>
              <span className="ico-chip"><Icon name="doc" /></span>
              <h3>Policy pulls the same way</h3>
              <p className="muted">The Namibian Agronomic Board's Market Share Promotion scheme requires traders to buy a minimum share of fresh produce locally. The minimum is currently 47% (Namibian Agronomic Board). <Link href="/market#namibia">See the market data.</Link></p>
            </div>
            <div className="card reveal" style={{ "--d": ".16s" }}>
              <span className="ico-chip"><Icon name="route" /></span>
              <h3>A playbook that travels</h3>
              <p className="muted">What we learned in the dry Okahandja climate (water, nutrients, data, food safety, packing) applies wherever imports are expensive to move and quick to spoil.</p>
            </div>
          </div>
          <div className="why-now">
            <div className="why-head reveal">
              <span className="k">Why now</span>
              <h3>Namibian policy has set a direction: <em>grow more of it at home.</em></h3>
            </div>
            <div className="figs why-figs">
              <div className="fig fig-card reveal"><span className="v"><span className="u">N$</span><span data-count="2.3" data-decimals="1">2.3</span><span className="u">bn</span></span><span className="l">a year: Namibia's domestic fruit and vegetable market.</span><span className="src">Namibian Agronomic Board, via The Brief, Dec 2025</span></div>
              <div className="fig fig-card reveal" style={{ "--d": ".06s" }}><Ring size="sm" value={37} tone="green" /><span className="v"><span data-count="37">37</span>%</span><span className="l">projected share of formally marketed horticulture grown locally in 2025, up from 34%.</span><span className="src">Namibian Agronomic Board, via The Brief, Dec 2025</span></div>
              <div className="fig fig-card reveal" style={{ "--d": ".12s" }}><Ring size="sm" value={80} /><span className="v"><span data-count="80">80</span>%</span><span className="l">reduction in imports targeted by government, in line with the Sixth National Development Plan.</span><span className="src">The Brief, May 2026</span></div>
              <div className="fig fig-card reveal" style={{ "--d": ".18s" }}><span className="v"><span className="u">N$</span><span data-count="250">250</span><span className="u">m</span></span><span className="l">Crop Value Chain Development Strategy, aimed at 2030.</span><span className="src">Namibian Agronomic Board, via The Brief, Dec 2025</span></div>
            </div>
            <p className="note reveal">Third-party figures and targets, as reported. They describe the market and policy, not Oribi's results.</p>
          </div>
        </div>
      </section>
      <section className="section tint" id="sadc">
        <div className="wrap split">
          <div>
            <div className="sec-label reveal"><b>04</b> South Africa and the wider SADC</div>
            <h2 className="reveal">Looking at South Africa? <em>Let us compare notes.</em></h2>
            <p className="lead reveal">Namibia and South Africa trade closely, and many Namibian shelves are still stocked from across the border. Our energy partner already finances and operates commercial solar systems in Namibia, South Africa and Botswana.</p>
            <p className="muted reveal">We have no South African project to announce. We are developing further projects, and we want to hear from investors and operators who are looking at South Africa or elsewhere in the region, particularly where the model of local production and processing replacing imports can be repeated.</p>
          </div>
          <div className="card dark-card reveal">
            <span className="ico-chip"><Icon name="globe" /></span>
            <div className="k">Regional context</div>
            <p>Regional institutions have put agricultural investment on the SADC agenda. In October 2025 the SADC Secretariat and the FAO presented a joint investment proposal of about US$2.1 billion for irrigation, mechanisation, agro-processing and trade integration. These are third-party reports, linked below.</p>
            <p style={{ margin: "22px 0 0" }}><Link className="clink" href="/market"><span>The full market data</span><Arrow /></Link></p>
          </div>
        </div>
      </section>
      <section className="band" aria-label="The opportunity">
        <img src={asset("/assets/img/tex-lettuce-rows.webp")} alt="" loading="lazy" aria-hidden="true" />
        <div className="wrap">
          <div className="sec-label reveal">The thesis in one line</div>
          <p className="q reveal" style={{ "--d": ".06s" }}>Build where the food is already being bought, and grow it closer than the next truck can.</p>
          <p className="by reveal" style={{ "--d": ".12s" }}>Namibia first · Southern Africa next</p>
        </div>
      </section>
      <section className="section" id="process">
        <div className="wrap">
          <div className="sec-label reveal"><b>05</b> How a conversation works</div>
          <div className="p-head">
            <h2 className="reveal">From first message to <em>farm gate.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>No pitch decks by email and no pressure. A conversation, a visit and the information you need to decide.</p>
          </div>
          <ol className="stepper">
            <li className="reveal" style={{ "--d": ".00s" }}>
              <span className="tl-when">Step 1</span>
              <h3>Enquire</h3>
              <p>Tell us who you are and what you are looking at, using the form below.</p>
            </li>
            <li className="reveal" style={{ "--d": ".08s" }}>
              <span className="tl-when">Step 2</span>
              <h3>Introduce</h3>
              <p>A short call with the Oribi team to understand what you are looking for.</p>
            </li>
            <li className="reveal" style={{ "--d": ".16s" }}>
              <span className="tl-when">Step 3</span>
              <h3>Visit</h3>
              <p>See the farm at Okahandja, by appointment, and meet the people who run it.</p>
            </li>
            <li className="reveal" style={{ "--d": ".24s" }}>
              <span className="tl-when">Step 4</span>
              <h3>Review</h3>
              <p>Investor information is shared on request, subject to documentation.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="section tint" id="enquire">
        <div className="wrap split top">
          <div className="sticky-col">
            <div className="sec-label reveal"><b>06</b> Partnerships and investment</div>
            <h2 className="reveal">Request the <em>investor briefing.</em></h2>
            <p className="muted reveal">This is an enquiry, not an application. A member of the Oribi team replies personally, usually with a short introductory call and, where it fits, a farm visit. Investor information is shared on request and subject to documentation.</p>
            <p className="reveal" style={{ marginTop: "28px" }}><Link className="clink" href="/contact"><span>Prefer to talk first? See all the ways to reach us</span><Arrow /></Link></p>
          </div>
          <EnquiryForm />
        </div>
      </section>
      <section className="section navy" id="references">
        <div className="wrap">
          <div className="sec-label reveal"><b>07</b> References</div>
          <div className="p-head">
            <h2 className="reveal">Read it from <em>someone other than us.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Independent reporting on Oribi, the Namibian market and regional policy. Each card opens the original source.</p>
          </div>
          <ul className="press press-3 rail">
            <li className="reveal" style={{ "--d": ".00s" }}>
              <a className="press-card" href="https://www.hortidaily.com/article/9786653/namibian-aquaponics-group-geared-for-regional-expansion" target="_blank" rel="noopener">
                <span className="pc-top"><span className="pub">HortiDaily</span><span className="go" aria-hidden="true"><ArrowOut /></span></span>
                <span className="ttl">Namibian aquaponics group geared for regional expansion</span>
                <span className="pc-foot"><span className="pc-chip">About Oribi · Nov 2025</span><span className="pc-read">Open the source</span></span>
              </a>
            </li>
            <li className="reveal" style={{ "--d": ".08s" }}>
              <a className="press-card" href="https://thebrief.com.na/2026/05/namibian-investors-back-n2-2bn-hydroponics-project-to-cut-food-imports/" target="_blank" rel="noopener">
                <span className="pc-top"><span className="pub">The Brief</span><span className="go" aria-hidden="true"><ArrowOut /></span></span>
                <span className="ttl">Namibian investors back N$2.2bn hydroponics project to cut food imports</span>
                <span className="pc-foot"><span className="pc-chip">Market · May 2026</span><span className="pc-read">Open the source</span></span>
              </a>
            </li>
            <li className="reveal" style={{ "--d": ".16s" }}>
              <a className="press-card" href="https://thebrief.com.na/2026/05/namibia-eyes-24000-horticulture-jobs-under-import-reduction-drive/" target="_blank" rel="noopener">
                <span className="pc-top"><span className="pub">The Brief</span><span className="go" aria-hidden="true"><ArrowOut /></span></span>
                <span className="ttl">Namibia eyes 24,000 horticulture jobs under import reduction drive</span>
                <span className="pc-foot"><span className="pc-chip">Policy · May 2026</span><span className="pc-read">Open the source</span></span>
              </a>
            </li>
            <li className="reveal" style={{ "--d": ".00s" }}>
              <a className="press-card" href="https://thebrief.com.na/2025/12/namibia-yet-to-unlock-n6bn-in-horticulture-potential/" target="_blank" rel="noopener">
                <span className="pc-top"><span className="pub">The Brief</span><span className="go" aria-hidden="true"><ArrowOut /></span></span>
                <span className="ttl">Namibia yet to unlock N$6bn in horticulture potential</span>
                <span className="pc-foot"><span className="pc-chip">Market · Dec 2025</span><span className="pc-read">Open the source</span></span>
              </a>
            </li>
            <li className="reveal" style={{ "--d": ".08s" }}>
              <a className="press-card" href="https://www.nab.com.na/horticulture/market-share-price/" target="_blank" rel="noopener">
                <span className="pc-top"><span className="pub">Namibian Agronomic Board</span><span className="go" aria-hidden="true"><ArrowOut /></span></span>
                <span className="ttl">Market Share Promotion: the local share importers must buy</span>
                <span className="pc-foot"><span className="pc-chip">Policy · Current</span><span className="pc-read">Open the source</span></span>
              </a>
            </li>
            <li className="reveal" style={{ "--d": ".16s" }}>
              <a className="press-card" href="https://www.sadc.int/latest-news/sadc-secretariat-and-fao-pitch-mobilise-us-21-billion-regional-investments-projects" target="_blank" rel="noopener">
                <span className="pc-top"><span className="pub">SADC</span><span className="go" aria-hidden="true"><ArrowOut /></span></span>
                <span className="ttl">SADC Secretariat and FAO pitch to mobilise US$2.1 billion for regional agri-food investment projects</span>
                <span className="pc-foot"><span className="pc-chip">Region · Oct 2025</span><span className="pc-read">Open the source</span></span>
              </a>
            </li>
          </ul>
          <p className="note reveal">These links open reports published by third parties. Oribi is not responsible for their content.</p>
        </div>
      </section>
      <NextUp href="/about" title="The team behind Oribi" />
    </>
  );
}
