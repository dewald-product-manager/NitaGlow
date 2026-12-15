import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { HeroArt, heroFig } from '@/components/HeroArt';
import { HeroInside } from '@/components/HeroInside';
import { EnquiryForm } from '@/components/EnquiryForm';
import { NextUp } from '@/components/NextUp';

export const metadata: Metadata = pageMeta({
  path: '/contact',
  title: 'Contact | Oribi',
  description: 'Send Oribi an enquiry, or reach us directly: general enquiries, buyers and orders, the head office in Windhoek and the farm outside Okahandja, which can be visited by appointment.',
});

export default function Page() {
  return (
    <>
      <section className="page-hero hero-ed">
        <HeroArt animal="eagle" />
        <div className="wrap">
          <div className="eyebrow reveal">Contact</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Talk to <em>the people who run it.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Use the form, or reach us directly. Every message is read and answered by the Oribi team.</p>
        </div>
        <HeroInside className="page-inside" title="On this page" fig={heroFig("eagle")} items={[
          { href: '#contact', title: 'Direct details', note: 'General enquiries' },
          { href: '#enquiry-wrap', title: 'Send an enquiry', note: 'Tell us what you have in mind' },
        ]} />
      </section>
      <section className="section" id="contact">
        <div className="wrap split top">
          <div className="sticky-col">
            <div className="sec-label reveal"><b>01</b> Direct details</div>
            <div className="locs contact-direct" data-deck="" data-deck-label="Direct contact details">
              <div className="loc reveal">
                <h3>General enquiries</h3>
                <p><button type="button" className="clink" data-mail="general"><span>Email the team</span></button></p>
                <span className="meta">Partnerships, press, visits and everything else</span>
              </div>
              <div className="loc reveal" style={{ "--d": ".06s" }}>
                <h3>Buyers and orders</h3>
                <p><button type="button" className="clink" data-mail="sales"><span>Email us about an order</span></button></p>
                <span className="meta">Retailers, wholesalers and food service</span>
              </div>
              <div className="loc reveal" style={{ "--d": ".12s" }}>
                <h3>Head office</h3>
                <p>Unit 4, Mandela Offices<br />Corner of Nelson Mandela and Simón Bolívar Street<br />Windhoek, Namibia</p>
                <p>P.O. Box 90693, Klein Windhoek</p>
                <span className="meta">Weekdays, by appointment</span>
              </div>
              <div className="loc reveal" style={{ "--d": ".18s" }}>
                <h3>The farm</h3>
                <p>Outside Okahandja, 70 kilometres north of Windhoek on the B1.</p>
                <span className="meta">Visits by appointment</span>
              </div>
            </div>
          </div>
          <div id="enquiry-wrap">
            <div className="sec-label reveal"><b>02</b> Send an enquiry</div>
            <EnquiryForm />
          </div>
        </div>
      </section>
      <NextUp href="/" title="Back to the beginning" />
    </>
  );
}
