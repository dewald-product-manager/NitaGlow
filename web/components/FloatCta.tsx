import Link from 'next/link';
import { Arrow } from './Arrow';

const Face = () => (
  <>
    <span className="fc-text">Potato processing, Namibia</span>
    <span className="fc-go"><Arrow /></span>
  </>
);

/** Small persistent invitation, shown once the visitor is past the opening screen: one line, set like the header button. */
export function FloatCta() {
  return (
    <Link className="float-cta" href="/projects#potato" aria-label="Our next project: potato processing in Namibia, in development">
      <Face />
      {/* the same words on white, for dark ground, and in the hover colours: each is wiped in over the one below */}
      <span className="fc-face fc-white" aria-hidden="true"><Face /></span>
      <span className="fc-face fc-hover" aria-hidden="true"><Face /></span>
    </Link>
  );
}
