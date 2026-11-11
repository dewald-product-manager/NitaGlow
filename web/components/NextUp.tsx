import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

/* A Namibian landscape closes every page, chosen by where the visitor goes next. */
const lands: Record<string, string> = {
  '/flagship': 'hz-dunes-panorama',
  '/market': 'hz-dunes-soft',
  '/investors': 'hz-plains',
  '/about': 'hz-dunes-cloud',
  '/contact': 'hz-deadvlei-tree',
  '/supply': 'hz-deadvlei',
  '/': 'hz-plains',
};

export function NextUp({ href, title }: { href: string; title: string }) {
  const land = lands[href] ?? (href.startsWith('/resources') ? 'hz-dunes-soft' : 'hz-dunes-panorama');
  return (
    <>
      <section className="next-up">
        <Link className="wrap" href={href}>
          <span className="eyebrow-n">Next</span>
          <strong>{title}</strong>
          <span className="go" aria-hidden="true">
            <span className="go-a"><Arrow /></span>
            <span className="go-b"><Arrow /></span>
          </span>
        </Link>
      </section>
      <div className={`horizon ${land}`} aria-hidden="true">
        <img
          className="hz-land"
          src={asset(`/assets/img/${land}.webp`)}
          srcSet={`${asset(`/assets/img/${land}-1280.webp`)} 1280w, ${asset(`/assets/img/${land}.webp`)} 2560w`}
          sizes="(max-width: 860px) 180vw, 100vw"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </>
  );
}
