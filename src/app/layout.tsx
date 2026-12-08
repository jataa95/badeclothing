import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { links, site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import "lenis/dist/lenis.css";
import "./globals.css";

const sans = Manrope({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const serif = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });

const title = "Bade Clothing — Bespoke & ready-to-wear menswear, Lagos";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Bade Clothing" },
  description: site.description,
  keywords: ["Bade Clothing", "menswear Lagos", "kaftan", "two-piece set", "bespoke tailoring Nigeria", "senator wear", "native wear"],
  openGraph: { title, description: site.description, url: site.url, siteName: site.name, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#fdf8ec" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.name,
  url: site.url,
  telephone: site.phoneIntl,
  slogan: site.tagline,
  address: { "@type": "PostalAddress", streetAddress: "Broad Street", addressLocality: "Lagos Island", addressRegion: "Lagos", postalCode: "100225", addressCountry: "NG" },
  areaServed: "NG",
  sameAs: [links.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
