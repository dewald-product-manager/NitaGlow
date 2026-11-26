import Link from 'next/link';
import type { ReactNode } from 'react';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

type Action = { href: string; label: string };

/* The next step, at the end of every page: a full-width band over the farm's own water, with the question on the left
   and the ways in on the right, on dark glass. The four routes go straight to the enquiry form with the right type
   already chosen. */
const ROUTES: Action[] = [
  { href: '/contact?as=investor#enquiry', label: 'Investor' },
  { href: '/contact?as=development-finance#enquiry', label: 'Development finance' },
  { href: '/contact?as=grower#enquiry', label: 'Grower or operator' },
  { href: '/contact?as=off-taker#enquiry', label: 'Off-taker' },
];

export function CtaBand({
  number,
  label = 'Next step',
  title,
  children,
  primary = { href: '/contact?as=investor#enquiry', label: 'Talk to us about a project' },
  secondary,
  image = 'tilapia-school-900.webp',
}: {
  number?: string;
  label?: string;
  title: ReactNode;
  children: ReactNode;
  primary?: Action;
  secondary?: Action;
  image?: string;
}) {
  return (
    <section className="cta-end cta-full" style={{ '--cb': `url(${asset(`/assets/img/${image}`)})` } as React.CSSProperties}>
      <span className="cb-bg" aria-hidden="true" />
      <span className="cb-light" aria-hidden="true" />
      <div className="wrap cb-in">
        <div className="cb-copy reveal">
          <div className="sec-label">
            {number && <b>{number}</b>} {label}
          </div>
          <h2>{title}</h2>
          <p>{children}</p>
        </div>
        <div className="cb-glass reveal" style={{ '--d': '.12s' } as React.CSSProperties}>
          <span className="cb-k">Start here</span>
          <div className="actions">
            <Link className="btn btn-primary" href={primary.href}>
              {primary.label} <Arrow />
            </Link>
            {secondary && (
              <Link className="btn btn-ghost" href={secondary.href}>
                {secondary.label}
              </Link>
            )}
          </div>
          <span className="cb-k sub">Or go straight to your enquiry as</span>
          <ul className="cb-routes">
            {ROUTES.map((r) => (
              <li key={r.label}><Link href={r.href}>{r.label}<Arrow /></Link></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
