import { asset } from '@/lib/site';
import Link from 'next/link';
import { Wordmark } from './Brand';
import { BUCK_SOLID } from './Symbol';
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
              <img src={asset('/assets/img/terrahealthtech-white.svg')} alt="Terrahealthtech" width={1197} height={816} loading="lazy" />
            </a>
          </div>
        </div>

        <div className="legal">
          <span>
            © <span id="yr">2026</span> Oribi. All rights reserved.
          </span>
        </div>
      </div>
      <div className="ft-giant" aria-hidden="true">
        <svg viewBox="0 0 1090 300" focusable="false">
          <defs>
            <mask id="ftType" maskUnits="userSpaceOnUse" x="-5" y="65" width="792" height="239"><image href={asset('/assets/img/oribi-type.png')} x="-5" y="65" width="792" height="239" /></mask>
            <linearGradient id="ftInk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8d6e6" stopOpacity="0.2" /><stop offset="0.55" stopColor="#8fa6c0" stopOpacity="0.11" /><stop offset="1" stopColor="#5d7896" stopOpacity="0.04" /></linearGradient>
          </defs>
          <g mask="url(#ftType)">
            <rect x="-5" y="0" width="800" height="320" fill="url(#ftInk)" />
          </g>
          <g transform="translate(803 -32.9) scale(3.395)">
            <path className="fg-buck" d={BUCK_SOLID} fillRule="evenodd" fill="url(#ftInk)" />
          </g>
        </svg>
      </div>
    </footer>
  );
}
