import Link from 'next/link';
import { Arrow } from './Arrow';

/** Small persistent invitation, shown once the visitor is past the opening screen: one line, set like the header button. */
export function FloatCta() {
  return (
    <Link className="float-cta" href="/projects#potato" aria-label="Our next project: potato processing in Namibia, in development">
      <span className="fc-text">Potato processing, Namibia</span>
      <span className="fc-go">
        <Arrow />
      </span>
    </Link>
  );
}
