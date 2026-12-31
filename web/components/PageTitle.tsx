'use client';

import Link from 'next/link';
import { useSelectedLayoutSegments } from 'next/navigation';
import { NavIcon } from './NavIcon';

/** The page that was built, not the address in the bar. On "page not found" the two differ (the same page answers every
    missing address), and a title drawn from the address would make React throw the page away and draw it again. */
const useRoute = () => `/${useSelectedLayoutSegments().join('/')}`;

/** On phones and tablets the top bar names the page you are on, beside the logo, as an app's title bar does. */
const titles: [string, string][] = [
  ['/flagship', 'The farm'], ['/produce', 'Produce'], ['/supply', 'Supply'], ['/about', 'About'], ['/contact', 'Contact'],
];

export function PageTitle() {
  const path = useRoute();
  const hit = titles.find(([p]) => path === p || path.startsWith(`${p}/`));
  return hit ? <span className="hd-title" aria-hidden="true">{hit[1]}</span> : null;
}

/* pages that sit under another one. The six pages are all at the top, so there are none today; when a second project is
   real and the farm moves under a Projects page, add it here */
const parents: [RegExp, string, string][] = [];

/** The way back up, at the left of the phone's top bar, on pages that sit under another. */
export function BackLink() {
  const path = useRoute();
  const hit = parents.find(([re]) => re.test(path));
  return hit ? <Link className="hd-back" href={hit[1]} aria-label={`Back to ${hit[2]}`}><NavIcon name="back" size={24} /></Link> : null;
}

/** The one action in the phone's top bar leads to the right form: the one on this page if there is one, otherwise the
    contact form with "I am" already filled in where the page makes it clear. */
export function HeaderCta() {
  const path = useRoute();
  const buyer = /^\/(produce|supply)/.test(path);
  const href = buyer ? '/contact?as=off-taker#enquiry' : '/contact#enquiry';
  const label = buyer ? 'Supply enquiry' : path === '/contact' ? 'Enquire' : 'Talk to us';
  return <Link className="hd-cta" href={href}>{label}</Link>;
}
