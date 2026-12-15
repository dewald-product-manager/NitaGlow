import Link from 'next/link';
import { NavIcon } from './NavIcon';

/** The bottom bar on phones and tablets: always there, always the same five places, named as they are in the menu.
    The farm and produce pages belong to Projects; every other page is reached through, and lights up, Menu. */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Quick links">
      <Link href="/" data-nav="/" data-exact="">
        <NavIcon name="home" />
        <span>Home</span>
      </Link>
      <Link href="/projects" data-nav="/projects" data-nav-also="/flagship /produce /supply">
        <NavIcon name="projects" />
        <span>Projects</span>
      </Link>
      <Link href="/investors" data-nav="/investors">
        <NavIcon name="funds" />
        <span>Investors</span>
      </Link>
      <Link href="/about" data-nav="/about">
        <NavIcon name="about" />
        <span>About</span>
      </Link>
      <button className="tab-menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
        <NavIcon name="menu" />
        <span>Menu</span>
      </button>
    </nav>
  );
}
