import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import MobileActionBar from "@/components/MobileActionBar";
import CookieBanner from "@/components/CookieBanner";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

// Instrument Serif for display (quiet, high-contrast, editorial),
// Playfair for display headlines, Geist for UI/body,
// Geist Mono strictly for data labels.
const body = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// High-contrast editorial serif for headlines.
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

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
  description: `New & semi-custom homes in Tehachapi, CA. The California Ranch first release from $459,000. ${site.license}.`,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image" },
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
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "07:00",
      closes: "19:00",
    },
  ],
  slogan: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip pb-16 md:pb-0">
        {/* Apply the persisted theme before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var m=matchMedia('(prefers-color-scheme: dark)');var f=function(e){document.documentElement.dataset.theme=e.matches?'dark':'light'};if(m.addEventListener)m.addEventListener('change',f);else if(m.addListener)m.addListener(f)}catch(e){document.documentElement.dataset.theme='light'}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: site.name,
              url: site.url,
            }),
          }}
        />
        <Header />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      <MobileActionBar />
      <CookieBanner />
      <Analytics />
    </body>
    </html>
  );
}

