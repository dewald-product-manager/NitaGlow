import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/EnquiryForm';
import { NextUp } from '@/components/NextUp';
import { enquiryInbox } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact | Oribi',
  description: 'Send Oribi an enquiry, or reach us directly: general enquiries, buyers and orders, the head office in Windhoek and the farm outside Okahandja, which can be visited by appointment.',
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow reveal">Contact</div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>Talk to <em>the people who run it.</em></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>Use the form, or reach us directly. Every message is read and answered by the Oribi team.</p>
        </div>
      </section>
      <section className="section" id="contact">
        <div className="wrap split top">
          <div className="sticky-col">
            <div className="sec-label reveal"><b>01</b> Direct details</div>
            <div className="locs contact-direct">
              <div className="loc reveal">
                <h3>General enquiries</h3>
                <p><a className="clink" href={`mailto:${enquiryInbox}`}><span>{enquiryInbox}</span></a></p>
                <span className="meta">Partnerships, press, visits and everything else</span>
              </div>
              <div className="loc reveal" style={{ "--d": ".06s" }}>
                <h3>Buyers and orders</h3>
                <p>Clifford Steyn, General Manager</p>
                <p><a className="clink" href="tel:+264831666301"><span>+264 831 666 301</span></a><br /><a className="clink" href="mailto:clifford.steyn@oribi.com.na"><span>clifford.steyn@oribi.com.na</span></a></p>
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
