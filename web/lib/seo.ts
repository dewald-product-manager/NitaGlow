import type { Metadata } from 'next';
import { asset, icon, siteUrl } from './site';

/** The share image: the Okahandja farm from the air, above the Oribi wordmark. The one before it (og-oribi.jpg) stays for links already shared. */
const OG_IMAGE = '/assets/img/og-oribi-2026.jpg';

/**
 * One way to describe a page to search engines and link previews: its canonical address, title and description, and
 * the same title, description and image for LinkedIn, email and messaging previews.
 */
export function pageMeta({ path, title, description, image = OG_IMAGE }: { path: string; title: string; description: string; image?: string }): Metadata {
  const url = asset(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'Oribi',
      locale: 'en_GB',
      title,
      description,
      url,
      images: [{ url: asset(image), width: 1200, height: 630, alt: 'The Oribi farm outside Okahandja, Namibia, from the air' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [asset(image)] },
  };
}

/** Who Oribi is, for search engines: the organisation and the website, on every page. */
export function organisationGraph() {
  const root = new URL(asset('/'), siteUrl).toString();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${root}#organization`,
        name: 'Oribi',
        alternateName: 'Oribi Namibia',
        url: root,
        logo: { '@type': 'ImageObject', url: new URL(icon('app-icon-512.png'), siteUrl).toString(), width: 512, height: 512 },
        image: new URL(asset(OG_IMAGE), siteUrl).toString(),
        description:
          'Oribi builds and operates food production and processing in Namibia that replaces imports. Its first asset, outside Okahandja, supplies Namibia’s major retailers every week of the year.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit 4, Mandela Offices, Corner of Nelson Mandela and Simón Bolívar Street',
          addressLocality: 'Windhoek',
          addressCountry: 'NA',
        },
        areaServed: [
          { '@type': 'Country', name: 'Namibia' },
          { '@type': 'Place', name: 'Southern African Development Community (SADC)' },
        ],
        knowsAbout: [
          'Agribusiness investment in Namibia',
          'Agribusiness investment in Southern Africa',
          'Food import substitution',
          'Food security',
          'Agro-processing',
          'Commercial horticulture',
          'Aquaponics',
          'Food processing',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            telephone: '+264831666301',
            url: new URL(asset('/supply#order'), siteUrl).toString(),
            areaServed: 'NA',
            availableLanguage: ['English'],
          },
          {
            '@type': 'ContactPoint',
            contactType: 'partnerships and investment',
            url: new URL(asset('/contact#partnerships'), siteUrl).toString(),
            availableLanguage: ['English'],
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${root}#website`,
        url: root,
        name: 'Oribi',
        inLanguage: 'en-GB',
        publisher: { '@id': `${root}#organization` },
      },
    ],
  };
}
