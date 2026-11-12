import Link from 'next/link';
import { Arrow } from './Arrow';

/** Small persistent invitation, shown once the visitor is past the opening screen. */
export function FloatCta() {
  return (
    <Link className="float-cta" href="/projects#pipeline">
      <span className="fc-text">
        <small><i className="fc-live" aria-hidden="true" />Potato processing · in development</small>
        See what we are building next
      </span>
      <span className="fc-go">
        <Arrow />
      </span>
    </Link>
  );
}
