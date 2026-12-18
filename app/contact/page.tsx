import type { Metadata } from "next";
import LeadForm, { type LeadTopic } from "@/components/LeadForm";
import ServiceMap from "@/components/ServiceMap";
import PageHero from "@/components/PageHero";
import { offer, serviceAreaNames, site } from "@/lib/site";

const TOPICS: LeadTopic[] = [
  {
    label: "Reserve a home",
    home: offer.community,
    placeholder: "Timeline, how you plan to finance, or anything to settle before you reserve",
  },
  {
    label: "Request model pricing",
    placeholder: "Which models are you looking at? Tell us your timeline and whether you have a lot",
  },
  {
    label: "Ask about financing",
    placeholder: "Where are you now: first-time buyer, VA, already pre-approved, or just starting?",
  },
  {
    label: "Schedule a tour",
    placeholder: "Best days and times to visit or talk",
  },
];

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const iconWell =
  "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-2 text-clay";

export const metadata: Metadata = {
  title: "Contact: Talk to a Local Builder",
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
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <span className={iconWell}>
                <PhoneIcon />
              </span>
              <div>
                <p className="label text-muted">Phone</p>
                <a href={site.phoneHref} className="text-lg font-semibold text-clay hover:text-clay-hover">
                  {site.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className={iconWell}>
                <MailIcon />
              </span>
              <div>
                <p className="label text-muted">Email</p>
                <a href={`mailto:${site.email}`} className="text-lg font-semibold text-clay hover:text-clay-hover">
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className={iconWell}>
                <PinIcon />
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

          <div className="relative isolate mt-8 overflow-hidden rounded-card border border-sand">
            <ServiceMap officeOnly className="h-72 w-full" />
            {/* Sits top-right: the zoom control is top-left and OSM attribution bottom-right. */}
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-3 top-3 z-[1000] inline-flex items-center gap-1.5 rounded-full border border-sand bg-paper/95 px-4 py-2 text-xs font-semibold text-ink shadow-sm transition-colors hover:border-ink"
            >
              Open in Google Maps
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-2 text-xs text-muted">
            Map not loading?{" "}
            <a href={site.mapsUrl} className="font-medium text-clay hover:text-clay-hover">
              Open {site.address.split(",")[0]} in Google Maps
            </a>
          </p>
        </div>

        <div className="lg:sticky lg:top-24">
          <LeadForm
            intent="contact"
            title="Send us a message"
            blurb={`Quick form · we reply ${site.followUp}.`}
            topics={TOPICS}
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
