import type { Metadata } from"next";
import Image from"next/image";
import PageHero from"@/components/PageHero";
import ReserveBoard from"@/components/ReserveBoard";
import Gallery from "@/components/Gallery";
import captions from "@/data/captions.json";
import { availability, offer, plans, site, usd } from"@/lib/site";

export const metadata: Metadata = {
  title:"Reserve a Home — Sunset Retreat First Release",
  description: `Sunset Retreat first release in Tehachapi: ${availability.reservingNow}. From ${usd(offer.from)}, ${offer.sqft.toLocaleString("en-US")} sq ft, about ${offer.moveIn} to move-in.`,
};

const plan = plans.find((p) => p.slug === "sunset-retreat")!;
const caps = captions as Record<string, string>;
const photos = plan.photos.map((src) => ({
  src,
  caption: caps[`${plan.folder}/${src.split("/").pop()}`] ?? "",
}));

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
        title={
          <>
            First release: <span className="text-clay">one home.</span>
          </>
        }
        blurb={`One home, from ${usd(offer.from)}, move-in in about ${offer.moveIn}. Reserve it and pick your finishes before it's built.`}
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16">
        {/* The subject's own material: the plan drawing, as quiet linework */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <Image
            src="/assets/blueprints/sunset-retreat.webp"
            alt=""
            fill
            sizes="42rem"
            className="object-contain object-right wm"
          />
        </div>
        <div className="relative">
          <ReserveBoard />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16">

        {/* The at-a-glance facts, like the live availability sheet */}
        <dl className="mt-12 grid gap-px overflow-hidden rounded-card bg-sand sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-card p-5">
              <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                {label}
              </dt>
              <dd className="tnum mt-1 text-lg font-bold tracking-tight text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">Photos of the home</h2>
          <div className="mt-5">
            <Gallery photos={photos} planName={plan.name} />
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-xs text-muted">
          Pricing and availability subject to change. Last confirmed {site.verified}.
        </p>
      </div>
    </>
  );
}
