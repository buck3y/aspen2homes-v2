import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import MobileActionBar from "@/components/MobileActionBar";
import CookieBanner from "@/components/CookieBanner";
import RevealObserver from "@/components/RevealObserver";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

// Geist for display and body; Geist Mono strictly for data labels.
const body = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Vercel-style mono for data labels only (measurements, spec keys).
const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false, // small labels only; keep it off the critical path
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Tehachapi Home Builder: ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: `New & semi-custom homes in Tehachapi, CA. The California Ranch first release from $459,000. ${site.license}.`,
  // "./" resolves against each page's own URL, so every route is its own canonical.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "./",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: `${site.name}: new homes in Tehachapi, CA` }],
  },
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image", images: ["/og-default.png"] },
};

export const viewport: Viewport = {
  viewportFit: "cover", // lets the mobile action bar use env(safe-area-inset-bottom)
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#12100d" },
  ],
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
    // data-theme is set by the blocking script below before first paint, so the
    // server markup legitimately differs on this one attribute.
    <html lang="en" className={`${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Follow the OS theme before first paint (and live while the page is open). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var m=matchMedia('(prefers-color-scheme: dark)'),d=document.documentElement,f=function(){d.dataset.theme=m.matches?'dark':'light'};f();m.addEventListener('change',f)}catch(e){document.documentElement.dataset.theme='light'}",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-clip pb-16 md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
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
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <CookieBanner />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
