import type { Metadata } from "next";
import GuideCard from "@/components/GuideCard";
import PageHero from "@/components/PageHero";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "New home buyer guides for Tehachapi",
  description:
    "Straight answers for buyers of new homes in Tehachapi, CA: first-time buyer programs, what to budget, and building for Tehachapi weather.",
};

export default function GuidesPage() {
  return (
    <>
      <PageHero
        title="Buyer guides for new homes in Tehachapi"
        blurb="Straight answers to the questions buyers ask us most. Program figures checked October 2026."
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {guides.map((g) => (
            <GuideCard key={g.href} {...g} cta="Read the guide" />
          ))}
        </div>
      </div>
    </>
  );
}
