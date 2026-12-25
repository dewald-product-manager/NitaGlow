import Link from 'next/link';
import { Arrow } from './Arrow';

const Face = () => (
  <>
    <span className="fc-text">Supply enquiry</span>
    <span className="fc-go"><Arrow /></span>
  </>
);

/** Small persistent invitation, shown once the visitor is past the opening screen: one line, set like the header button.
    It leads buyers to the sales contact, the route the guidance puts beside "See the flagship". */
export function FloatCta() {
  return (
    <Link className="float-cta" href="/supply#order" aria-label="Supply enquiry: talk to the Oribi sales team">
      <Face />
      {/* the same words on white, for dark ground, and in the hover colours: each is wiped in over the one below */}
      <span className="fc-face fc-white" aria-hidden="true"><Face /></span>
      <span className="fc-face fc-hover" aria-hidden="true"><Face /></span>
    </Link>
  );
}
