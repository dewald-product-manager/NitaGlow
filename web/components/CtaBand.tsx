import Link from 'next/link';
import type { ReactNode } from 'react';
import { Arrow } from './Arrow';
import { asset } from '@/lib/site';

type Action = { href: string; label: string };

/* The next step, at the end of every page: a full-width band over the farm's own photograph, the question and its two
   actions together on the left. The enquiry form asks who is writing, so the band needs no separate routes. */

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
        </div>
      </div>
    </section>
  );
}
