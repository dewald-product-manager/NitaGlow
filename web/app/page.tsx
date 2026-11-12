import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/Arrow';
import { CtaBand } from '@/components/CtaBand';
import { Distance } from '@/components/Distance';
import { HeroFilm, SoundToggle } from '@/components/HeroFilm';
import { NextUp } from '@/components/NextUp';
import { PartnerMarquee } from "@/components/Partners";
import { PressList } from '@/components/Press';
import { Team } from '@/components/Team';
import { asset } from '@/lib/site';
import { Columns, Ring, Stack, Waffle } from '@/components/Viz';

export const metadata: Metadata = {
  title: "Oribi | Proven in Namibia, built for the next problem",
  description: "Oribi builds and operates food production and processing in Namibia that replaces imports. Our first farm, outside Okahandja, supplies Namibia's major retailers all year.",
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
          <p className="lede reveal" style={{ "--d": ".16s" }}>Namibia used to truck its salad in from 1,600 kilometres away. We closed that gap with <strong>9,500 m² under cover</strong> outside Okahandja, one of the largest commercial aquaponics facilities in Africa. Next, we take the same approach to other gaps between farm and shelf, in growing, processing or supply, with whichever technology does the job best.</p>
          <div className="hero-actions reveal" style={{ "--d": ".24s" }}><Link className="btn btn-primary" href="/investors#enquire">Request the investor briefing <Arrow /></Link> <Link className="btn btn-ghost" href="/flagship">Explore the flagship</Link></div>
          <div className="proof">
            <div className="item">
              <div className="num"><span data-count="9500" data-format="group">9,500</span><small>m²</small></div>
              <div className="cap">under cover, in one of the driest countries on the continent</div>
            </div>
            <div className="item">
              <div className="num"><span data-count="12000" data-format="group">12,000</span><small>+</small></div>
              <div className="cap">lettuce plants planted out every week, as capacity</div>
            </div>
            <div className="item">
              <div className="num"><span className="pre">Up to</span><span data-count="90">90</span><small>%</small></div>
              <div className="cap">less water than field farming</div>
            </div>
            <div className="item">
              <div className="num"><span data-count="30">30</span>–<span data-count="50">50</span><small>%</small></div>
              <div className="cap">estimated fall in the price of fancy lettuce since we entered the market</div>
            </div>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true">Scroll to explore</div>
      </section>
      <section className="partners" aria-labelledby="partners-h">
        <div className="wrap">
          <div className="sec-label reveal">Our distribution partners</div>
          <div className="p-head">
            <h2 className="reveal" id="partners-h">On the shelves of the groups that <em>move Southern Africa's food.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Some of the largest names in Southern African retail and wholesale. Nobody earns that shelf space on a promise. You earn it by meeting their specification, in volume, every week of the year. We have done it since 2023.</p>
          </div>
          <PartnerMarquee />
        </div>
      </section>
      <section className="section sky-fade">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> The problem</div>
          <p className="words wide">A lettuce pillow pack travelled 1,600 kilometres to reach a Windhoek shelf. <em>The shopper paid for every one of them.</em></p>
          <div className="split wide-l" style={{ marginTop: "clamp(48px,7vw,96px)" }}>
            <div>
              <p className="lead reveal">Namibia imports much of its fresh food. Every kilometre on the road adds cost, and every day in transit is a day of shelf life lost. By the time imported lettuce reaches the display, it is already days old and priced for the journey.</p>
              <p className="muted reveal">Everyone in the trade knew it. The question was whether anyone could grow retail-grade produce, in volume, all year round, in one of the driest countries on the continent. We decided to find out.</p>
              <Link className="btn btn-line reveal" href="/market">See the size of the gap <Arrow /></Link>
            </div>
            <Distance />
          </div>
        </div>
      </section>
      <section className="land" aria-label="The farm from the air">
        <div className="wrap land-text">
          <div className="sec-label reveal">Okahandja, from the air</div>
          <p className="q reveal" style={{ "--d": ".06s" }}>A few white roofs in the bushveld. Underneath them, lettuce and herbs for Namibia's biggest retailers, <em>every week of the year.</em></p>
          <p className="by reveal" style={{ "--d": ".12s" }}>9,500 m² under cover · 70 km north of Windhoek</p>
        </div>
        <div className="land-img" data-land>
          <picture>
            <source media="(max-width: 900px)" srcSet={asset("/assets/img/aerial-land-sky-1200.webp")} />
            <img src={asset("/assets/img/aerial-land-sky.webp")} alt="Aerial view of the Oribi farm outside Okahandja: white-roofed greenhouse bays, water storage under green shade net and solar panels in dry Namibian bushveld under a clear sky" width={2400} height={1698} loading="lazy" decoding="async" />
          </picture>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap">
          <div className="split wide-r">
            <figure className="photo tall px reveal-img">
              <img src={asset("/assets/img/aerial-blue.webp")} srcSet={`${asset("/assets/img/aerial-blue-900.webp")} 1200w, ${asset("/assets/img/aerial-blue.webp")} 1920w`} sizes="100vw" alt="Aerial view of the Oribi greenhouse bays and water storage under net, surrounded by Okahandja farmland" loading="lazy" />
              <figcaption>The Okahandja site · 9,500 m² under cover</figcaption>
            </figure>
            <div>
              <div className="sec-label reveal"><b>02</b> The answer</div>
              <h2 className="reveal">So we built the farm <em>70 kilometres away.</em></h2>
              <p className="lead reveal">A hatchery, a seedling house, a 5,000 m² aquaponic greenhouse, a 4,500 m² herb net house and a high-care packhouse, all on one site outside Okahandja.</p>
              <p className="muted reveal">It runs on its own off-grid solar system and is managed on data, batch by batch. We estimate fancy lettuce in Namibia now costs 30 to 50% less than before we entered the market in late 2023, and the quality went up as the price came down.</p>
              <Link className="btn btn-primary reveal" href="/flagship">Walk through the flagship <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> The people</div>
          <div className="p-head">
            <h2 className="reveal">Built by people who have <em>done this before.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>A chartered accountant, an advisory chairman, a grower with a national horticulture award and an energy financier. Around them, 35 people on the farm, 22 in permanent jobs, who still plant every seedling out by hand.</p>
          </div>
          <Team bios={false} />
          <p className="reveal" style={{ marginTop: "clamp(28px,4vw,44px)" }}><Link className="clink" href="/about"><span>Meet the team behind Oribi</span><Arrow /></Link></p>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap">
          <div className="sec-label reveal"><b>04</b> The case</div>
          <div className="p-head">
            <h2 className="reveal">An operating asset, and a <em>platform</em> behind it.</h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Most agricultural pitches ask you to believe in a plan. This one asks you to inspect a business. Four reasons the first farm is the foundation for the ones that follow.</p>
          </div>
          <div className="thesis rail" style={{ marginTop: "56px" }}>
            <div className="reveal">
              <div className="k"><span className="tn">01</span>Track record</div>
              <h3>Built and trading</h3>
              <p>Supplying Namibian retailers every week since late 2023, with the growing area doubled in 2026.</p>
            </div>
            <div className="reveal" style={{ "--d": ".08s" }}>
              <div className="k"><span className="tn">02</span>Integration</div>
              <h3>Seed to shelf, one site</h3>
              <p>Hatchery, seedlings, growing and a high-care packhouse under one management.</p>
            </div>
            <div className="reveal" style={{ "--d": ".16s" }}>
              <div className="k"><span className="tn">03</span>Discipline</div>
              <h3>Run on data</h3>
              <p>More than 1,100 batch records and 470 days of packhouse logs since April 2025.</p>
            </div>
            <div className="reveal" style={{ "--d": ".24s" }}>
              <div className="k"><span className="tn">04</span>Repeatability</div>
              <h3>A playbook for the next asset</h3>
              <p>The same logic applies wherever imports are costly to move and quick to spoil.</p>
            </div>
          </div>
          <div className="reveal" style={{ marginTop: "56px" }}><Link className="btn btn-primary" href="/investors#enquire">Request the investor briefing <Arrow /></Link></div>
        </div>
      </section>
      <section className="hscroll light" aria-label="Gallery: the farm at work">
        <div className="hs-pin">
          <div className="hs-head">
            <div>
              <div className="sec-label"><b>05</b> See it for yourself</div>
              <h2>Not a rendering. <em>A working farm.</em></h2>
            </div>
            <div className="hs-count"><b>01</b>/ 14 <span className="hs-hint" style={{ marginLeft: "16px" }}>Keep scrolling</span></div>
          </div>
          <div className="hs-track">
            <figure className="hs-card wide">
              <img src={asset("/assets/img/tilapia-school-900.webp")} srcSet={`${asset("/assets/img/tilapia-school-900.webp")} 1200w, ${asset("/assets/img/tilapia-school.webp")} 1920w`} sizes="(max-width: 860px) 86vw, 50vw" alt="A school of red tilapia crowding the surface of a fish tank" loading="lazy" decoding="async" />
              <figcaption><small>Fish</small>The tilapia that feed the system</figcaption>
            </figure>
            <figure className="hs-card">
              <img src={asset("/assets/img/fish-tanks-900.webp")} srcSet={`${asset("/assets/img/fish-tanks-900.webp")} 900w, ${asset("/assets/img/fish-tanks.webp")} 1440w`} sizes="(max-width: 860px) 86vw, 50vw" alt="A grower checking the red tilapia in a tank, fresh water pouring in" loading="lazy" decoding="async" />
              <figcaption><small>Fish house</small>Fresh water into the tanks</figcaption>
            </figure>
            <figure className="hs-card">
              <img src={asset("/assets/img/team-fish-900.webp")} srcSet={`${asset("/assets/img/team-fish-900.webp")} 540w, ${asset("/assets/img/team-fish.webp")} 900w`} sizes="(max-width: 860px) 86vw, 50vw" alt="Three members of the Oribi team smiling as they lift a tilapia from a net" loading="lazy" decoding="async" style={{ objectPosition: "50% 35%" }} />
              <figcaption><small>Hatchery</small>Our own fish, raised on the farm</figcaption>
            </figure>
            <figure className="hs-card">
              <img src={asset("/assets/img/raft-red-900.webp")} srcSet={`${asset("/assets/img/raft-red-900.webp")} 1200w, ${asset("/assets/img/raft-red.webp")} 1920w`} sizes="(max-width: 860px) 86vw, 50vw" alt="A raft of red oak lettuce seedlings being carried by a grower" loading="lazy" decoding="async" />
              <figcaption><small>Seedling house</small>Weekly sowing programme</figcaption>
            </figure>
            <figure className="hs-card">
              <img src={asset("/assets/img/hands-red-900.webp")} srcSet={`${asset("/assets/img/hands-red-900.webp")} 1200w, ${asset("/assets/img/hands-red.webp")} 1920w`} sizes="(max-width: 860px) 86vw, 50vw" alt="Hands planting a red lettuce seedling into a raft" loading="lazy" decoding="async" />
              <figcaption><small>Planting out</small>Placed by hand</figcaption>
            </figure>
            <figure className="hs-card wide">
              <img src={asset("/assets/img/farm-raft-team.webp")} sizes="(max-width: 860px) 86vw, 50vw" alt="Two growers in overalls planting lettuce rafts on the water in the greenhouse" loading="lazy" decoding="async" />
              <figcaption><small>On the rafts</small>Planting out, row by row</figcaption>
            </figure>
            <figure className="hs-card wide">
              <img src={asset("/assets/img/beds-wide-900.webp")} srcSet={`${asset("/assets/img/beds-wide-900.webp")} 1200w, ${asset("/assets/img/beds-wide.webp")} 1920w`} sizes="(max-width: 860px) 86vw, 50vw" alt="Rows of green and red lettuce under the greenhouse roof" loading="lazy" decoding="async" />
              <figcaption><small>Aquaponic greenhouse</small>5,000 m² of floating-raft beds</figcaption>
            </figure>
            <figure className="hs-card wide">
              <img src={asset("/assets/img/spinach-greenhouse.webp")} sizes="(max-width: 860px) 86vw, 50vw" alt="A greenhouse bed of spinach, broad leaves filling the rows under the roof" loading="lazy" decoding="async" />
              <figcaption><small>Spinach</small>Leafy greens, under cover all year</figcaption>
            </figure>
            <figure className="hs-card wide">
              <img src={asset("/assets/img/harvest-crates-900.webp")} srcSet={`${asset("/assets/img/harvest-crates-900.webp")} 1200w, ${asset("/assets/img/harvest-crates.webp")} 1920w`} sizes="(max-width: 860px) 86vw, 50vw" alt="Crates of freshly cut frilly and cos lettuce at the packhouse" loading="lazy" decoding="async" />
              <figcaption><small>Harvest</small>Cut in the morning, crated for the packhouse</figcaption>
            </figure>
            <figure className="hs-card">
              <img src={asset("/assets/img/wash-line-900.webp")} srcSet={`${asset("/assets/img/wash-line-900.webp")} 900w, ${asset("/assets/img/wash-line.webp")} 1440w`} sizes="(max-width: 860px) 86vw, 50vw" alt="Frilly lettuce moving up the wash line in the high-care packhouse" loading="lazy" decoding="async" style={{ objectPosition: "50% 70%" }} />
              <figcaption><small>Packhouse</small>Washed, dried and cold-chained</figcaption>
            </figure>
            <figure className="hs-card wide">
              <img src={asset("/assets/img/cos-pack-900.webp")} srcSet={`${asset("/assets/img/cos-pack-900.webp")} 1200w, ${asset("/assets/img/cos-pack.webp")} 2000w`} sizes="(max-width: 860px) 86vw, 50vw" alt="A hand holding a 130 g pillow pack of cos lettuce in a store fridge" loading="lazy" decoding="async" />
              <figcaption><small>Packed</small>Washed and ready to eat</figcaption>
            </figure>
            <figure className="hs-card">
              <img src={asset("/assets/img/spinach-shelf-900.webp")} srcSet={`${asset("/assets/img/spinach-shelf-900.webp")} 540w, ${asset("/assets/img/spinach-shelf.webp")} 900w`} sizes="(max-width: 860px) 86vw, 50vw" alt="A full retail shelf of spinach pillow packs marked Proudly Namibian" loading="lazy" decoding="async" style={{ objectPosition: "50% 40%" }} />
              <figcaption><small>On the shelf</small>Proudly Namibian</figcaption>
            </figure>
            <figure className="hs-card">
              <img src={asset("/assets/img/top-mint.webp")} sizes="(max-width: 860px) 86vw, 50vw" alt="Fresh mint leaves seen from above" loading="lazy" decoding="async" />
              <figcaption><small>Herbs</small>Mint, grown for clamshell packs</figcaption>
            </figure>
            <figure className="hs-card wide">
              <img src={asset("/assets/img/herbs-shelf-900.webp")} srcSet={`${asset("/assets/img/herbs-shelf-900.webp")} 1200w, ${asset("/assets/img/herbs-shelf.webp")} 1620w`} sizes="(max-width: 860px) 86vw, 50vw" alt="Clamshell packs of rocket, dill, parsley, coriander and Italian parsley on a store shelf" loading="lazy" decoding="async" />
              <figcaption><small>Herbs</small>Clamshells of fresh herbs, in store</figcaption>
            </figure>
          </div>
          <div className="hs-bar"><i></i></div>
        </div>
      </section>
      <section className="section navy">
        <div className="wrap">
          <div className="sec-label reveal"><b>06</b> The record</div>
          <div className="p-head">
            <h2 className="reveal">Five things that are <em>already true.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>None of this is forecast. Each card describes the farm as it stands today, and each can be checked on a site visit.</p>
          </div>
          <div className="thesis five rail" style={{ marginTop: "56px" }}>
            <div className="reveal" style={{ "--d": ".00s" }}>
              <div className="k"><span className="tn">01</span>Proven</div>
              <h3>It works</h3>
              <p>A commercial agri-tech operation that reached scale and supplies retailers every week of the year. Phase 1B, which doubled the aquaponic growing area, completed in 2026.</p>
            </div>
            <div className="reveal" style={{ "--d": ".06s" }}>
              <div className="k"><span className="tn">02</span>Import substitution</div>
              <h3>It replaces imports</h3>
              <p>Washed, packed lettuce that once came from South Africa is now grown in Namibia, at higher quality and at a price we estimate to be 30 to 50% lower.</p>
            </div>
            <div className="reveal" style={{ "--d": ".12s" }}>
              <div className="k"><span className="tn">03</span>One site</div>
              <h3>It is integrated</h3>
              <p>Hatchery, seedlings, growing, soil herbs and packing on one site, with six independent growing systems.</p>
            </div>
            <div className="reveal" style={{ "--d": ".18s" }}>
              <div className="k"><span className="tn">04</span>Traceable</div>
              <h3>It is run on data</h3>
              <p>Every batch is tracked from seed to pack. More than 1,100 batch records and 470 days of packhouse temperature logs since April 2025.</p>
            </div>
            <div className="reveal" style={{ "--d": ".24s" }}>
              <div className="k"><span className="tn">05</span>Compliant</div>
              <h3>It is certified</h3>
              <p>Local GAP certified under Primary Farm Assurance, and a registered producer with the Namibian Agronomic Board. 35 people work on the farm, 22 in permanent jobs.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section market-light" id="market-teaser">
        <div className="wrap">
          <div className="sec-label reveal"><b>07</b> The size of the gap</div>
          <div className="p-head">
            <h2 className="reveal">One farm closed one gap. <em>The gap is continental.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Lettuce in Namibia was the first proof. The same imbalance, food bought far away that could be grown nearby, runs right across Southern Africa and the continent.</p>
          </div>
          <div className="figs" style={{ marginTop: "clamp(40px,5vw,64px)" }}>
            <div className="fig reveal"><Columns size="sm" data={[{ label: "2015", v: 35 }, { label: "2023", v: 75 }]} /><span className="v"><span className="u">US$</span><span data-count="75">75</span><span className="u">bn</span></span><span className="l">Africa's annual food import bill.</span><span className="src">African Development Bank, 2023</span></div>
            <div className="fig reveal" style={{ "--d": ".08s" }}><Waffle size="sm" on={97} accent={3} cols={20} onLabel="Imported" /><span className="v"><span data-count="97">97</span>%</span><span className="l">of the fruit Namibians eat is imported.</span><span className="src">Namibian Agronomic Board, 2026</span></div>
            <div className="fig reveal" style={{ "--d": ".16s" }}><Ring size="sm" value={53} /><span className="v"><span data-count="53">53</span>%</span><span className="l">of Namibia's formal fresh-produce demand is imported.</span><span className="src">Namibian Agronomic Board</span></div>
            <div className="fig reveal" style={{ "--d": ".24s" }}><Stack mini parts={[{ label: "Irrigation", v: 0.6 }, { label: "Mechanisation", v: 0.3 }, { label: "Agro-processing", v: 0.4 }, { label: "Trade facilitation", v: 0.8 }]} /><span className="v"><span className="u">US$</span><span data-count="2.1" data-decimals="1">2.1</span><span className="u">bn</span></span><span className="l">of agri-food investment cases presented for Southern Africa.</span><span className="src">SADC and FAO, Oct 2025</span></div>
          </div>
          <p className="reveal" style={{ marginTop: "40px" }}><Link className="btn btn-line" href="/market">Read the market data <Arrow /></Link></p>
        </div>
      </section>
      <div className="bigtext" aria-hidden="true"><span className="row">Namibia first. <em>Southern Africa next.</em> Namibia first.</span></div>
      <section className="section" id="press">
        <div className="wrap">
          <div className="sec-label reveal"><b>08</b> In the press</div>
          <div className="p-head">
            <h2 className="reveal">What the trade has <em>written about us.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Independent coverage of the farm and of the plans for the next projects, from the horticulture and farming press.</p>
          </div>
          <PressList cols={4} />
          <p className="reveal" style={{ marginTop: "28px" }}><Link className="clink" href="/resources"><span>All coverage, plus our own articles on aquaponics and fresh supply</span><Arrow /></Link></p>
        </div>
      </section>
      <CtaBand number="09" label="The invitation" title={<>The first farm is built. <em>Help build the next.</em></>} secondary={{ href: "/supply", label: "Supply enquiry" }}>
        Oribi is a collective of investors and operators building the region's capacity to grow and process its own food. Further projects are in development. If you are an investor, a development finance institution or an operator who sees the same gap, the conversation starts with a briefing and a walk through the farm.
      </CtaBand>
      <NextUp href="/flagship" title="The flagship farm: a market gap, filled" />
    </>
  );
}
