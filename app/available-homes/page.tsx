import type { Metadata } from"next";
import Image from"next/image";
import PageHero from"@/components/PageHero";
import ReserveBoard from"@/components/ReserveBoard";
import PhotoGallery from "@/components/PhotoGallery";
import { availability, offer, plans, site, usd } from"@/lib/site";

export const metadata: Metadata = {
  title:"Reserve a Home — The California Ranch First Release",
  description: `The California Ranch first release in Tehachapi: ${availability.reservingNow}. From ${usd(offer.from)}, ${offer.sqft.toLocaleString("en-US")} sq ft, about ${offer.moveIn} to move-in.`,
};

const plan = plans.find((p) => p.slug === "sunset-retreat")!;


export default function AvailableHomesPage() {
  return (
    <>
      <PageHero
        title="Reserve a home"
        blurb={`One home, from ${usd(offer.from)}, move-in in about ${offer.moveIn}. Reserve it and pick your finishes before it's built.`}
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16">
        <ReserveBoard />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16">


        <div className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">Photos of the home</h2>
          <div className="mt-5">
            <PhotoGallery photos={plan.photos} />
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-xs text-muted">
          Last confirmed {site.verified}. Equal Housing Opportunity.
        </p>
      </div>
    </>
  );
}
