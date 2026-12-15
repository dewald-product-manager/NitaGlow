/**
 * The portfolio at a glance, as a ruled ledger: one row per holding, with its sector, status, where it stands and its
 * funding position, each holding linking to its own page. Every entry restates what the project cards and project pages already say; nothing new is claimed.
 */
import Link from 'next/link';
import { Arrow } from './Arrow';

const ROWS = [
  { href: '/flagship', name: 'The Okahandja farm', sector: 'Fresh produce, aquaponics', status: 'Operating', since: 'Since Sep 2023', stage: 'Phase 1B construction completed', stageWhen: 'Apr 2026', funding: 'Funded', fundingWhen: 'Nov 2022, Oct 2025', on: true },
  { href: '/projects#potato', name: 'Potato processing', sector: 'Food processing', status: 'In development', since: 'Feasibility 2026', stage: 'Regulatory, with Supply next', stageWhen: 'Q1 2027', funding: 'Target', fundingWhen: 'Q3 2027', on: false },
  { href: '/projects#fish', name: 'Fish feed production', sector: 'Aquaculture feed', status: 'In development', since: 'Feasibility complete', stage: 'Technical partners', stageWhen: 'Now', funding: 'Target', fundingWhen: '2028/2029', on: false },
];

export function PortfolioLedger() {
  return (
    <div className="ledger reveal" role="region" aria-label="The portfolio at a glance">
      <table>
        <caption>The portfolio at a glance</caption>
        <thead>
          <tr>
            <th scope="col">Holding</th>
            <th scope="col">Sector</th>
            <th scope="col">Status</th>
            <th scope="col">Where it stands</th>
            <th scope="col">Funding</th>
          </tr>
        </thead>
        <tbody data-deck="" data-deck-label="The portfolio at a glance">
          {ROWS.map((r) => (
            <tr key={r.name}>
              <th scope="row"><Link className="lg-name" href={r.href}><span>{r.name}</span><Arrow /></Link></th>
              <td data-label="Sector">{r.sector}</td>
              <td data-label="Status"><span className={`lg-status${r.on ? ' on' : ''}`}>{r.status}</span><small>{r.since}</small></td>
              <td data-label="Where it stands">{r.stage}<small>{r.stageWhen}</small></td>
              <td data-label="Funding">{r.funding}<small>{r.fundingWhen}</small></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
