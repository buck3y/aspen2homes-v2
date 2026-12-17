import type { Metadata } from "next";
import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import { availability, cardKitchenPhoto, offer, site, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Available Homes & Sunset Retreat Release",
  description: `Sunset Retreat first release in Tehachapi: ${availability.reservingNow}. From ${usd(offer.from)}, ${offer.sqft.toLocaleString("en-US")} sq ft, about ${offer.moveIn} to move-in.`,
};

export default function AvailableHomesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="eyebrow text-gold">Phase 1 · {availability.releaseCount.toLowerCase()} homes</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
        Sunset Retreat, now reserving
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        {availability.reservingNow}.{availability.waitlistSentence} Reserve early in the phase and
        apply up to {usd(offer.earlyCredit)} toward personalization, selections, or a rate buydown.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <div className="overflow-hidden rounded-card border border-sand">
          <div className="relative aspect-[16/10]">
            <Image
              src={cardKitchenPhoto}
              alt="Kitchen with island in the Sunset Retreat model"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="bg-paper p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-ink">{offer.community}</h2>
              <p className="text-lg font-semibold text-clay">From {usd(offer.from)}</p>
            </div>
            <p className="mt-1 text-sm text-muted">
              {offer.sqft.toLocaleString("en-US")} sq ft · 3 bedrooms with a 4-bedroom option · 2
              baths · single-story · {offer.moveIn} to move-in
            </p>
            <ul className="mt-5 divide-y divide-sand border-t border-sand text-sm">
              {offer.release.map(([home, status]) => (
                <li key={home} className="flex justify-between py-3">
                  <span className="font-medium text-ink">{home}</span>
                  <span
                    className={
                      status === "Reserving"
                        ? "rounded-full bg-sand-2 px-3 py-0.5 font-semibold text-clay"
                        : "rounded-full bg-bone px-3 py-0.5 text-muted"
                    }
                  >
                    {status}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-5 text-muted">
              Pricing and availability change. Last confirmed {site.verified}. Contact us to
              confirm what is available today.
            </p>
          </div>
        </div>

        <div className="lg:sticky lg:top-24">
          <LeadForm
            intent="available-homes"
            title="Reserve a Sunset Retreat home"
            blurb={`Tell us where you're at and we'll follow up ${site.followUp}.`}
          />
          <div className="mt-6 rounded-card border border-sand bg-bone p-6 text-sm leading-6 text-muted">
            <p className="font-semibold text-ink">Prefer to talk?</p>
            <p className="mt-1">
              Call <a className="font-semibold text-clay" href={site.phoneHref}>{site.phone}</a> or
              email <a className="font-semibold text-clay" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <p className="mt-2">{site.hours}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
