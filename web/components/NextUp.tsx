import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

/* A Namibian landscape closes every page, chosen by where the visitor goes next. */
const lands: Record<string, string> = {
  '/flagship': 'hz-dunes-panorama',
  '/projects': 'hz-dune-crest',
  '/market': 'hz-dunes-soft',
  '/investors': 'hz-big-dune',
  '/about': 'hz-dunes-cloud',
  '/contact': 'hz-camelthorn',
  '/supply': 'hz-sossus-range',
  '/': 'hz-pink-dune',
};

export function NextUp({ href, title, land: pick }: { href: string; title: string; land?: string }) {
  const land = pick ?? lands[href] ?? (href.startsWith('/resources') ? 'hz-dunes-soft' : 'hz-dunes-panorama');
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
          srcSet={`${asset(`/assets/img/${land}-1280.webp`)} 1280w, ${asset(`/assets/img/${land}.webp`)} 1920w`}
          sizes="(max-width: 860px) 180vw, 100vw"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </>
  );
}
