/**
 * Under a row of cards on wide screens: which card is at the front, how far along the row is, and a button each way.
 * lib/slider.ts keeps all three in step with the row; phones hide this and use their own pager (lib/deck.ts).
 */
const Chevron = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <path d={back ? 'M12.5 4.5 7 10l5.5 5.5' : 'M7.5 4.5 13 10l-5.5 5.5'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function SliderRail({ total }: { total: number }) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <div className="pc-rail">
      <span className="pc-n" aria-hidden="true"><b>01</b> / {pad(total)}</span>
      <span className="pc-bar" aria-hidden="true"><i /></span>
      <span className="pc-go">
        <button type="button" aria-label="Previous card" aria-disabled="true"><Chevron back /></button>
        <button type="button" aria-label="Next card"><Chevron /></button>
      </span>
    </div>
  );
}
