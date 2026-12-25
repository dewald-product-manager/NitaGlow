/** The proof strip: four numbers, no adjectives, as the website guidance sets them for the home page. Capacity, never
    weekly sales; the price effect is labelled as Oribi's estimate. Large numerals with a short label under each. */
const figures = [
  { fig: <><span data-count="9500" data-format="group">9,500</span><small> m²</small></>, label: 'under cover' },
  { fig: <><span data-count="12000" data-format="group">12,000</span>+</>, label: 'lettuce plants planted out a week, at capacity' },
  { fig: <><small>up to </small><span data-count="90">90</span>%</>, label: 'less water than field farming' },
  { fig: <><span data-count="30">30</span>–<span data-count="50">50</span>%</>, label: 'cheaper fancy lettuce since late 2023, by Oribi’s estimate' },
];

export function ProofStrip() {
  return (
    <section className="section proof-strip" id="proof" aria-labelledby="ps-h">
      <div className="wrap">
        <h2 className="vh" id="ps-h">The proof, in four numbers</h2>
        <ul className="ps-row">
          {figures.map((f, i) => (
            <li key={i} className="reveal" style={{ '--d': `${i * 0.06}s` } as React.CSSProperties}>
              <b className="ps-fig">{f.fig}</b>
              <span className="ps-label">{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
