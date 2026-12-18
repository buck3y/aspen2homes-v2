import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PlanCard from "@/components/PlanCard";
import { plansSorted, sqftRange } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home Models & Floor Plans",
  description: `Six semi-custom home models in Tehachapi, from ${sqftRange()} sq ft. Photos, specs and downloadable blueprints for every Aspen II Homes plan.`,
};

export default function FloorPlansPage() {
  return (
    <>
      <PageHero
        title="Floor plans"
        blurb="Six models, single-story and two-story, from 1,507 to 2,348 square feet, with semi-custom finishes on any of them."
      />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plansSorted.map((p) => (
            <PlanCard key={p.slug} plan={p} />
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link href="/gallery" className="link-sweep text-sm text-ink">
            See every photo in the gallery
          </Link>
        </p>
      </div>
    </>
  );
}
