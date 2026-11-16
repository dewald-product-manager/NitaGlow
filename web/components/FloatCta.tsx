import Link from 'next/link';
import { Arrow } from './Arrow';

/** Small persistent invitation, shown once the visitor is past the opening screen. */
export function FloatCta() {
  return (
    <Link className="float-cta" href="/projects#potato" aria-label="Our next project: potato processing in Namibia, in development">
      <span className="fc-text">
        <small><i className="fc-live" aria-hidden="true" />Next project · In development</small>
        Potato processing, Namibia
      </span>
      <span className="fc-go">
        <Arrow />
      </span>
    </Link>
  );
}
