import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, DM_Sans } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { GlobalSheets } from "@/components/global-sheets";
import { RevealObserver } from "@/components/reveal";
import { TabBar } from "@/components/tab-bar";
import { NitaAssistant } from "@/components/nita-assistant";
import { CheckoutFooter, HideInCheckout } from "@/components/checkout-chrome";
import { JsonLd } from "@/components/json-ld";
import { BRAND, SITE } from "@/data/site";
import "./globals.css";
import "./studio-shapes.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  style: ["normal", "italic"],
  display: "swap",
});

const dm = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Nita Glow | Skincare that fits you. Vivanté skincare in South Africa",
    template: "%s | Nita Glow",
  },
  description:
    "Vivanté cosmeceutical skincare and Vitality supplements, chosen for your skin. Vitamin C, vitamin A, tinted SPF in seven shades and routines for every skin need, with free WhatsApp advice. Courier and Pargo delivery across South Africa.",
  openGraph: {
    siteName: "Nita Glow",
    locale: "en_ZA",
    type: "website",
    images: [{ url: "/studio/portraits/owner.webp", width: 2490, height: 1080, alt: BRAND.tagline }],
  },
};

export const viewport: Viewport = {
  // Status bar matches the paper header at the very top of the page
  themeColor: "#fbf9f5",
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${bodoni.variable} ${dm.variable} antialiased`}>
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
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <HideInCheckout replacement={<CheckoutFooter />}>
            <Footer />
          </HideInCheckout>
          <CartDrawer />
          <GlobalSheets />
          <TabBar />
          <NitaAssistant />
          <RevealObserver />
        </CartProvider>
      </body>
    </html>
  );
}
