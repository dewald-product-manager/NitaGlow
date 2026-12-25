/** Site-wide settings. Values come from environment variables at build time. */

/** Path prefix when the site is served from a sub-folder. Empty on www.oribi.com.na. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Public address of the site, used for absolute links in social previews. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.oribi.com.na';

/** Base address of the enquiry API. When empty, the form runs in preview mode and sends nothing. */
export const enquiryApi = process.env.NEXT_PUBLIC_ENQUIRY_API ?? '';


/** Prefixes a file in /public with the base path, for plain <img> tags and CSS masks. */
export function asset(path: string): string {
  return `${basePath}${path}`;
}

/** The tab and home-screen icons. Browsers keep pictures from this site for a month, so raise the number when the drawing changes. */
export function icon(file: string): string {
  return `${asset('/assets/img/' + file)}?v=2`;
}

/** The six pages, as the website guidance sets them: Home, the flagship, Produce, Supply, About and Contact. */
export const nav = [
  { href: '/flagship', label: 'Okahandja farm' },
  { href: '/produce', label: 'Produce' },
  { href: '/supply', label: 'Supply' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

/** The one sales line, for buyers. */
export const salesPhone = { href: 'tel:+264831666301', label: '+264 831 666 301' };
