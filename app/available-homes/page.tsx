import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import ReserveBoard from "@/components/ReserveBoard";
import { availability, cardKitchenPhoto, offer, site, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reserve a Home — Sunset Retreat First Release",
  description: `Sunset Retreat first release in Tehachapi: ${availability.reservingNow}. From ${usd(offer.from)}, ${offer.sqft.toLocaleString("en-US")} sq ft, about ${offer.moveIn} to move-in.`,
};

const facts: [string, string][] = [
  ["Starting price", usd(offer.from)],
  ["Model", `${offer.community} model`],
  ["Size", `${offer.sqft.toLocaleString("en-US")} sq ft`],
  ["Bed / bath", "3 bed (4-bed option) / 2 bath"],
  ["Stories", "Single"],
  ["Est. move-in", `${offer.moveIn}*`],
];

export default function AvailableHomesPage() {
  return (
    <>
      <PageHero
        eyebrow={`Phase 1 · ${availability.releaseCount.toLowerCase()} homes · ${offer.city}`}
        title={
          <>
            First release: <span className="text-clay">two homes.</span>
          </>
        }
        blurb={`The first two homes at ${offer.community} are reserving now, from ${usd(offer.from)}. Each is the ${offer.sqft.toLocaleString("en-US")} sq ft ${offer.community} model, and reserving early lets you choose your finishes before it's built.`}
      />

      <div className="mx-auto max-w-6xl px-5 py-16">
        <ReserveBoard />

        {/* The at-a-glance facts, like the live availability sheet */}
        <dl className="mt-12 grid gap-px overflow-hidden rounded-card bg-sand shadow-soft sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-card p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {label}
              </dt>
              <dd className="mt-1 text-lg font-bold tracking-tight text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="overflow-hidden rounded-card shadow-soft">
            <div className="relative aspect-[16/10]">
              <Image
                src={cardKitchenPhoto}
                alt="Kitchen with island in the Sunset Retreat model"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="text-sm leading-7 text-muted">
            <p className="font-display text-xl font-semibold tracking-tight text-ink">
              The {offer.community} model, in one line
            </p>
            <p className="mt-2">
              Single-story, open-concept great room flowing to the dining area and kitchen, a
              breakfast nook opening to a covered rear patio, a primary suite tucked at one end
              with its own bath and wardrobe, and a two-car garage. Fire-sprinklered.
            </p>
            <p className="mt-4 text-xs">
              *Estimate, subject to construction conditions. Pricing and availability change —
              last confirmed {site.verified}. Ask what the starting price includes.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
