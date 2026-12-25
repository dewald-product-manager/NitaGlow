import { asset } from '@/lib/site';
import Link from 'next/link';
import { Logo } from './Brand';
import { Arrow } from './Arrow';

/** A footer link whose label rolls up and is replaced by a copy on hover. */
function FLink({ href, children }: { href: string; children: string }) {
  return (
    <Link className="ft-l" href={href}>
      <span data-t={children}>{children}</span>
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="site-footer ft">
      <div className="wrap">
        <div className="ft-hero">
          <div className="ft-brand">
            <a className="flogo" href={asset('/')} aria-label="Oribi home">
              <Logo id="lg-ft" />
            </a>
            <p>
              Oribi builds and operates food production and processing in Namibia that replaces imports.
            </p>
          </div>
          <Link className="btn btn-ghost ft-cta" href="/contact?as=investor#enquiry">
            Partnerships and investment <Arrow />
          </Link>
        </div>

        <div className="ft-grid">
          <nav aria-label="The farm" className="ft-col">
            <h4>The farm</h4>
            <ul>
              <li><FLink href="/flagship">Okahandja farm</FLink></li>
              <li><FLink href="/produce">Produce</FLink></li>
              <li><FLink href="/supply">Supply</FLink></li>
            </ul>
          </nav>
          <nav aria-label="Oribi" className="ft-col">
            <h4>Oribi</h4>
            <ul>
              <li><FLink href="/about">About</FLink></li>
              <li><FLink href="/contact">Contact</FLink></li>
            </ul>
            <p className="ft-sales">Supply enquiries <a href="tel:+264831666301">+264 831 666 301</a></p>
          </nav>
          <div className="ft-col">
            <h4>Head office</h4>
            <address>
              Unit 4, Mandela Offices
              <br />
              Corner of Nelson Mandela and Simón Bolívar Street
              <br />
              Windhoek, Namibia
            </address>
          </div>
          <div className="ft-col">
            <h4>Assurance</h4>
            <p className="ft-assure">
              Local GAP certified under Primary Farm Assurance.
              <br />
              <span className="ft-nb">Registered producer,</span> Namibian Agronomic Board.
            </p>
          </div>
        </div>

        <div className="ft-notice">
          <h4>Notice</h4>
          <div className="f-bottom">
            <p className="disclaimer">
              This website is for information only. Nothing on it is an offer or an invitation to the public to subscribe for or
              purchase shares, units or any other interest in any Oribi project, and nothing on it is financial advice.
              Participation is discussed privately and is subject to formal documentation. Oribi figures describe capacity and
              structure, not sales results; third-party figures are credited to their sources.
            </p>
          </div>
        </div>

        <div className="legal">
          <span>
            © <span id="yr">2026</span> Oribi. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
