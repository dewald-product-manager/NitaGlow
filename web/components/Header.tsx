import Link from 'next/link';
import { Arrow } from './Arrow';
import { Wordmark } from './Brand';
import { nav } from '@/lib/site';

/* Icons shown beside each item when the menu opens as a sheet on phones and tablets. */
const navIcon: Record<string, React.ReactNode> = {
  '/about': <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M16 5.5a3 3 0 0 1 0 5.5M17.5 14c1.7.6 2.7 2.4 3 5" />,
  '/projects': <path d="M3 19h18M5 19v-7.5C5 8.5 8 6 12 6s7 2.5 7 5.5V19M9 19v-5h6v5" />,
  '/market': <path d="M4 18l5-5 4 3 7-8M15 8h5v5" />,
  '/resources': <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 8h6" />,
  '/contact': <path d="M4 6.5h16v11H4zM4.5 7l7.5 6 7.5-6" />,
};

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
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{navIcon[item.href]}</svg>
              </span>
              <span className="nav-label">{item.label}</span>
              <svg className="nav-go" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 7l5 5-5 5" /></svg>
            </Link>
          ))}
          <Link className="btn btn-primary" href="/investors" data-nav="/investors">
            Partner with us <Arrow />
          </Link>
        </nav>
      </div>
    </header>
  );
}
