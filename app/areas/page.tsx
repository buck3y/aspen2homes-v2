import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import ServiceMap from "@/components/ServiceMap";
import PageHero from "@/components/PageHero";
import { availability, offer, serviceAreaNames, site, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Where We Build — Tehachapi & Eastern Kern County",
  description: `Aspen II Homes builds in ${serviceAreaNames.join(", ")}. Current release: ${offer.community} in Tehachapi, from ${usd(offer.from)}.`,
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        title="Where we build"
        blurb={`${availability.reservingNow}.Everywhere else we serve, availability is confirmed case by case — call us and we'll tell you what's currently possible.`}
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-card border-2 border-clay bg-paper p-7">
          <p className="label text-clay">Current release</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Tehachapi</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Home of {offer.community}: {usd(offer.from)} from, {offer.sqft.toLocaleString("en-US")}{" "}
            sq ft, about {offer.moveIn} to move-in. {availability.reservingList} reserving now.
          </p>
          <Link href="/floor-plans/sunset-retreat" className="btn-primary mt-5">
            See availability
          </Link>
        </div>

        <div className="rounded-card bg-bone border border-sand p-7">
          <p className="label text-muted">Also serving</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
            Communities near Tehachapi
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {serviceAreaNames.filter((n) => n !== "Tehachapi").map((n) => (
              <li
                key={n}
                className="rounded-full border border-sand bg-paper px-4 py-1.5 text-sm font-medium text-ink"
              >
                {n}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted">
            Golden Hills, Bear Valley Springs, Stallion Springs, Cummings Valley, California City,
            Mojave and Ridgecrest buyers: we confirm land, build and model availability case by
            case.
          </p>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          Our service area on a map
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Every dot is a place we build or serve. Click a dot for its name, then open it in Google
          Maps.
        </p>
        <div className="mt-6 overflow-hidden rounded-card border border-sand">
          <ServiceMap />
        </div>
      </section>

      <section className="mt-16 grid gap-8 rounded-card bg-card border border-sand p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Don&rsquo;t see your community?
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Ask anyway — we build throughout Tehachapi and eastern Kern County, and new opportunities
            come up. Or call <a className="font-semibold text-clay" href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
        <LeadForm intent="areas" compact />
      </section>
      </div>
    </>
  );
}
