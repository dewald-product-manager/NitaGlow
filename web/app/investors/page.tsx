import type { Metadata } from 'next';
import { HeroArt, heroFig } from '@/components/HeroArt';
import { HeroInside } from '@/components/HeroInside';
import Link from 'next/link';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Arrow } from '@/components/Arrow';
import { MilestoneIcon } from '@/components/MilestoneIcon';
import { PartnerPicker } from '@/components/PartnerPicker';
import { Portfolio } from '@/components/Portfolio';
import { NextUp } from '@/components/NextUp';
import { asset } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Namibia Agribusiness Investment | Oribi Namibia',
  description:
    'Explore Oribi Namibia’s operating Okahandja farm and food-processing pipeline. Strategic investors, DFIs and project partners are invited to start a conversation.',
  keywords: [
    'Namibia agribusiness investment',
    'agribusiness investment Namibia',
    'Namibia food processing investment',
    'Namibia development finance agriculture',
    'Namibia import substitution projects',
  ],
  alternates: { canonical: asset('/investors') },
  openGraph: {
    type: 'website',
    siteName: 'Oribi Namibia',
    title: 'Namibia Agribusiness Investment | Oribi Namibia',
    description:
      'Explore the operating Okahandja farm and Oribi Namibia’s food-processing pipeline. Strategic investors, DFIs and project partners are invited.',
    url: asset('/investors'),
    images: [asset('/assets/img/farm-illustration-og.jpg')],
  },
};

export default function Page() {
  return (
    <>
      <section className="page-hero hero-ed">
        <HeroArt animal="springbok" bird />
        <div className="wrap">
          <div className="eyebrow reveal">Partner with us</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Agribusiness investment in Namibia, built on operating proof.</h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Oribi Namibia identifies food imports and develops locally built, locally run production and processing to replace them. The Okahandja farm has supplied Namibian retailers since 2023; potato processing and fish-feed production are the next projects in development.</p>
          <div className="hero-actions reveal" style={{ "--d": ".24s" }}><a className="btn btn-primary" href="#enquiry">Start a conversation <Arrow /></a> <Link className="btn btn-ghost" href="/projects">See the projects</Link></div>
          <dl className="hero-stats reveal" style={{ "--d": ".32s" }}>
            <div><dt>Under cover</dt><dd><span data-count="9800" data-format="group">9,800</span> m²</dd></div>
            <div><dt>Plants a week</dt><dd><span data-count="12000" data-format="group">12,000</span>+</dd></div>
            <div><dt>Supplying since</dt><dd>2023</dd></div>
            <div><dt>In development</dt><dd>2 projects</dd></div>
          </dl>
        </div>
        <HeroInside className="page-inside" title="On this page" fig={heroFig("springbok")} items={[
          { href: '#track-record', title: 'Operating proof and pipeline', note: 'One operating asset, two projects in development' },
          { href: '#looking-for', title: 'What Oribi looks for', note: 'Partners for the next gap' },
          { href: '#investment-context', title: 'Namibia investment context', note: 'Market demand, policy direction and project realities' },
          { href: '#process', title: 'How a conversation works', note: 'From first message to farm gate' },
          { href: '#enquiry-section', title: 'Start a conversation', note: 'Tell us what you are looking at' },
        ]} />
      </section>

      <section className="section navy pf-sec" id="track-record">
        <div className="wrap">
          <div className="sec-label reveal"><b>01</b> Operating proof and pipeline</div>
          <div className="p-head">
            <h2 className="reveal">One operating asset. <em>Two projects in development.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>The farm demonstrates Oribi’s ability to build and operate local food production. The projects below are at different stages; dates are targets, not commitments.</p>
          </div>
          <Portfolio />
        </div>
      </section>

      <section className="section" id="looking-for">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> What Oribi looks for</div>
          <div className="p-head">
            <h2 className="reveal">Partners for the <em>next gap.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>Every project needs capital, people who can run it, growers who can supply it and buyers who will take what it makes. Choose who you are.</p>
          </div>
          <PartnerPicker />
        </div>
      </section>

      <section className="section tint" id="investment-context">
        <div className="wrap">
          <div className="sec-label reveal"><b>03</b> Namibia investment context</div>
          <div className="p-head">
            <h2 className="reveal">Market demand, <em>policy direction and project realities.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>These indicators help explain the opportunity. They are context, not a forecast of returns or a guarantee of demand for any individual project.</p>
          </div>
          <ul className="facts detailed-facts reveal" style={{ marginTop: "36px" }}>
            <li>
              <span>Greenfield FDI performance</span>
              <span>Namibia ranked second globally in the 2026 fDi Intelligence index for greenfield FDI relative to economy size; this is a country-wide ranking, not an agribusiness ranking. <a href="https://thebrief.com.na/2026/07/namibia-ranks-second-globally-for-greenfield-foreign-investment/" target="_blank" rel="noopener noreferrer">The Brief, reporting the index</a></span>
            </li>
            <li>
              <span>Agriculture’s contribution to GDP</span>
              <span>Published estimates vary: Namibia&apos;s High Commission reports around 5.1%; the U.S. International Trade Administration reported just over 4% over the five years to February 2024, excluding fishing. <a href="https://www.nhcdelhi.com/agricultural-sector/" target="_blank" rel="noopener noreferrer">Namibia High Commission</a> · <a href="https://www.trade.gov/country-commercial-guides/namibia-agricultural-sector" target="_blank" rel="noopener noreferrer">U.S. International Trade Administration</a></span>
            </li>
            <li>
              <span>Policy direction</span>
              <span>Namibia’s 2024 Strategy for the Transformation of the Agri-Food Sector sets objectives around investment, productivity, competitive value chains and food security. <a href="https://www.nafsan.org/wp-content/uploads/2024/11/Final_MAWLR-STAS-Document-2024-web-quality.pdf" target="_blank" rel="noopener noreferrer">Government of Namibia, STAS (2024)</a></span>
            </li>
            <li>
              <span>Market Share Promotion</span>
              <span>The NAB’s 47% minimum is calculated by monetary value per quarter and is a prerequisite for unrestricted horticulture imports. It supports demand for local produce but does not guarantee a project-specific off-take agreement. <a href="https://www.nab.com.na/horticulture/market-share-price/" target="_blank" rel="noopener noreferrer">Namibian Agronomic Board</a></span>
            </li>
            <li>
              <span>Import gaps</span>
              <span>Oribi estimates frozen-fries imports at about 4,800 tonnes a year, based on NAB data for 2023/24. The NAB has reported that about 97% of fruit consumed is imported. <a href="/projects#potato">Potato project</a> · <a href="https://thebrief.com.na/2026/02/namibia-imports-97-of-its-fruit-spends-n224m-annually-on-apples-bananas-and-citrus/" target="_blank" rel="noopener noreferrer">The Brief, citing the NAB</a></span>
            </li>
            <li>
              <span>Agricultural land and foreign investment</span>
              <span>Namibia’s Agricultural (Commercial) Land Reform Act regulates acquisition of agricultural land by foreign nationals and certain long-term occupation rights. Requirements depend on the land and transaction structure; obtain current Namibian legal advice before structuring a purchase or lease. <a href="https://www.npc.gov.na/wp-content/uploads/2022/06/1995-Commercial-Land-Reform-Act.pdf" target="_blank" rel="noopener noreferrer">Act 6 of 1995</a></span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section tint" id="process">
        <div className="wrap">
          <div className="sec-label reveal"><b>04</b> How a conversation works</div>
          <div className="p-head">
            <h2 className="reveal">From first message to <em>farm gate.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>A conversation, a visit and the information you need to decide, at your own pace.</p>
          </div>
          <ol className="stepper">
            <li className="reveal" style={{ "--d": ".00s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="sign" size={30} /></span>
              <span className="tl-when">Step 1</span>
              <h3>Enquire</h3>
              <p>Tell us who you are and what you are looking at, using the form below.</p>
            </li>
            <li className="reveal" style={{ "--d": ".08s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="study" size={30} /></span>
              <span className="tl-when">Step 2</span>
              <h3>Introduce</h3>
              <p>A short call with the Oribi team to understand what you are looking for.</p>
            </li>
            <li className="reveal" style={{ "--d": ".16s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="truck" size={30} /></span>
              <span className="tl-when">Step 3</span>
              <h3>Visit</h3>
              <p>See the farm at Okahandja, by appointment, and meet the people who run it.</p>
            </li>
            <li className="reveal" style={{ "--d": ".24s" }}>
              <span className="sp-art" aria-hidden="true"><MilestoneIcon name="check" size={30} /></span>
              <span className="tl-when">Step 4</span>
              <h3>Review</h3>
              <p>Project information is shared on request, under a non-disclosure agreement and subject to documentation.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" id="enquiry-section">
        <div className="wrap split top">
          <div className="sticky-col">
            <div className="sec-label reveal"><b>05</b> Start a conversation</div>
            <h2 className="reveal">Tell us what you <em>are looking at.</em></h2>
            <p className="muted reveal">Your enquiry starts a conversation. A member of the Oribi team replies personally, usually with a short introductory call and, where it fits, a farm visit.</p>
            <p className="reveal" style={{ marginTop: "28px" }}><Link className="clink" href="/contact"><span>Prefer to call or write? See our direct details</span><Arrow /></Link></p>
          </div>
          <EnquiryForm />
        </div>
      </section>
      <NextUp href="/resources" title="Resources and press" />
    </>
  );
}
