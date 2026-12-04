/* The globe above "The proof": it turns from the Atlantic to Africa as the reader scrolls and settles on Namibia, with
   the Southern African Development Community drawn in. lib/globe.ts draws it; this is the frame and its labels. */
import { Mark } from './Mark';

export function Globe() {
  return (
    <figure className="globe reveal" data-globe aria-label="A globe that turns to southern Africa and settles on Namibia, with the sixteen SADC member states highlighted">
      <span className="gb-stars" aria-hidden="true" />
      <span className="gb-sun" aria-hidden="true" />
      <span className="gb-clouds" aria-hidden="true" />
      <span className="gb-pin" aria-hidden="true"><i><Mark id="farm" size={30} /></i><span><b>Oribi farm</b>Okahandja, Namibia</span></span>
      <figcaption className="gb-cap">
        <span className="gb-k">Global outlook, Namibian ground</span>
        <span className="gb-l"><i className="sadc" />SADC: 16 member states<i className="nam" />Oribi, Okahandja</span>
      </figcaption>
    </figure>
  );
}
