import Link from 'next/link';

const icon = {
  home: <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" />,
  farm: <path d="M3 19h18M5 19v-7.5C5 8.5 8 6 12 6s7 2.5 7 5.5V19M9 19v-5h6v5" />,
  produce: <path d="M12 20c-4.5 0-7-3.2-7-7.2C5 8 8.5 4.6 12 4c3.5.6 7 4 7 8.8 0 4-2.5 7.2-7 7.2zM12 20V10m0 4-3-2.5m3 5.5 3.5-3" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
};

function Icon({ d }: { d: keyof typeof icon }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon[d]}
    </svg>
  );
}

/** App-style bottom bar on phones: the four places most visitors want, with the briefing in the middle. */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Quick links">
      <Link href="/" data-nav="/" data-exact="">
        <Icon d="home" />
        <span>Home</span>
      </Link>
      <Link href="/flagship" data-nav="/flagship">
        <Icon d="farm" />
        <span>The farm</span>
      </Link>
      <Link className="tab-cta" href="/investors#enquire">
        <span className="tab-cta-dot" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
        </span>
        <span>Briefing</span>
      </Link>
      <Link href="/produce" data-nav="/produce">
        <Icon d="produce" />
        <span>Produce</span>
      </Link>
      <button className="tab-menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
        <Icon d="menu" />
        <span>Menu</span>
      </button>
    </nav>
  );
}
