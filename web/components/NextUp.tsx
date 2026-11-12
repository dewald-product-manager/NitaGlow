import Link from 'next/link';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

/* Every page closes on a slim strip of the farm itself, fading into the footer. */
export function NextUp({ href, title }: { href: string; title: string; land?: string }) {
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
      <div className="farm-strip" aria-hidden="true">
        <img src={asset('/assets/img/aerial-2026.webp')} srcSet={`${asset('/assets/img/aerial-2026-900.webp')} 1200w, ${asset('/assets/img/aerial-2026.webp')} 1600w`} sizes="100vw" alt="" loading="lazy" decoding="async" />
      </div>
    </>
  );
}
