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
              <Wordmark />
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
            <mask id="ftType" maskUnits="userSpaceOnUse" x="0" y="20" width="792" height="239"><image href={asset('/assets/img/oribi-type.png')} x="0" y="20" width="792" height="239" /></mask>
            <linearGradient id="ftWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4f4" /><stop offset="0.55" stopColor="#2a86d4" /><stop offset="1" stopColor="#0c5aa6" /></linearGradient>
            <linearGradient id="ftDrop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fa3e3" /><stop offset="1" stopColor="#1290dc" /></linearGradient>
            <linearGradient id="ftLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#82c63f" /><stop offset="1" stopColor="#4f9e26" /></linearGradient>
          </defs>
          <g mask="url(#ftType)">
            <rect x="0" y="0" width="792" height="300" className="fg-dry" />
            <g className="fg-water">
              <path className="fg-w2" d="M-400 18C-300 -8 -200 44 -100 18S100 -8 200 18S400 44 500 18S700 -8 800 18S1000 44 1100 18S1300 -8 1400 18V420H-400Z" />
              <path className="fg-w1" d="M-400 24C-320 4 -240 44 -160 24S0 4 80 24S240 44 320 24S480 4 560 24S720 44 800 24S960 4 1040 24S1200 44 1280 24V420H-400Z" fill="url(#ftWater)" />
            </g>
          </g>
          <g transform="translate(832 20) scale(1.245)">
            <circle className="fg-disc" cx="96" cy="96" r="94" />
            <g className="fg-rings"><ellipse cx="92" cy="152" rx="20" ry="5" /><ellipse cx="92" cy="152" rx="20" ry="5" /></g>
            <path className="fg-drop" d="M97.5 30.2C91 36 84 45 78 52.5C71 62 66 69 62 76.2C56 87 50 100 48.8 112.8L49.200 119.200C56 118.600 64 119.500 70.800 122C79 126 86 135 89.800 145C93 137 97 133 103.800 128C112 122 124 118.600 145.500 119.800C146.500 112 143 100 139.800 91.200C134 78 127 67 119.800 57.200C112 47 104 37 97.500 30.200Z" fill="url(#ftDrop)" />
            <path className="fg-leaf l" d="M45.200 123C48 132 53 139.500 59.200 145.800C66 151.500 76 152.800 84.800 149.800C78 141 70 133 60.200 128.800C70 130.500 79 138 87 146.500C85 138 78 129 71 125C63 121.500 54 121 45.200 123Z" fill="url(#ftLeaf)" />
            <path className="fg-leaf r" d="M146 123.500C139 121.600 126 121.500 116.500 124.200C108 127 101 134 96.200 140C92 147 90 152 89.200 156.200C93 152 97 147.500 101 143.800C108 138 116 133 125.800 130.200C115 136 104 144 92.500 159.500C100 162.500 111 162 123.800 156.500C133 151 141 140 146 123.500Z" fill="url(#ftLeaf)" />
          </g>
        </svg>
      </div>
    </footer>
  );
}
