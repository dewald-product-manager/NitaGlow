import type { Metadata } from 'next';
import Link from 'next/link';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Arrow } from '@/components/Arrow';
import { Icon } from '@/components/Icon';
import { NextUp } from '@/components/NextUp';
import { asset } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Investors and partners | Oribi Namibia',
  description: 'Explore Oribi in Namibia: an operating aquaponic farm and food-production and processing projects in development. Connect about investment and partnerships.',
  alternates: { canonical: asset('/investors') },
  openGraph: {
    type: 'website',
    siteName: 'Oribi',
    title: 'Investors and partners | Oribi Namibia',
    description: 'Explore the Okahandja farm, projects in development and partnerships in Namibian food production and processing.',
    url: asset('/investors'),
    images: [asset('/assets/img/farm-illustration-og.jpg')],
  },
};

export default function Page() {
  return (
    <>
      <section className="page-hero has-img">
        <div className="bg" data-parallax="0.1"><img src={asset("/assets/img/farm-illustration.webp")} srcSet={`${asset("/assets/img/farm-illustration-900.webp")} 1200w, ${asset("/assets/img/farm-illustration.webp")} 1600w`} sizes="100vw" alt="Illustration of the Okahandja farm from the air: the greenhouse, net house, water storage and solar field" fetchPriority="high" decoding="async" /></div>
        <div className="wrap">
          <div className="eyebrow reveal">Partner with us</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Start with a farm <em>you can inspect.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>The Okahandja farm has supplied Namibian retailers since late 2023. Potato processing is in development. We are looking for the partners who will help build what comes next.</p>
          <div className="hero-actions reveal" style={{ "--d": ".24s" }}><a className="btn btn-primary" href="#enquiry">Start a conversation <Arrow /></a> <Link className="btn btn-ghost" href="/projects">See the projects</Link></div>
        </div>
      </section>

      <section className="section" id="looking-for">
        <div className="wrap split">
          <div>
            <div className="sec-label reveal"><b>01</b> What Oribi looks for</div>
            <h2 className="reveal">Partners for the <em>next gap.</em></h2>
            <p className="lead reveal">Every project needs capital, people who can run it, growers who can supply it and buyers who will take what it makes.</p>
            <p className="muted reveal">Detail on projects in development is shared under a non-disclosure agreement.</p>
          </div>
          <div className="pillars">
            <div className="card pillar reveal">
              <span className="ico-chip"><Icon name="chart" /></span>
              <div><span className="k">Investors</span><p>Strategic and financial investors for the projects in development.</p></div>
            </div>
            <div className="card pillar reveal" style={{ "--d": ".06s" }}>
              <span className="ico-chip"><Icon name="globe" /></span>
              <div><span className="k">Development finance</span><p>Institutions that fund projects which replace imports, create local jobs and buy from local growers.</p></div>
            </div>
            <div className="card pillar reveal" style={{ "--d": ".12s" }}>
              <span className="ico-chip"><Icon name="sprout" /></span>
              <div><span className="k">Operators and growers</span><p>Growers who can supply the next projects, and operators who can run them.</p></div>
            </div>
            <div className="card pillar reveal" style={{ "--d": ".18s" }}>
              <span className="ico-chip"><Icon name="store" /></span>
              <div><span className="k">Off-takers</span><p>Retailers, wholesalers and processors who will buy what our projects make.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tint" id="process">
        <div className="wrap">
          <div className="sec-label reveal"><b>02</b> How a conversation works</div>
          <div className="p-head">
            <h2 className="reveal">From first message to <em>farm gate.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>A conversation, a visit and the information you need to decide, at your own pace.</p>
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
              <p>Project information is shared on request, under a non-disclosure agreement and subject to documentation.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" id="enquiry-section">
        <div className="wrap split top">
          <div className="sticky-col">
            <div className="sec-label reveal"><b>03</b> Start a conversation</div>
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
