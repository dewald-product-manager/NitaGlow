import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { Icon } from '@/components/Icon';
import { NextUp } from '@/components/NextUp';
import { asset } from '@/lib/site';
import { Range, Ring, StepLine, Waffle } from '@/components/Viz';

export const metadata: Metadata = {
  title: "The opportunity: Namibia's import gaps, category by category | Oribi",
  description: "Namibia imports food it could grow and process. One gap, fresh leaf, has been closed; processed products, potatoes and fruit are still open, and national policy pulls toward local supply. Every figure is attributed.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero has-img">
        <div className="bg" data-parallax="0.1"><img src={asset("/assets/img/farm-illustration.webp")} srcSet={`${asset("/assets/img/farm-illustration-900.webp")} 1200w, ${asset("/assets/img/farm-illustration.webp")} 1600w`} sizes="100vw" alt="Illustration of the Okahandja farm from the air, its greenhouse, net house and water storage in the bushveld" fetchPriority="high" decoding="async" /></div>
        <div className="wrap">
          <div className="eyebrow reveal">The opportunity</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Namibia imports food <em>it could grow and process.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Sub-Saharan Africa imported US$62.8 billion of food in 2024. In Namibia the gaps can be named one category at a time, and each one points at a possible project.</p>
          <p className="src reveal" style={{ "--d": ".2s" }}>FAO Food Outlook, reported by Food Business MEA, 20 Nov 2025</p>
          <div className="hero-actions reveal" style={{ "--d": ".24s" }}><a className="btn btn-primary" href="#open">See the open gaps <Arrow /></a> <Link className="btn btn-ghost" href="/projects">See the projects</Link></div>
        </div>
      </section>
      <nav className="subnav" aria-label="On this page">
        <div className="wrap"><a href="#closed">Closed</a><a href="#open">Still open</a><a href="#policy">Policy</a><a href="#region">Region</a><a href="#sources">Sources</a> <Link className="cta" href="/investors">Partner with us</Link></div>
      </nav>

      <section className="section" id="closed">
        <div className="wrap">
        <div className="split">
          <div>
            <div className="sec-label reveal"><b>01</b> The gap already closed</div>
            <h2 className="reveal">Fresh leaf: <em>grown at home.</em></h2>
            <p className="lead reveal">Most of Namibia's lettuce and herbs came by road from South Africa. Since late 2023 the Okahandja farm has supplied Namibian retailers from 70 km outside Windhoek.</p>
            <p className="muted reveal">We estimate fancy lettuce in Namibia now costs 30 to 50% less than it did before we entered the market, and quality rose as the price fell. That is what closing one gap looks like.</p>
            <p className="reveal" style={{ marginTop: "24px" }}><Link className="clink" href="/flagship"><span>See the Okahandja farm</span><Arrow /></Link></p>
          </div>
          <figure className="photo tall px reveal-img">
            <img src={asset("/assets/img/greenhouse-rows.webp")} srcSet={`${asset("/assets/img/greenhouse-rows-900.webp")} 1200w, ${asset("/assets/img/greenhouse-rows.webp")} 1920w`} sizes="100vw" alt="Raft beds of green and red lettuce under the greenhouse roof" loading="lazy" />
            <figcaption>Lettuce on the raft beds at Okahandja</figcaption>
          </figure>
        </div>
          <div className="opr reveal">
            <div className="opr-head">
              <span className="opr-live"><i aria-hidden="true" />Operating proof</span>
              <span className="opr-sub">Okahandja farm, supplying Namibian retailers since late 2023</span>
            </div>
            <div className="opr-rail" aria-hidden="true"><i /><span>Late 2023<br /><small>First supply</small></span><span>Today<br /><small>Weekly programme</small></span></div>
            <ul className="opr-grid">
              <li><div className="pv"><Range from={30} to={50} /></div><b><span data-count="30">30</span>–<span data-count="50">50</span>%</b><p>estimated fall in the price of fancy lettuce, with quality rising as price fell. Oribi's estimate.</p></li>
              <li><div className="pv"><Ring size="sm" value={100} tone="green" /></div><b><span data-count="12000" data-format="group">12,000</span>+</b><p>lettuce plants a week at full capacity, grown to a fixed specification.</p></li>
              <li><div className="pv stat-viz" style={{ "--ww": "98px" }}><Waffle size="sm" on={35} total={35} cols={7} onLabel="Jobs" /></div><b><span data-count="35">35</span></b><p>jobs, most of them permanent.</p></li>
              <li><div className="pv"><Ring size="sm" value={96} tone="blue" /></div><b><span data-count="70">70</span> km</b><p>from the farm to Windhoek, about 96% shorter than the 1,600 km by road from Johannesburg.</p></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section navy" id="open">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> The gaps still open</div>
          <div className="p-head">
            <h2 className="reveal" style={{ maxWidth: "20ch" }}>Processed products, potatoes <em>and fruit.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Each of these is bought from outside the country today. Each is a candidate for the same method: size the gap, build the case, then build and run the local supply.</p>
          </div>
          <div className="grid g3 rail gap-cards" style={{ marginTop: "clamp(40px,5vw,64px)" }}>
            <div className="card gap-card reveal">
              <div className="pc-head"><span className="ico-chip"><Icon name="pack" /></span><span className="k">Processed products</span></div>
              <div className="gc-v">4,800<small>tonnes a year</small></div>
              <h3>Frozen French fries, all imported</h3>
              <p>Namibia imports all of its frozen French fries. Oribi is developing a processing plant to make them locally. <Link href="/projects#potato">See the project.</Link></p>
              <span className="src">Oribi estimate based on Namibian Agronomic Board data, 2023/24</span>
            </div>
            <div className="card gap-card reveal" style={{ "--d": ".08s" }}>
              <div className="pc-head"><span className="ico-chip"><Icon name="sprout" /></span><span className="k">Potatoes</span></div>
              <div className="gc-v gc-words">Well below<small>local demand</small></div>
              <h3>Local supply still short</h3>
              <p>Namibia produces only a small part of the potatoes it eats, and imports the rest.</p>
              <span className="src">Namibian Agronomic Board, reported by FreshPlaza, 21 Jan 2026</span>
            </div>
            <div className="card gap-card reveal" style={{ "--d": ".16s" }}>
              <div className="pc-head"><span className="ico-chip"><Icon name="leaf" /></span><span className="k">Fruit</span></div>
              <div className="gc-v">97%<small>imported</small></div>
              <h3>Almost all of it comes from outside</h3>
              <p>Establishing a commercial orchard costs N$300,000 to N$600,000 a hectare, which is why local supply stays thin.</p>
              <span className="src">Namibian Agronomic Board, reported by The Brief, 17 Jul 2026</span>
            </div>
          </div>
          <div className="split top" style={{ marginTop: "clamp(48px,6vw,80px)", alignItems: "center" }}>
            <div>
              <Waffle on={97} accent={3} big={<span data-count="97">97</span>} unit="of every 100 pieces of fruit eaten in Namibia are imported" onLabel="Imported" accentLabel="Grown in Namibia" />
            </div>
            <p className="lead reveal" style={{ margin: 0 }}>The buyers are already there. What each gap needs is local supply at the scale and standard they buy at, and the capital and people to build it.</p>
          </div>
        </div>
      </section>

      <section className="band" aria-label="Fresh produce">
        <img src={asset("/assets/img/tex-herbs-marble.webp")} alt="" loading="lazy" aria-hidden="true" />
        <div className="wrap">
          <div className="sec-label reveal">The opportunity</div>
          <p className="q reveal" style={{ "--d": ".06s" }}>Every box grown at home keeps its margin in Namibia.</p>
          <p className="by reveal" style={{ "--d": ".12s" }}>Why import substitution is the thesis</p>
        </div>
      </section>

      <section className="section" id="policy">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> The policy</div>
          <div className="split top">
            <div>
              <h2 className="reveal" style={{ maxWidth: "16ch" }}>Local share of the market, <em>raised step by step.</em></h2>
              <p className="lead reveal" style={{ "--d": ".08s" }}>Under the Market Share Promotion scheme, importers, wholesalers and retailers must buy a minimum share of their fresh fruit and vegetables from Namibian growers each quarter to keep unrestricted import permits. The minimum has risen from 5% at the start to 47% today.</p>
              <p className="muted reveal" style={{ "--d": ".12s" }}>For a grower that can hold retail specification in volume, that means a buyer with an obligation to find local supply.</p>
              <p className="src">Namibian Agronomic Board, Market Share Promotion page</p>
            </div>
            <StepLine points={[{ x: "2005", v: 5, at: 0 }, { x: "2012", v: 37.5, at: 50 }, { x: "2014", v: 41.5, at: 64.3 }, { x: "2016–18", v: 44, at: 78.6 }, { x: "2019 on", v: 47, at: 100 }]} />
          </div>
          <div className="figs" style={{ marginTop: "clamp(44px,5vw,72px)" }}>
            <div className="fig reveal"><Ring size="sm" value={37} tone="green" /><span className="v"><span data-count="37">37</span>%</span><span className="l">projected local share of formally marketed horticulture in 2025, up from 34%.</span><span className="src">Namibian Agronomic Board, reported by The Brief, Dec 2025</span></div>
            <div className="fig reveal" style={{ "--d": ".08s" }}><span className="v"><span className="u">N$</span><span data-count="6">6</span><span className="u">bn</span></span><span className="l">of untapped value in grain irrigation, fruit exports and agro-processing.</span><span className="src">Namibian Agronomic Board, reported by The Brief, Dec 2025</span></div>
          </div>
        </div>
      </section>

      <section className="section tint" id="region">
        <div className="wrap split">
          <div>
            <div className="sec-label reveal"><b>04</b> The region</div>
            <h2 className="reveal">The same gaps, <em>across Southern Africa.</em></h2>
          </div>
          <div>
            <p className="lead reveal">In October 2025 the SADC Secretariat and the FAO presented about US$2.1 billion of regional agri-food investment cases, covering irrigation, mechanisation, agro-processing and trade. They are investment cases rather than committed funds, but they show the region organising around the same gaps.</p>
            <p className="src">SADC Secretariat and FAO, Hand-in-Hand Investment Forum, Rome, 15 Oct 2025</p>
          </div>
        </div>
      </section>

      <section className="section" id="sources">
        <div className="wrap">
          <div className="sec-label reveal"><b>05</b> Sources</div>
          <h2 className="reveal" style={{ maxWidth: "20ch" }}>Every figure, <em>attributed.</em></h2>
          <p className="muted narrow reveal" style={{ "--d": ".08s", marginTop: "16px" }}>Third-party figures are listed with their publisher and date so they can be checked.</p>
          <ul className="facts reveal" style={{ marginTop: "36px" }}>
            <li><span>Sub-Saharan Africa food imports, US$62.8bn in 2024</span><span><a href="https://www.foodbusinessmea.com/sub-saharan-africa-food-imports-to-reach-us65-billion-in-2025-fao/" rel="noopener" target="_blank">Food Business MEA, 20 Nov 2025</a></span></li>
            <li><span>Potatoes: local production well below consumption</span><span><a href="https://www.freshplaza.com/europe/article/9803204/namibia-remains-dependent-on-potato-imports-due-to-limited-local-production/" rel="noopener" target="_blank">FreshPlaza, 21 Jan 2026</a></span></li>
            <li><span>97% of fruit imported; orchard entry cost</span><span><a href="https://thebrief.com.na/2026/07/namibia-imports-97-of-its-fruit-as-n600000-entry-costs-stall-local-production/" rel="noopener" target="_blank">The Brief, 17 Jul 2026</a></span></li>
            <li><span>Market Share Promotion: 47% minimum and its history</span><span><a href="https://www.nab.com.na/horticulture/market-share-price/" rel="noopener" target="_blank">Namibian Agronomic Board</a></span></li>
            <li><span>Local share 34% to 37%; N$6bn untapped value</span><span><a href="https://thebrief.com.na/2025/12/namibia-yet-to-unlock-n6bn-in-horticulture-potential/" rel="noopener" target="_blank">The Brief, Dec 2025</a></span></li>
            <li><span>US$2.1bn regional investment cases</span><span><a href="https://www.sadc.int/latest-news/sadc-secretariat-and-fao-pitch-mobilise-us-21-billion-regional-investments-projects" rel="noopener" target="_blank">SADC Secretariat, 20 Oct 2025</a></span></li>
          </ul>
          <p className="muted narrow reveal" style={{ marginTop: "28px" }}>The frozen-fry figure and the lettuce price effect are Oribi estimates. Nothing on this page is an offer or invitation to invest.</p>
        </div>
      </section>
      <CtaBand label="Next step" title={<>Looking at one of these <em>gaps?</em></>} secondary={{ href: "/projects", label: "See the projects" }}>
        Investors, development finance institutions, operators, growers and off-takers are welcome to start a conversation. Participation is by conversation and subject to documentation.
      </CtaBand>
      <NextUp href="/investors" title="Partner with us" />
    </>
  );
}
