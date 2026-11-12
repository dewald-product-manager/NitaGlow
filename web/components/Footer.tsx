import { asset } from '@/lib/site';
import Link from 'next/link';
import { Wordmark } from './Brand';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="top">
          <div className="f-brand">
            <Link className="flogo" href="/" aria-label="Oribi home">
              <Wordmark />
              <i aria-hidden="true" />
            </Link>
            <p>
              A collective of investors and operators.
              <br />
              Local production and processing that replaces imports.
            </p>
          </div>
          <div>
            <h4>Oribi</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/flagship">The Okahandja farm</Link></li>
              <li><Link href="/market">The opportunity</Link></li>
              <li><Link href="/resources">Resources and press</Link></li>
            </ul>
          </div>
          <div>
            <h4>Work with us</h4>
            <ul>
              <li><Link href="/investors">Partner with us</Link></li>
              <li><Link href="/produce">Our produce</Link></li>
              <li><Link href="/supply">For buyers</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Head office</h4>
            <p>
              Unit 4, Mandela Offices
              <br />
              Corner of Nelson Mandela and Simón Bolívar Street
              <br />
              Windhoek, Namibia
            </p>
          </div>
        </div>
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
        <div className="legal">
          <span>
            © <span id="yr">2026</span> Oribi. All rights reserved.
          </span>
          <span>Local GAP certified under Primary Farm Assurance · Registered producer, Namibian Agronomic Board</span>
        </div>
      </div>
    </footer>
  );
}
