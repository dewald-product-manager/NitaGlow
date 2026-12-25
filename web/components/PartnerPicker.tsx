'use client';

import type { ReactNode } from 'react';
import { WayCards } from './WayCards';

/* the same four groups as on the home page, from the partner's side; each card opens the enquiry below with that group chosen */
const NDA = 'Detail on projects in development is shared under a non-disclosure agreement.';
const WAYS = [
  { key: 'investor', icon: 'funds', name: 'Investors', cta: 'Start as an investor', img: 'greenhouse-rows', alt: 'Rows of red and green lettuce under cover at the Okahandja farm', bring: 'Strategic or financial capital for the projects in development.', we: 'An operating farm you can inspect and a pipeline built on import gaps that have been sized.' },
  { key: 'development-finance', icon: 'partners', name: 'Development finance', cta: 'Start as a development finance partner', img: 'team-fish', alt: 'Members of the farm team holding a tilapia from the tanks', bring: 'Development finance for projects in development.', we: 'Projects that replace imports, create local jobs and buy from local growers.' },
  { key: 'grower', icon: 'grow', name: 'Operators and growers', cta: 'Start as a grower or operator', img: 'hands-red', alt: 'Hands setting red lettuce seedlings into the growing rafts', bring: 'Supply for the next projects, or the skills to run them.', we: 'A structured project and a route to market around your crop or your skills.' },
  { key: 'off-taker', icon: 'truck', name: 'Off-takers', cta: 'Start as an off-taker', img: 'spinach-shelf', alt: 'A retail shelf stocked with packs of spinach', bring: 'Demand: retail, wholesale or processing that will buy what the projects make.', we: 'Local supply on a shorter road, with fresher product and steadier availability.' },
] as const;

/* the enquiry form below opens with this way already chosen */
const choose = (as: string) => {
  const sel = document.getElementById('f-type') as HTMLSelectElement | null;
  if (!sel) return;
  const want = as.replace(/-/g, ' ').toLowerCase();
  const opt = [...sel.options].find((o) => o.value.toLowerCase().replace(/-/g, ' ').startsWith(want));
  if (opt) { sel.value = opt.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
};

export function PartnerPicker({ children }: { children: ReactNode }) {
  return (
    <WayCards
      label="Ways to partner with Oribi"
      ways={WAYS.map((w) => ({
        ...w,
        rows: [['You bring', w.bring], ['Oribi brings', w.we]] as const,
        note: NDA,
        cta: <a className="btn btn-primary" href="#enquiry" onClick={() => choose(w.key)}>{w.cta}</a>,
      }))}
    >
      {children}
    </WayCards>
  );
}
