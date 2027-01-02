import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawerLoader } from "@/components/cart-drawer-loader";
import { GlobalSheetsLoader } from "@/components/global-sheets-loader";
import { RevealObserver } from "@/components/reveal";
import { TabBar } from "@/components/tab-bar";
import { NitaAssistantLoader } from "@/components/nita-assistant-loader";
import { CheckoutFooter, HideInCheckout } from "@/components/checkout-chrome";
import { JsonLd } from "@/components/json-ld";
import { BRAND, SITE } from "@/data/site";
import "./globals.css";
import "./studio-shapes.css";
import "./refinement.css";

const bodoni = localFont({
  src: [
    { path: "./fonts/storefront/BodoniModa_400Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/storefront/BodoniModa_400Regular_Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-bodoni",
  adjustFontFallback: false,
  display: "swap",
});

const dm = localFont({
  src: [
    { path: "./fonts/storefront/DMSans_400Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/storefront/DMSans_700Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-dm",
  adjustFontFallback: false,
  display: "swap",
});

// Keep the full character sets available for names and user-entered text.
const bodoniExtended = localFont({
  src: [
    { path: "./fonts/BodoniModa_400Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/BodoniModa_400Regular_Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-bodoni-extended",
  declarations: [{ prop: "unicode-range", value: "U+0100-03FF,U+1E00-22FF,U+25CA,U+2761,U+F8E8-F8E9,U+FB01-FB02" }],
  preload: false,
  display: "swap",
});

const dmExtended = localFont({
  src: [
    { path: "./fonts/DMSans_400Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/DMSans_700Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-dm-extended",
  declarations: [{ prop: "unicode-range", value: "U+0100-03FF,U+1E00-22FF,U+25CA,U+FB01-FB02" }],
  preload: false,
  display: "swap",
});

const PREVIEW = process.env.NEXT_PUBLIC_SITE_PREVIEW === "1";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  // Preview deployments stay out of search results until launch.
  ...(PREVIEW ? { robots: { index: false, follow: false } } : {}),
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
    // CONFIRM: AI flat lay (Round 3). Check the labels against the real packs before launch.
    images: [{ url: "/og/share.jpg", width: 1200, height: 630, alt: "Nita Glow: Vivanté serums and moisturiser with a protea bud" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/share.jpg"] },
};

export const viewport: Viewport = {
  // Status bar matches the paper header at the very top of the page
  themeColor: "#fbf9f5",
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${bodoni.variable} ${dm.variable} ${bodoniExtended.variable} ${dmExtended.variable} antialiased`}>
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
        {PREVIEW && (
          <p className="bg-ink px-4 py-2 text-center text-[0.8125rem] text-porcelain">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              Order on WhatsApp: {SITE.phone}
            </a>
          </p>
        )}
        <CartProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <HideInCheckout replacement={<CheckoutFooter />}>
            <Footer />
          </HideInCheckout>
          <CartDrawerLoader />
          <GlobalSheetsLoader />
          <TabBar />
          <NitaAssistantLoader />
          <RevealObserver />
        </CartProvider>
      </body>
    </html>
  );
}
