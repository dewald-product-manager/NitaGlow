import Link from 'next/link';
import { asset } from '@/lib/site';
import { NavIcon } from './NavIcon';

/** App-style bottom bar on phones: the four places most visitors want, with the Oribi mark in the middle as the way to partner with us. */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Quick links">
      <Link href="/" data-nav="/" data-exact="">
        <NavIcon name="home" />
        <span>Home</span>
      </Link>
      <Link href="/projects" data-nav="/projects">
        <NavIcon name="projects" />
        <span>Projects</span>
      </Link>
      <Link className="tab-cta" href="/investors" data-nav="/investors" aria-label="Partner with us">
        <span className="tab-cta-dot" aria-hidden="true">
          <img src={asset('/assets/img/oribi-icon.png')} alt="" width={30} height={30} />
        </span>
        <span>Partner</span>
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
