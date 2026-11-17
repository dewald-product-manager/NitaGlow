import Link from 'next/link';
import { Arrow } from './Arrow';
import { Wordmark } from './Brand';
import { nav, enquiryInbox } from '@/lib/site';
import { NavIcon, iconFor } from './NavIcon';

export function Header() {
  return (
    <header className="site-header" id="top">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Oribi home">
          <Wordmark />
          <i className="brand-rule" aria-hidden="true" />
        </Link>
        <button className="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
          <span />
        </button>
        <nav className="nav" id="nav" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} data-nav={item.href}>
              <span className="nav-ico" aria-hidden="true">
                <NavIcon name={iconFor[item.href]} />
              </span>
              <span className="nav-label">{item.label}</span>
              <svg className="nav-go" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 7l5 5-5 5" /></svg>
            </Link>
          ))}
          <Link className="btn btn-primary" href="/investors" data-nav="/investors">
            Partner with us <Arrow />
          </Link>
          <p className="nav-foot">
            <span>General enquiries</span>
            <a href={`mailto:${enquiryInbox}`}>{enquiryInbox}</a>
          </p>
        </nav>
      </div>
    </header>
  );
}
