/** "On shelf at": the retailers in plain text, as the website guidance asks until each has approved its logo in writing.
    Stores served through the Namibia Fresh Produce Market are not named separately. */
export const retailers = ['Checkers, through Freshmark', 'SPAR', 'Food Lover’s Market', 'Metro', 'Namibia Fresh Produce Market'];

export function ShelfNames({ id = 'shelf', lead = 'On shelf at' }: { id?: string; lead?: string }) {
  return (
    <section className="section shelf-names" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <h2 className="sec-label reveal" id={`${id}-h`}>{lead}</h2>
        <ul className="sn-list reveal">
          {retailers.map((r) => <li key={r}>{r}</li>)}
        </ul>
        <p className="sn-note reveal">Every week of the year, across Namibia.</p>
      </div>
    </section>
  );
}
