import type { Metadata } from "next";
import Link from "next/link";
import ServiceMap from "@/components/ServiceMap";
import PageHero from "@/components/PageHero";
import { offer, serviceAreaNames, site, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Where We Build: Tehachapi & Eastern Kern County",
  description: `Aspen II Homes builds in ${serviceAreaNames.join(", ")}. Now reserving: ${offer.community} in Tehachapi, from ${usd(offer.from)}.`,
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        title="Where we build"
        blurb="Sunset Retreat is reserving now in Tehachapi. Everywhere else we serve, availability is confirmed case by case. Call us and we'll tell you what's currently possible."
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[19rem_1fr] lg:gap-10">
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Communities
            </h2>
            <ul className="mt-4 divide-y divide-sand border-y border-sand text-base text-ink">
              {serviceAreaNames.map((n) => (
                <li key={n} className="py-2.5 font-medium">
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">
              Every community listed is in Kern County, California.
            </p>
            <p className="mt-4">
              <Link
                href="/floor-plans/sunset-retreat#reserve"
                className="link-sweep text-sm font-semibold text-ink"
              >
                Reserve {offer.community}
              </Link>
            </p>
          </section>

          <section aria-labelledby="map-heading">
            <h2 id="map-heading" className="sr-only">
              Our service area on a map
            </h2>
            <div data-reveal className="overflow-hidden rounded-card border border-sand">
              <ServiceMap className="h-[420px] w-full lg:h-[520px]" />
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">
              Every dot is a place we build or serve, and the shaded area is roughly where we work. Select a dot to
              open it in Google Maps.
            </p>
          </section>
        </div>

        <section className="mt-12 rounded-card border border-sand bg-card p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Don&rsquo;t see your community?
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Ask anyway: we build throughout Tehachapi and eastern Kern County, and new opportunities
              come up. Or call{" "}
              <a className="font-semibold text-clay hover:text-clay-hover" href={site.phoneHref}>
                {site.phone}
              </a>
              .
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Link href="/contact" className="btn-primary !rounded-full !px-6 !py-3">
              Ask about your community
            </Link>
            <a href={site.phoneHref} className="btn-quiet !rounded-full !px-6 !py-3">
              Call {site.phone}
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
