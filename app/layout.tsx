import type { Metadata } from "next";
import { Fira_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

// One family, like homelight/opendoor/zillow: Fira Sans for everything.
// The wordmark is a condensed cut of the same family, so headings in
// bold Fira read as the logo's voice without introducing a second face.
const body = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-fira",
  display: "swap",
});

// Vercel-style mono for data labels only (measurements, spec keys).
const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Tehachapi Home Builder: ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: `New & semi-custom homes in Tehachapi, CA. Sunset Retreat first release from $459,000. ${site.license}.`,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "30330 Horsethief Dr",
    addressLocality: "Tehachapi",
    addressRegion: "CA",
    postalCode: "93561",
    addressCountry: "US",
  },
  areaServed: "Tehachapi and eastern Kern County, CA",
  foundingDate: "1994",
  slogan: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Header />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

