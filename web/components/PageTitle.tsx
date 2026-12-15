'use client';

import { usePathname } from 'next/navigation';

/** On phones and tablets the top bar names the page you are on, beside the logo, as an app's title bar does. */
const titles: [string, string][] = [
  ['/about', 'About'], ['/projects', 'Projects'], ['/market', 'Opportunity'], ['/investors', 'Investors'], ['/resources', 'Resources'],
  ['/contact', 'Contact'], ['/flagship', 'The farm'], ['/produce', 'Produce'], ['/supply', 'For buyers'],
];

export function PageTitle() {
  const path = usePathname() ?? '/';
  const hit = titles.find(([p]) => path === p || path.startsWith(`${p}/`));
  return hit ? <span className="hd-title" aria-hidden="true">{hit[1]}</span> : null;
}
