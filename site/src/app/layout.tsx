import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { AnnouncementBar } from "@/components/announcement-bar";
import { RevealObserver } from "@/components/reveal";
import { TabBar } from "@/components/tab-bar";
import { CheckoutFooter, HideInCheckout } from "@/components/checkout-chrome";
import { JsonLd } from "@/components/json-ld";
import { BRAND, SITE } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "NitaGlow | Considered skin, for every tone. Vivanté skincare in South Africa",
    template: "%s | NitaGlow",
  },
  description:
    "Vivanté cosmeceutical skincare, curated by Dr. Aniali. Vitamin C, vitamin A, tinted SPF in seven shades and routines for every skin concern, with free WhatsApp advice. Delivered across South Africa.",
  openGraph: {
    siteName: "NitaGlow",
    locale: "en_ZA",
    type: "website",
    images: [{ url: "/images/editorial/portrait-profile.jpg", width: 2400, height: 3360, alt: BRAND.tagline }],
  },
  icons: { icon: "/images/site/nitaglow-icon.png", apple: "/images/site/nitaglow-icon.png" },
};

export const viewport: Viewport = {
  // Status bar matches the ink announcement bar at the very top of the page
  themeColor: "#161a33",
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${fraunces.variable} ${instrument.variable} antialiased`}>
      <body className="pb-tabbar flex min-h-dvh flex-col lg:pb-0">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "OnlineStore",
                "@id": `${SITE.url}/#org`,
                name: SITE.name,
                url: SITE.url,
                logo: `${SITE.url}/nitaglow-logo.svg`,
                slogan: BRAND.tagline,
                email: SITE.email,
                telephone: SITE.phone,
                areaServed: "ZA",
                currenciesAccepted: "ZAR",
                contactPoint: { "@type": "ContactPoint", telephone: SITE.phone, email: SITE.email, contactType: "customer service", areaServed: "ZA" },
              },
              { "@type": "WebSite", "@id": `${SITE.url}/#site`, name: SITE.name, url: SITE.url, publisher: { "@id": `${SITE.url}/#org` }, inLanguage: "en-ZA" },
            ],
          }}
        />
        <CartProvider>
          <HideInCheckout>
            <AnnouncementBar />
          </HideInCheckout>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <HideInCheckout replacement={<CheckoutFooter />}>
            <Footer />
          </HideInCheckout>
          <CartDrawer />
          <WhatsAppButton />
          <TabBar />
          <RevealObserver />
        </CartProvider>
      </body>
    </html>
  );
}
