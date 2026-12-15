import Link from 'next/link';
import { TabIcon } from './NavIcon';

/** The bottom bar on phones and tablets: always there, always the same five places, named as they are in the menu.
    The farm and produce pages belong to Projects; every other page is reached through, and lights up, Menu.
    Tapping the tab you are already in takes you back to the top of the page; while the menu is open, Menu closes it. */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Quick links">
      <Link href="/" data-nav="/" data-exact="">
        <TabIcon name="home" />
        <span className="tab-t">Home</span>
      </Link>
      <Link href="/projects" data-nav="/projects" data-nav-also="/flagship /produce /supply">
        <TabIcon name="projects" />
        <span className="tab-t">Projects</span>
      </Link>
      <Link href="/investors" data-nav="/investors">
        <TabIcon name="investors" />
        <span className="tab-t">Investors</span>
      </Link>
      <Link href="/about" data-nav="/about">
        <TabIcon name="about" />
        <span className="tab-t">About</span>
      </Link>
      <button className="tab-menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
        <TabIcon name="menu" />
        <span className="tab-t">Menu</span>
      </button>
    </nav>
  );
}
