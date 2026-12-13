import { asset } from '@/lib/site';
import Link from 'next/link';
import { Wordmark } from './Brand';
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
            <Link className="flogo" href="/" aria-label="Oribi home">
              <svg className="ft-mark" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                <g fill="currentColor"><path d="M244 16v228H16A228 228 0 0 1 244 16z" /><path d="M268 16a228 228 0 0 1 228 228H268z" /><path d="M16 268h228v228A228 228 0 0 1 16 268z" /></g>
                <path fill="#b7c9a8" d="M268 268h228a228 228 0 0 1-228 228z" />
              </svg>
              <Wordmark id="oribi-logo-ft" />
              <i aria-hidden="true" />
            </Link>
            <p>
              A collective of investors and operators. Local production and processing that replaces imports.
            </p>
          </div>
          <Link className="btn btn-ghost ft-cta" href="/investors">
            Partner with us <Arrow />
          </Link>
        </div>

        <div className="ft-grid">
          <nav aria-label="Oribi" className="ft-col">
            <h4><b>01</b>Oribi</h4>
            <ul>
              <li><FLink href="/about">About</FLink></li>
              <li><FLink href="/projects">Projects</FLink></li>
              <li><FLink href="/flagship">The Okahandja farm</FLink></li>
              <li><FLink href="/market">The opportunity</FLink></li>
              <li><FLink href="/resources">Resources and press</FLink></li>
            </ul>
          </nav>
          <nav aria-label="Work with us" className="ft-col">
            <h4><b>02</b>Work with us</h4>
            <ul>
              <li><FLink href="/investors">Partner with us</FLink></li>
              <li><FLink href="/produce">Our produce</FLink></li>
              <li><FLink href="/supply">For buyers</FLink></li>
              <li><FLink href="/contact">Contact</FLink></li>
            </ul>
          </nav>
          <div className="ft-col">
            <h4><b>03</b>Head office</h4>
            <address>
              Unit 4, Mandela Offices
              <br />
              Corner of Nelson Mandela and Simón Bolívar Street
              <br />
              Windhoek, Namibia
            </address>
          </div>
          <div className="ft-col">
            <h4><b>04</b>Assurance</h4>
            <p className="ft-assure">
              Local GAP certified under Primary Farm Assurance.
              <br />
              Registered producer, Namibian Agronomic Board.
            </p>
          </div>
        </div>

        <div className="ft-notice">
          <h4><b>05</b>Notice</h4>
          <div className="f-bottom">
            <p className="disclaimer">
              This website is for information only. Nothing on it is an offer or an invitation to the public to subscribe for or
              purchase shares, units or any other interest in any Oribi project, and nothing on it is financial advice.
              Participation is discussed privately and is subject to formal documentation. Oribi figures describe capacity and
              structure, not sales results; third-party figures are credited to their sources.
            </p>
            <a className="made-by" href="https://www.terrahealthtech.co.za" target="_blank" rel="noopener">
              <span>Website by</span>
              <img src={asset('/assets/img/crafted-white.svg')} alt="Crafted" width={354} height={100} loading="lazy" />
            </a>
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
