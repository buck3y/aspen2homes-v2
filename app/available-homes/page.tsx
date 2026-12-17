import type { Metadata } from"next";
import Image from"next/image";
import PageHero from"@/components/PageHero";
import ReserveBoard from"@/components/ReserveBoard";
import PhotoGallery from "@/components/PhotoGallery";
import { availability, offer, plans, site, usd } from"@/lib/site";

export const metadata: Metadata = {
  title:"Reserve a Home — Sunset Retreat First Release",
  description: `Sunset Retreat first release in Tehachapi: ${availability.reservingNow}. From ${usd(offer.from)}, ${offer.sqft.toLocaleString("en-US")} sq ft, about ${offer.moveIn} to move-in.`,
};

const plan = plans.find((p) => p.slug === "sunset-retreat")!;

const facts: [string, string][] = [
  ["Starting price", usd(offer.from)],
  ["Model", `${offer.community} model`],
  ["Size", `${offer.sqft.toLocaleString("en-US")} sq ft`],
  ["Bed / bath","3 bed (4-bed option) / 2 bath"],
  ["Stories","Single"],
  ["Est. move-in", `${offer.moveIn}*`],
];

export default function AvailableHomesPage() {
  return (
    <>
      <PageHero
        title="Reserve a home"
        blurb={`One home, from ${usd(offer.from)}, move-in in about ${offer.moveIn}. Reserve it and pick your finishes before it's built.`}
      />

      <div className="mx-auto max-w-6xl px-5 pt-12">
        <h2 className="font-display text-2xl font-semibold text-ink">How reserving works</h2>
        <ol className="mt-4 grid gap-3 text-sm leading-6 text-muted sm:grid-cols-3">
          <li><span className="font-semibold text-ink">1.</span> Pick the home on the card below.</li>
          <li><span className="font-semibold text-ink">2.</span> Send the form. It takes a minute.</li>
          <li><span className="font-semibold text-ink">3.</span> We call you within 30 minutes during business hours to confirm price, terms and timing.</li>
        </ol>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16">
        <ReserveBoard />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16">

        {/* The at-a-glance facts, like the live availability sheet */}
        <dl className="mt-12 grid gap-px overflow-hidden rounded-card bg-sand sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-card p-5">
              <dt className="text-xs font-medium text-muted">
                {label}
              </dt>
              <dd className="tnum mt-1 text-lg font-bold tracking-tight text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">Photos of the home</h2>
          <div className="mt-5">
            <PhotoGallery photos={plan.photos} />
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-xs text-muted">
          Pricing and availability subject to change. Last confirmed {site.verified}. Equal Housing Opportunity.
        </p>
      </div>
    </>
  );
}
