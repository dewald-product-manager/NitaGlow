import Link from 'next/link';
import { Arrow } from './Arrow';
import { Wordmark } from './Brand';
import { asset } from '@/lib/site';
import { nav } from '@/lib/site';
import { NavIcon, iconFor } from './NavIcon';
import { PageTitle } from './PageTitle';

/* home and the farm's own pages: in the phone menu only, the desktop bar stays with the six main places */
const farm = [
  { href: '/flagship', label: 'The Okahandja farm', icon: 'leaf' },
  { href: '/produce', label: 'Our produce', icon: 'grow' },
  { href: '/supply', label: 'For buyers', icon: 'truck' },
] as const;

export function Header() {
  return (
    <header className="site-header on-light tone-light" id="top">
      <div className="wrap">
        <a className="brand" href={asset('/')} aria-label="Oribi home">
          <Wordmark mark />
          <i className="brand-rule" aria-hidden="true" />
        </a>
        <PageTitle />
        <Link className="hd-cta" href="/contact#enquiry">Talk to us</Link>
        <nav className="nav" id="nav" aria-label="Main">
          <div className="nav-sheet-head">
            <span>Explore Oribi</span>
            <button className="nav-close" type="button" aria-label="Close menu">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <Link className="nav-farm" href="/" data-nav="/" data-exact="">
            <span className="nav-ico" aria-hidden="true">
              <NavIcon name="home" />
            </span>
            <span className="nav-label">Home</span>
          </Link>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} data-nav={item.href}>
              <span className="nav-ico" aria-hidden="true">
                <NavIcon name={iconFor[item.href]} />
              </span>
              <span className="nav-label">{item.label}</span>
              <svg className="nav-go" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 7l5 5-5 5" /></svg>
            </Link>
          ))}
          {farm.map((item) => (
            <Link key={item.href} className="nav-farm" href={item.href} data-nav={item.href}>
              <span className="nav-ico" aria-hidden="true">
                <NavIcon name={item.icon} />
              </span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
          <Link className="btn btn-primary" href="/investors#enquiry-section">
            Start a conversation <Arrow />
          </Link>
          <p className="nav-foot">
            <span>General enquiries</span>
            <button type="button" data-mail="general">Email the team</button>
          </p>
        </nav>
      </div>
    </header>
  );
}
