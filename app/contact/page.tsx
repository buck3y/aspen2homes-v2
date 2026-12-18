import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import ServiceMap from "@/components/ServiceMap";
import PageHero from "@/components/PageHero";
import { serviceAreaNames, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Talk to a Local Builder",
  description: `Contact Aspen II Homes in Tehachapi, CA. Call ${site.phone}, email ${site.email}, or send the form. Open daily, ${site.hours}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        blurb="Reserve The California Ranch home, or ask about our other floor plans. Sending a question commits you to nothing. We explain any reservation terms before you commit."
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="flex flex-wrap gap-2.5">
        {(
          [
            ["Reserve a home", "/floor-plans/sunset-retreat#reserve"],
            ["Request model pricing", "/semi-custom-homes"],
            ["Ask about financing", "/financing"],
            ["Schedule a tour", site.phoneHref],
          ] as [string, string][]
        ).map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="rounded-full border border-sand bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            {label}
          </a>
        ))}
      </div>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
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

          <p className="mt-5 text-sm text-muted">
            License <span className="font-semibold text-ink">{site.license}</span> · Serving{" "}
            {serviceAreaNames.join(" · ")}
          </p>

          <div className="relative mt-8 overflow-hidden rounded-card border border-sand">
            <ServiceMap officeOnly className="h-72 w-full" />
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
            blurb={`Quick form · we reply ${site.followUp}.`}
          />
          <p className="mt-3 text-xs text-muted">
            No spam. No pressure. Prefer to call?{" "}
            <a href={site.phoneHref} className="font-semibold text-clay hover:text-clay-hover">
              {site.phone}
            </a>
            .
          </p>
        </div>
      </div>
      </div>
    </>
  );
}
