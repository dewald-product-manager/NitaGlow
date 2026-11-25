import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

/* Every page closes on slim strips of the Okahandja farm, fading into the footer. Each page starts
   the sequence on a different photograph, so no two pages end the same way. */
/* greens, water and fish interleaved, so the reel tells the whole system */
const SEQ = [1, 11, 2, 13, 3, 14, 6, 12, 7, 15, 8, 4, 9, 16, 10, 5];
const COUNT = SEQ.length;
const pad = (n: number) => String(n).padStart(2, '0');

/* the chapters in reading order: the closing strip shows which one comes next */
const CHAPTERS = ['/', '/about', '/projects', '/flagship', '/market', '/investors', '/resources', '/contact'];

export function NextUp({ href, title }: { href: string; title: string; land?: string }) {
  const chapter = CHAPTERS.indexOf(href);
  const start = [...href].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % COUNT;
  const order = Array.from({ length: COUNT }, (_, i) => SEQ[(start + i) % COUNT]);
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
          <span className="eyebrow-n">Next</span>
          <strong className="nu-title">{title}</strong>
          <span className="go" aria-hidden="true">
            <svg className="nu-ring" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" pathLength="1" />
            </svg>
            <span className="go-a"><Arrow /></span>
            <span className="go-b"><Arrow /></span>
          </span>
          <span className="nu-peek" aria-hidden="true">
            <img src={asset(`/assets/img/strip-${pad(order[0])}.webp`)} alt="" width={320} height={400} loading="lazy" decoding="async" />
          </span>
        </Link>
      </section>
      <div className="farm-strips reveal" aria-hidden="true">
        <div className="fs-viewport"><div className="fs-track">
          {[...order, ...order, ...order].map((n, i) => (
            <span className="fs" key={i} style={{ '--i': Math.min(i, 14) } as React.CSSProperties}>
              <img src={asset(`/assets/img/strip-${pad(n)}.webp`)} alt="" width={320} height={400} loading="lazy" decoding="async" />
            </span>
          ))}
        </div></div>
      </div>
    </>
  );
}
