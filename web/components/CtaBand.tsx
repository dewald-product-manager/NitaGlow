import Link from 'next/link';
import type { ReactNode } from 'react';
import { Arrow } from './Arrow';
import { Band } from './Band';

type Action = { href: string; label: string };

/* The next step, at the end of every page: the question and its two actions on beige, beside one of the farm's own
   photographs. The enquiry form asks who is writing, so the band needs no separate routes. */

export function CtaBand({
  label = 'Next step',
  title,
  children,
  primary = { href: '/contact?as=investor#enquiry', label: 'Talk to us about a project' },
  secondary,
  image = 'tilapia-school.webp',
  focus,
}: {
  label?: string;
  title: ReactNode;
  children: ReactNode;
  primary?: Action;
  secondary?: Action;
  image?: string;
  focus?: string;
}) {
  return (
    <Band className="bd-next" image={image} focus={focus}>
      <div className="reveal">
        <div className="sec-label">{label}</div>
        <h2>{title}</h2>
        <p className="bd-p">{children}</p>
        <div className="bd-actions">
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
    </Band>
  );
}
