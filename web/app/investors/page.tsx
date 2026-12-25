import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { Masthead, MastheadStats } from '@/components/Masthead';
import Link from 'next/link';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Arrow } from '@/components/Arrow';
import { PartnerPicker } from '@/components/PartnerPicker';
import { PortfolioTimeline } from '@/components/PortfolioTimeline';
import { Indicators } from '@/components/Indicators';
import { PortfolioLedger } from '@/components/PortfolioLedger';
import { NextUp } from '@/components/NextUp';
import { asset } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/investors',
  title: 'Agribusiness investment in Namibia and Southern Africa | Oribi',
  description: 'An operating farm in Namibia since 2023, two food-processing projects in development, and the next projects across Southern Africa. Investors, DFIs and project partners: start a private conversation.',
});

export default function Page() {
  return (
    <>
      <Masthead
        photo="fish"
        label="Partner with us"
        title="Agribusiness investment in Namibia, built on operating proof."
        lede="Oribi Namibia identifies food imports and develops locally built, locally run production and processing to replace them. The Okahandja farm has supplied Namibian retailers since 2023; potato processing and fish-feed production are the next projects in development."
        actions={<><a className="btn btn-primary" href="#enquiry">Start a conversation <Arrow /></a> <Link className="btn btn-ghost" href="/projects">See the projects</Link></>}
      >
        <MastheadStats items={[
          { label: 'Under cover', value: <><span data-count="9800" data-format="group">9,800</span> m²</> },
          { label: 'Plants a week', value: <><span data-count="12000" data-format="group">12,000</span>+</> },
          { label: 'Supplying since', value: '2023' },
          { label: 'In development', value: '2 projects' },
        ]} />
      </Masthead>

      <section className="section navy pf-sec" id="track-record">
        <div className="wrap">
          <div className="sec-label reveal">Operating proof and pipeline</div>
          <div className="p-head">
            <h2 className="reveal">One operating asset. <em>Two projects in development.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>The farm demonstrates Oribi’s ability to build and operate local food production. The projects below are at different stages; dates are targets, not commitments.</p>
          </div>
          <PortfolioTimeline tone="dark" />
          <PortfolioLedger />
        </div>
      </section>

      <section className="section" id="looking-for">
        <div className="wrap">
          <PartnerPicker>
            <div className="sec-label reveal">What Oribi looks for</div>
            <div className="p-head">
              <h2 className="reveal">Partners for the <em>next gap.</em></h2>
              <p className="reveal">Every project needs capital, people who can run it, growers who can supply it and buyers who will take what it makes. Choose who you are.</p>
            </div>
          </PartnerPicker>
        </div>
      </section>

      <section className="section tint" id="investment-context">
        <div className="wrap">
          <div className="sec-label reveal">Namibia investment context</div>
          <div className="p-head">
            <h2 className="reveal">Market demand, <em>policy direction and project realities.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>These indicators help explain the opportunity. They are context, not a forecast of returns or a guarantee of demand for any individual project.</p>
          </div>
          <Indicators />
        </div>
      </section>

      <section className="section tint" id="process">
        <div className="wrap">
          <div className="sec-label reveal">How a conversation works</div>
          <div className="p-head">
            <h2 className="reveal">From first message to <em>farm gate.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>A conversation, a visit and the information you need to decide, at your own pace.</p>
          </div>
          <ol className="pl-steps pl-plain reveal" data-steps data-deck="" data-deck-label="How a conversation works" style={{ "--n": 4 } as React.CSSProperties}>
            <li>
              <span className="pl-n">01</span>
              <small>Step 1</small>
              <h3>Enquire</h3>
              <span className="pl-note">Tell us who you are and what you are looking at, using the form below.</span>
            </li>
            <li>
              <span className="pl-n">02</span>
              <small>Step 2</small>
              <h3>Introduce</h3>
              <span className="pl-note">A short call with the Oribi team to understand what you are looking for.</span>
            </li>
            <li>
              <span className="pl-n">03</span>
              <small>Step 3</small>
              <h3>Visit</h3>
              <span className="pl-note">See the farm at Okahandja, by appointment, and meet the people who run it.</span>
            </li>
            <li>
              <span className="pl-n">04</span>
              <small>Step 4</small>
              <h3>Review</h3>
              <span className="pl-note">Project information is shared on request, under a non-disclosure agreement and subject to documentation.</span>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" id="enquiry-section">
        <div className="wrap split top">
          <div className="sticky-col">
            <div className="sec-label reveal">Start a conversation</div>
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
