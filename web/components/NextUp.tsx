import Link from 'next/link';
import { Arrow } from './Arrow';

/* Every page closes with a link to the next chapter. */
const pad = (n: number) => String(n).padStart(2, '0');

/* the chapters in reading order: the closing strip shows which one comes next */
const CHAPTERS = ['/', '/about', '/projects', '/flagship', '/market', '/investors', '/resources', '/contact'];

export function NextUp({ href, title }: { href: string; title: string; land?: string }) {
  const chapter = CHAPTERS.indexOf(href);
  return (
    <>
      <section className="next-up" data-nextup>
        <Link className="wrap" href={href}>
          {chapter >= 0 ? (
            <span className="nu-num" aria-hidden="true">
              <b>{pad(chapter + 1)}</b>
              <i>/ {pad(CHAPTERS.length)}</i>
            </span>
          ) : null}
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
