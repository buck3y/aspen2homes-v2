import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { serviceAreaNames, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About: A Local Tehachapi Builder Since 1994",
  description: `Aspen II Homes is a licensed local builder in Tehachapi, CA. The same owners have been building here since 1994. ${site.license}.`,
};

const BUILDZOOM = "https://www.buildzoom.com/contractor/aspen-ii-homes-ca";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About us"
        blurb={`A local Tehachapi home builder. The same owners have been building here since ${site.since}.`}
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <p className="text-lg leading-8 text-ink/90">
              Aspen II Homes is a local new home builder based in Tehachapi. The same owners have
              been building homes there since {site.since}, first as {site.originalEntity} and,
              since {site.incorporated}, as {site.currentEntity}, a California licensed
              contractor, {site.license}.
            </p>
            <p className="mt-4 text-base leading-7 text-ink/80">
              We know the building regulations, suppliers and subcontractors in the areas we serve.
              That local knowledge is why we can give you realistic timelines, and why we answer
              the phone ourselves.
            </p>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card dark-grade">
              <Image
                src="/assets/photos/tranquil-oasis/01.webp"
                alt="Exterior of The Rambler, a finished Aspen II Homes home"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs leading-5 text-muted">
              The Rambler, exterior.
            </figcaption>
          </figure>
        </div>

        <dl className="mt-12 grid divide-y divide-sand rounded-card border border-sand bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-5">
            <dt className="text-sm text-muted">Building in Tehachapi since</dt>
            <dd className="tnum mt-1 text-2xl font-semibold tracking-tight text-ink">{site.since}</dd>
          </div>
          <div className="px-6 py-5">
            <dt className="text-sm text-muted">California licensed contractor</dt>
            <dd className="tnum mt-1 text-2xl font-semibold tracking-tight text-ink">{site.license}</dd>
          </div>
          <div className="px-6 py-5">
            <dt className="text-sm text-muted">New-construction projects on record</dt>
            <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              <span className="tnum">29</span>{" "}
              <a
                href={BUILDZOOM}
                target="_blank"
                rel="noreferrer"
                className="link-sweep text-base text-clay hover:text-clay-hover"
              >
                at BuildZoom<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
        </dl>

        <section className="mt-12 rounded-card border border-sand bg-bone p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink">Where we build</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
            Our current release is The California Ranch in Tehachapi. We also take inquiries from
            buyers in these communities. Availability is confirmed case by case.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {serviceAreaNames.map((n) => (
              <li
                key={n}
                className="rounded-full border border-sand bg-paper px-4 py-1.5 text-sm font-medium text-ink"
              >
                {n}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 grid gap-8 rounded-card border border-sand bg-card p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Talk to the people who build the homes
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Questions about lots, models, financing or timelines? We follow up {site.followUp}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/floor-plans/sunset-retreat#reserve" className="btn-primary !rounded-full !px-6 !py-3">
                Reserve a home
              </Link>
              <a href={site.phoneHref} className="btn-quiet !rounded-full !px-6 !py-3">
                Call {site.phone}
              </a>
            </div>
          </div>
          <address className="space-y-4 text-sm not-italic leading-6 lg:border-l lg:border-sand lg:pl-12">
            <div className="grid gap-0.5 sm:grid-cols-[4rem_1fr] sm:gap-6">
              <span className="font-semibold text-ink">Visit</span>
              <a href={site.mapsUrl} className="font-medium text-clay hover:text-clay-hover">
                {site.address}
              </a>
            </div>
            <div className="grid gap-0.5 sm:grid-cols-[4rem_1fr] sm:gap-6">
              <span className="font-semibold text-ink">Call</span>
              <a href={site.phoneHref} className="font-medium text-clay hover:text-clay-hover">
                {site.phone}
              </a>
            </div>
            <div className="grid gap-0.5 sm:grid-cols-[4rem_1fr] sm:gap-6">
              <span className="font-semibold text-ink">Email</span>
              <a href={`mailto:${site.email}`} className="break-all font-medium text-clay hover:text-clay-hover">
                {site.email}
              </a>
            </div>
            <div className="grid gap-0.5 sm:grid-cols-[4rem_1fr] sm:gap-6">
              <span className="font-semibold text-ink">Hours</span>
              <span className="text-muted">{site.hours}</span>
            </div>
          </address>
        </section>
      </div>
    </>
  );
}
