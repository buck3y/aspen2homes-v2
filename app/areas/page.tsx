import type { Metadata } from "next";
import Link from "next/link";
import ServiceMap from "@/components/ServiceMap";
import PageHero from "@/components/PageHero";
import { offer, serviceAreaNames, site, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Where We Build — Tehachapi & Eastern Kern County",
  description: `Aspen II Homes builds in ${serviceAreaNames.join(", ")}. Current release: ${offer.community} in Tehachapi, from ${usd(offer.from)}.`,
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        title="Where we build"
        blurb="The California Ranch is reserving now in Tehachapi. Everywhere else we serve, availability is confirmed case by case. Call us and we'll tell you what's currently possible."
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-lg leading-9 text-ink">
        We build and serve:{" "}
        {serviceAreaNames.map((n, i) => (
          <span key={n}>
            {i > 0 && " · "}
            <span className="font-semibold">{n}</span>
          </span>
        ))}
      </p>
      <p className="mt-2 text-sm text-muted">
        Every community listed is in Kern County, California.
      </p>
      <p className="mt-4">
        <Link
          href="/floor-plans/sunset-retreat#reserve"
          className="link-sweep text-sm font-semibold text-ink"
        >
          See the home reserving now in Tehachapi
        </Link>
      </p>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          Our service area on a map
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Every dot is a place we build or serve. Click a dot for its name, then open it in Google
          Maps.
        </p>
        <div data-reveal className="mt-6 overflow-hidden rounded-card border border-sand">
          <ServiceMap />
        </div>
      </section>

      <section className="mt-16 rounded-card bg-card border border-sand p-8 sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Don&rsquo;t see your community?
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Ask anyway: we build throughout Tehachapi and eastern Kern County, and new opportunities
            come up. Or call <a className="font-semibold text-clay" href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
      </section>
      </div>
    </>
  );
}
