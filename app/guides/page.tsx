import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "New home buyer guides for Tehachapi",
  description:
    "Straight answers for buyers of new homes in Tehachapi, CA: first-time buyer programs, what to budget, and building for Tehachapi weather.",
};

const guides = [
  {
    href: "/guides/first-time-buyer-programs-kern-county",
    title: "First-time buyer programs in Kern County",
    blurb: "CalHFA MyHome, Dream For All, VA and FHA loans, with example amounts on a $459,000 home.",
  },
  {
    href: "/guides/new-home-costs-tehachapi",
    title: "What to budget for a new home in Tehachapi",
    blurb: "Price per square foot, property tax, the supplemental tax bill and the homeowners' exemption.",
  },
  {
    href: "/guides/tehachapi-weather-new-home",
    title: "Building a home for Tehachapi's weather",
    blurb: "Snow, wind, elevation and sun, and the questions to ask any builder.",
  },
];

export default function GuidesPage() {
  return (
    <>
      <PageHero
        title="Buyer guides for new homes in Tehachapi"
        blurb="Straight answers to the questions buyers ask us most. Program figures checked October 2026."
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-5xl gap-4 px-5 md:grid-cols-3">
          {guides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="rounded-card border border-sand bg-card p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <h2 className="text-lg font-semibold tracking-tight text-ink">{g.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{g.blurb}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-clay">Read the guide</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
