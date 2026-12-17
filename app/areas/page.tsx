import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { availability, offer, serviceAreaNames, site, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Where We Build — Tehachapi & Eastern Kern County",
  description: `Aspen II Homes builds in ${serviceAreaNames.join(", ")}. Current release: ${offer.community} in Tehachapi, from ${usd(offer.from)}.`,
};

export default function AreasPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="eyebrow text-gold">Where we build</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
        Tehachapi and eastern Kern County
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        {availability.reservingNow}.{availability.waitlistSentence} Everywhere else we serve,
        availability is confirmed case by case — call us and we&apos;ll tell you what&apos;s
        currently possible.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <div className="rounded-card border-2 border-clay bg-paper p-7">
          <p className="label text-gold">Current release</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Tehachapi</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Home of {offer.community}: {usd(offer.from)} from, {offer.sqft.toLocaleString("en-US")}{" "}
            sq ft, about {offer.moveIn} to move-in. {availability.reservingList} reserving now.
          </p>
          <Link href="/available-homes" className="btn-primary mt-5">
            See availability
          </Link>
        </div>

        <div className="rounded-card border border-sand bg-bone p-7">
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

      <section className="mt-16 grid gap-8 rounded-card border border-sand bg-paper p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Don&apos;t see your community?
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Ask anyway — we build throughout Tehachapi and eastern Kern County, and new opportunities
            come up. Or call <a className="font-semibold text-clay" href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
        <LeadForm intent="areas" compact />
      </section>
    </div>
  );
}
