import Link from 'next/link';
import { Arrow } from './Arrow';
import { salesPhone } from '@/lib/site';

/** The contact band: the supply route and the partnerships route side by side. Investment is handled by conversation,
    not open solicitation, with investor information on request (website guidance, "Investment enquiries"). */
export function Routes({ title = true }: { title?: boolean }) {
  return (
    <section className="section routes" id="routes" aria-labelledby="rt-h">
      <div className="wrap">
        <div className="sec-label reveal">Contact</div>
        <h2 className={title ? 'reveal' : 'vh'} id="rt-h">Two routes, <em>one team.</em></h2>
        <div className="rt-grid">
          <article className="rt-card reveal">
            <span className="rt-k">Supply</span>
            <h3>Retail and food-service buyers</h3>
            <p>Year-round programmes, custom packs and short lead times, with one person who answers the phone.</p>
            <div className="rt-actions">
              <a className="btn btn-primary" href={salesPhone.href}>Call {salesPhone.label} <Arrow /></a>
              <Link className="btn btn-line" href="/supply#order">Supply enquiry</Link>
            </div>
          </article>
          <article className="rt-card reveal" style={{ '--d': '.08s' } as React.CSSProperties}>
            <span className="rt-k">Partnerships and investment</span>
            <h3>Investors, funders and partners</h3>
            <p>Handled by conversation, one at a time. Investor information on request.</p>
            <div className="rt-actions">
              <Link className="btn btn-primary" href="/contact?as=investor#enquiry">Start a conversation <Arrow /></Link>
              <Link className="btn btn-line" href="/about">Who is behind Oribi</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
