import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PlanCard from "@/components/PlanCard";
import LeadForm from "@/components/LeadForm";
import { bedroomLabel, plansSorted, sqftRange, usd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home Models & Floor Plans",
  description: `Six semi-custom home models in Tehachapi, from ${sqftRange()} sq ft. Photos, specs and downloadable blueprints for every Aspen II Homes plan.`,
};

export default function FloorPlansPage() {
  return (
    <>
      <PageHero
        title="Homes we can build"
        blurb="Six models, single-story and two-story, from 1,507 to 2,348 square feet, with semi-custom finishes on any of them."
      />
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-16">
      {/* Comparison table */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plansSorted.map((p) => (
          <PlanCard key={p.slug} plan={p} />
        ))}
      </div>

      <div className="mt-16 grid gap-8 rounded-card bg-bone border border-sand p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Not sure which model fits?
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Tell us your budget, timeline and how you plan to use the space. We&rsquo;ll walk you
            through the models that fit, current pricing, and what customization is still
            available at each construction stage.
          </p>
        </div>
        <LeadForm intent="floor-plans" compact />
      </div>
      </div>
    </>
  );
}
