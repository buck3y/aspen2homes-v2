import type { Metadata } from "next";
import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { heroPhoto, serviceAreaNames, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — A Local Tehachapi Builder Since 1994",
  description: `Aspen II Homes is a licensed local builder in Tehachapi, CA. The same owners have been building here since 1994. ${site.license}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Local builders, <span className="text-gold">not a national franchise</span>
          </>
        }
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mt-5 text-base leading-7 text-muted">
            Aspen II Homes is a local new home builder based in Tehachapi. The same owners have
            been building homes there since {site.since}, first as {site.originalEntity} and,
            since {site.incorporated}, as {site.currentEntity}. California licensed contractor,{" "}
            {site.license}.
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            We know the building regulations, suppliers and subcontractors in the areas we serve.
            That local knowledge is why we can give you realistic timelines — and why we answer
            the phone ourselves.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {(
              [
                [String(site.since), "Building in Tehachapi since"],
                [site.license, "California licensed contractor"],
                ["6", "Home models, 1,507–2,348 sq ft"],
                [site.hours, "When you can reach us"],
              ] as [string, string][]
            ).map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd>
                  <p className="font-display text-2xl font-semibold text-clay">{v}</p>
                  <p className="mt-1 text-xs font-medium tracking-wide text-muted uppercase">{l}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card">
          <Image
            src={heroPhoto}
            alt="Aspen II Homes neighborhood in Tehachapi"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <section className="mt-16 rounded-card border border-sand bg-bone p-8">
        <h2 className="font-display text-2xl font-semibold text-ink">Where we build</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          Our current release is Sunset Retreat in Tehachapi. We also take inquiries from buyers in
          these communities — availability is confirmed case by case:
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

      <section className="mt-16 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Talk to the people who build the homes
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Questions about lots, models, financing or timelines? We follow up {site.followUp}.
          </p>
          <address className="mt-5 text-sm not-italic leading-7 text-muted">
            <a href={site.mapsUrl} className="font-medium text-clay hover:text-clay-hover">
              {site.address}
            </a>
            <br />
            <a href={site.phoneHref} className="font-medium text-clay hover:text-clay-hover">
              {site.phone}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className="font-medium text-clay hover:text-clay-hover">
              {site.email}
            </a>
          </address>
        </div>
        <LeadForm intent="about" compact />
      </section>
      </div>
    </>
  );
}
