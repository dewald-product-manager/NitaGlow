import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

/* A Namibian landscape closes every page, chosen by where the visitor goes next. */
const lands: Record<string, string> = {
  '/flagship': 'land-dunes-panorama',
  '/market': 'land-dunes-soft',
  '/investors': 'land-plains',
  '/about': 'land-dunes-cloud',
  '/contact': 'land-quiver-dusk',
  '/supply': 'land-deadvlei',
  '/': 'land-plains',
};

export function NextUp({ href, title }: { href: string; title: string }) {
  const land = lands[href] ?? (href.startsWith('/resources') ? 'land-dunes-soft' : 'land-dunes-panorama');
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
        <div className="hz-img" data-parallax="0.06">
          <img
            src={asset(`/assets/img/${land}.jpg`)}
            srcSet={`${asset(`/assets/img/${land}-1280.jpg`)} 1280w, ${asset(`/assets/img/${land}.jpg`)} 2560w`}
            sizes="100vw"
            alt=""
            width={2560}
            height={974}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </>
  );
}
