import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Talk to a Local Builder",
  description: `Contact Aspen II Homes in Tehachapi, CA. Call ${site.phone}, email ${site.email}, or send the form. Open daily, ${site.hours}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        blurb={`Questions about lots, models, financing or timelines? Call, email, or send the form — we follow up ${site.followUp}. Sending a question commits you to nothing.`}
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-2 font-display text-lg font-semibold text-clay" aria-hidden>
                ☎
              </span>
              <div>
                <p className="label text-muted">Phone</p>
                <a href={site.phoneHref} className="text-lg font-semibold text-clay hover:text-clay-hover">
                  {site.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-2 font-display text-lg font-semibold text-clay" aria-hidden>
                ✉
              </span>
              <div>
                <p className="label text-muted">Email</p>
                <a href={`mailto:${site.email}`} className="text-lg font-semibold text-clay hover:text-clay-hover">
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-2 font-display text-lg font-semibold text-clay" aria-hidden>
                ⌂
              </span>
              <div>
                <p className="label text-muted">Office</p>
                <a href={site.mapsUrl} className="text-lg font-semibold text-clay hover:text-clay-hover">
                  {site.address}
                </a>
                <p className="mt-0.5 text-sm text-muted">{site.hours}</p>
              </div>
            </div>
          </div>

          <div className="relative mt-8 overflow-hidden rounded-card border border-sand">
            <iframe
              title="Map to the Aspen II Homes office in Tehachapi"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-118.65797%2C35.08483%2C-118.64197%2C35.09283&layer=mapnik&marker=35.08883%2C-118.64997"
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            {/* Click anywhere on the map to open Google Maps in a new tab */}
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the office location in Google Maps in a new tab"
              className="absolute inset-0 z-10 flex items-end justify-end p-3"
            >
              <span className="rounded-full border border-sand bg-paper/95 px-4 py-2 text-xs font-semibold text-ink shadow-sm">
                Open in Google Maps &#8599;
              </span>
            </a>
          </div>
          <p className="mt-2 text-xs text-muted">
            Clicking the map opens Google Maps in a new tab. Map not loading?{" "}
            <a href={site.mapsUrl} className="font-medium text-clay hover:text-clay-hover">
              Open 30330 Horsethief Dr in Google Maps
            </a>
          </p>
        </div>

        <div className="lg:sticky lg:top-24">
          <LeadForm
            intent="contact"
            title="Send us a message"
            blurb="Budget, timeline, first-time buyer — anything helps us point you the right way."
          />
        </div>
      </div>
      </div>
    </>
  );
}
