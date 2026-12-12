import Link from 'next/link';
import { Arrow } from './Arrow';

/* Every page closes with a link to the next chapter. */

export function NextUp({ href, title }: { href: string; title: string; land?: string }) {
  return (
    <>
      <section className="next-up" data-nextup>
        <Link className="wrap" href={href}>
          <span className="eyebrow-n">Next chapter</span>
          <strong className="nu-title">{title}</strong>
          <span className="go" aria-hidden="true">
            <svg className="nu-ring" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" pathLength="1" />
            </svg>
            <span className="go-a"><Arrow /></span>
            <span className="go-b"><Arrow /></span>
          </span>
        </Link>
      </section>
    </>
  );
}
