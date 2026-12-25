import { coverage } from './Press';
import { ArrowOut } from './Arrow';

/** "In the press": one line of links under the team, as the website guidance asks, in place of a press page. */
export function PressLine() {
  return (
    <section className="section press-line" id="press" aria-labelledby="pl-h">
      <div className="wrap">
        <h2 className="sec-label reveal" id="pl-h">In the press</h2>
        <ul className="prl-line reveal">
          {coverage.slice(0, 4).map((c) => (
            <li key={c.url}>
              <a href={c.url} target="_blank" rel="noopener">
                <small>{c.pub}</small>
                <span>{c.title}</span>
                <ArrowOut />
                <span className="vh"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="sn-note reveal">Reports published by third parties. Oribi is not responsible for their content.</p>
      </div>
    </section>
  );
}
