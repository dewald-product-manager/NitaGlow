import Link from 'next/link';
import { TabIcon } from './NavIcon';

/** The bottom bar on phones and tablets: always there, always the same five places, named as they are in the menu.
    Home, the farm, the range and supply sit in the bar; About and Contact are reached through, and light up, Menu.
    Tapping the tab you are already in takes you back to the top of the page; while the menu is open, Menu closes it. */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Quick links">
      <Link href="/" data-nav="/" data-exact="">
        <TabIcon name="home" />
        <span className="tab-t">Home</span>
      </Link>
      <Link href="/flagship" data-nav="/flagship">
        <TabIcon name="leaf" />
        <span className="tab-t">The farm</span>
      </Link>
      <Link href="/produce" data-nav="/produce">
        <TabIcon name="grow" />
        <span className="tab-t">Produce</span>
      </Link>
      <Link href="/supply" data-nav="/supply">
        <TabIcon name="truck" />
        <span className="tab-t">Supply</span>
      </Link>
      <button className="tab-menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
        <TabIcon name="menu" />
        <span className="tab-t">Menu</span>
      </button>
    </nav>
  );
}
