import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Building a home for Tehachapi's weather",
  description:
    "Snow, wind, elevation and sun in Tehachapi, CA, and the questions to ask any builder before you reserve.",
};

export default function WeatherGuide() {
  return (
    <>
      <PageHero
        title="Tehachapi weather and new homes"
        blurb="Reviewed October 2026. Use the checklist below to compare any builder, including us."
      />
      <ArticleShell current="/guides/tehachapi-weather-new-home">
      <section className="mt-12 first:mt-0">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">The short answer</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-ink/80 marker:text-muted">
            <li>
              Tehachapi sits at <strong className="text-ink">3,970 feet</strong> in the Tehachapi Mountains,
              about 35 miles east of Bakersfield on Highway 58.
            </li>
            <li>
              It gets <strong className="text-ink">15 to 20 inches of snow</strong> in a typical winter, with
              average daily temperatures from about 29 to 52&deg;F.
            </li>
            <li>It is windy year-round; the area has about 4,500 wind turbines.</li>
            <li>
              California&apos;s energy code requires solar on most newly built single-family homes, with some
              exceptions. A new code cycle took effect January 1, 2026.
            </li>
          </ul>
      </section>

      <section className="mt-12 first:mt-0">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">What it means for a house</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-ink/80 marker:text-muted">
            <li>
              <strong className="text-ink">Wind</strong> tests roofing, garage doors and windows. Well-fastened
              roofing and sealed openings keep out dust and drafts.
            </li>
            <li>
              <strong className="text-ink">Snow and ice</strong> mean roof snow loads, driveway slope and
              covered entries matter.
            </li>
            <li>
              <strong className="text-ink">Big temperature swings</strong> make insulation, window quality and
              a properly sized HVAC system decide your comfort and power bills.
            </li>
            <li>
              <strong className="text-ink">Strong sun at elevation</strong> means west-side shade, a covered
              patio and good attic ventilation help in summer.
            </li>
          </ul>
      </section>

      <section className="mt-12 first:mt-0">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">Questions to ask any builder</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-ink/80 marker:text-muted">
            <li>What roofing do you use, and how is it fastened for wind?</li>
            <li>What insulation goes in the walls and attic?</li>
            <li>What windows and exterior doors do you install, and how are they sealed?</li>
            <li>How is the heating and cooling system sized for this home?</li>
            <li>Does this home have solar? How big is it and who owns it?</li>
            <li>What does the new-home warranty cover, and can I see the document?</li>
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted">
            Ask us these same questions. We will answer them for the exact plan and homesite you are looking
            at.
          </p>
      </section>

      <section className="mt-12 first:mt-0">
          <div className="rounded-card border border-sand bg-card p-6 sm:p-8">
            <p className="text-lg font-semibold text-ink">See how we build, in person</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Ask for the spec sheet for the plan you like, and tour The California Ranch.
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
      </section>
      </ArticleShell>
    </>
  );
}
