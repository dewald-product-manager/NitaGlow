import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';
import '@/styles/mobile/core.css';
import '@/styles/mobile/home.css';
import '@/styles/mobile/about-projects.css';
import '@/styles/mobile/investors-resources.css';
import '@/styles/mobile/market-supply.css';
import '@/styles/mobile/farm-produce.css';
import '@/styles/mobile/show.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatCta } from '@/components/FloatCta';
import { BackTop } from '@/components/BackTop';
import { TabBar } from '@/components/TabBar';
import { InkFilter } from '@/components/Icon';
import { Effects } from '@/components/Effects';
import { asset, enquiryApi, siteUrl } from '@/lib/site';
import { organisationGraph } from '@/lib/seo';

const fonts =
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Newsreader:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap';
/* the wordmark's face: Gloock, cut to the letters of ORIBI (3 KB) and served from the site itself, preloaded and declared
   inline so the logo draws with the first paint instead of waiting on two requests to Google */
const logoFont = asset('/assets/fonts/gloock-oribi.woff2');
const logoFace = `@font-face{font-family:'Gloock';font-style:normal;font-weight:400;font-display:block;src:url(${logoFont}) format('woff2');unicode-range:U+42,U+49,U+4F,U+52}`;
const turnstileSiteKey = enquiryApi ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Oribi',
  description:
    'Oribi builds and operates food production and processing in Namibia that replaces imports, and is building the next projects across Southern Africa.',
  icons: { icon: [{ url: asset('/assets/img/favicon.svg'), type: 'image/svg+xml' }, { url: asset('/assets/img/favicon.png'), sizes: '64x64', type: 'image/png' }], apple: asset('/assets/img/apple-touch-icon.png') },
  openGraph: { type: 'website', siteName: 'Oribi', locale: 'en_GB', images: [{ url: asset('/assets/img/og-oribi.jpg'), width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  manifest: asset('/manifest.webmanifest'),
  appleWebApp: { capable: true, title: 'Oribi', statusBarStyle: 'default' },
};

export const viewport: Viewport = { themeColor: '#131313', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={fonts} />
        <link rel="preload" href={logoFont} as="font" type="font/woff2" crossOrigin="" />
        <style dangerouslySetInnerHTML={{ __html: logoFace }} />
        {turnstileSiteKey ? (
          <script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            async
            defer
          />
        ) : null}
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationGraph()) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatCta />
        <BackTop />
        <TabBar />
        <InkFilter />
        <Effects />
      </body>
    </html>
  );
}
