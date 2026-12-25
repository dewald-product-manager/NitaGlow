import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { Masthead } from '@/components/Masthead';
import { EnquiryForm } from '@/components/EnquiryForm';
import { NextUp } from '@/components/NextUp';
import { salesPhone } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/contact',
  title: 'Contact Oribi: supply, partnerships and investment | Oribi',
  description: 'Reach the right person at Oribi: supply enquiries for retail and food-service buyers, partnerships and investment, and general enquiries. Head office in Windhoek; the farm outside Okahandja can be visited by appointment.',
});

/* The contact page routes each enquiry to the right person (website guidance): supply, partnerships and investment,
   and general, then the Windhoek office and the farm. One form serves all three; ?as= preselects who is writing. */
export default function Page() {
  return (
    <>
      <Masthead
        photo="hands"
        label="Contact"
        title={<>Talk to <em>the people who run it.</em></>}
        lede="Supply, partnerships and investment, or anything else: choose your route, or use the form. Every message is read and answered by the Oribi team."
        actions={<><a className="btn btn-primary" href="#enquiry">Send an enquiry</a> <a className="btn btn-ghost" href={salesPhone.href}>Call sales</a></>}
      />
      <section className="section" id="contact">
        <div className="wrap split top">
          <div className="sticky-col">
            <div className="sec-label reveal">Choose a route</div>
            <div className="locs contact-direct" data-deck="" data-deck-label="Contact routes and addresses">
              <div className="loc reveal" id="supply">
                <h3>Supply</h3>
                <p><a className="clink" href={salesPhone.href}><span>{salesPhone.label}</span></a></p>
                <p><button type="button" className="clink" data-mail="sales"><span>Email us about an order</span></button></p>
                <span className="meta">Retailers, wholesalers and food service. WhatsApp catalogue ordering and the trade presenter on request.</span>
              </div>
              <div className="loc reveal" id="partnerships" style={{ "--d": ".06s" }}>
                <h3>Partnerships and investment</h3>
                <p><a className="clink" href="?as=investor#enquiry"><span>Start a conversation</span></a></p>
                <span className="meta">Handled by conversation, not open solicitation. Investor information on request.</span>
              </div>
              <div className="loc reveal" style={{ "--d": ".12s" }}>
                <h3>General enquiries</h3>
                <p><button type="button" className="clink" data-mail="general"><span>Email the team</span></button></p>
                <span className="meta">Press, visits and everything else</span>
              </div>
              <div className="loc reveal" style={{ "--d": ".18s" }}>
                <h3>Windhoek office</h3>
                <p>Unit 4, Mandela Offices<br />Corner of Nelson Mandela and Simón Bolívar Street<br />Windhoek, Namibia</p>
                <p>P.O. Box 90693, Klein Windhoek</p>
                <span className="meta">Weekdays, by appointment</span>
              </div>
              <div className="loc reveal" style={{ "--d": ".24s" }}>
                <h3>The farm</h3>
                <p>Outside Okahandja, 70 kilometres north of Windhoek on the B1.</p>
                <span className="meta">Visits by appointment</span>
              </div>
            </div>
          </div>
          <div id="enquiry-wrap">
            <div className="sec-label reveal">Send an enquiry</div>
            <EnquiryForm />
          </div>
        </div>
      </section>
      <section className="section tint" id="process">
        <div className="wrap">
          <div className="sec-label reveal">Partnerships and investment</div>
          <div className="p-head">
            <h2 className="reveal">From first message <em>to farm gate.</em></h2>
            <p className="reveal" style={{ "--d": ".08s" }}>A conversation, a visit and the information you need to decide, at your own pace.</p>
          </div>
          <ol className="pl-steps pl-plain reveal" data-deck="" data-deck-label="How a conversation works" style={{ "--n": 4 } as React.CSSProperties}>
            <li><span className="pl-n">01</span><small>Step 1</small><h3>Enquire</h3><span className="pl-note">Tell us who you are and what you are looking at, using the form above.</span></li>
            <li><span className="pl-n">02</span><small>Step 2</small><h3>Introduce</h3><span className="pl-note">A short call with the Oribi team to understand what you are looking for.</span></li>
            <li><span className="pl-n">03</span><small>Step 3</small><h3>Visit</h3><span className="pl-note">See the farm at Okahandja, by appointment, and meet the people who run it.</span></li>
            <li><span className="pl-n">04</span><small>Step 4</small><h3>Review</h3><span className="pl-note">Investor information is shared on request, under a non-disclosure agreement and subject to documentation.</span></li>
          </ol>
        </div>
      </section>
      <NextUp href="/" title="Back to the beginning" />
    </>
  );
}
