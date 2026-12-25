import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE } from "@/data/site";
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
    default: "NitaGlow | Vivanté cosmeceutical skincare and supplements",
    template: "%s | NitaGlow",
  },
  description:
    "Shop the full Vivanté cosmeceutical skincare range and Vivanté Vitality supplements. Medically researched ingredients, routines matched to your skin concern, delivered across South Africa.",
  openGraph: { siteName: "NitaGlow", locale: "en_ZA", type: "website" },
  icons: { icon: "/images/site/nitaglow-icon.png", apple: "/images/site/nitaglow-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#f4f5f9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${fraunces.variable} ${instrument.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <CartProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
