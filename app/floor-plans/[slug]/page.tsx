import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlueprintView from "@/components/BlueprintView";
import PhotoGallery from "@/components/PhotoGallery";
import LeadForm from "@/components/LeadForm";
import PlanCard from "@/components/PlanCard";
import { bedroomLabel, plans, plansSorted, planUrl, site, usd } from "@/lib/site";
import captions from "@/data/captions.json";

type Props = { params: Promise<{ slug: string }> };

// The whole page is the one plan named in the URL (six statically generated
// pages), so there is no shared shell to prefetch: let the route read its
// param up front rather than hang everything off a Suspense fallback.
export const instant = false;

export function generateStaticParams() {
  return plans.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plan = plans.find((p) => p.slug === slug);
  if (!plan) return {};
  const title = `${plan.name}: ${plan.sqft.toLocaleString("en-US")} sq ft Home Plan`;
  const description = `${plan.name}: ${bedroomLabel(plan)}, ${plan.baths} baths, ${
    plan.stories === 1 ? "single-story" : "two-story"
  }. ${plan.price ? `From ${usd(plan.price)}.` : "Contact us for pricing."} Photos and blueprint.`;
  const photo = plan.photos[0] ? `${site.url}${plan.photos[0]}` : undefined;
  // A page-level openGraph replaces the layout's wholesale, so restate type,
  // url and site name here.
  return {
    title,
    description,
    openGraph: {
      type: "website",
      url: planUrl(plan),
      siteName: site.name,
      title,
      description,
      images: photo ? [{ url: photo, width: 1536, height: 1024, alt: plan.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: photo ? [photo] : undefined,
    },
  };
}

export default async function PlanPage({ params }: Props) {
  const { slug } = await params;
  const plan = plans.find((p) => p.slug === slug);
  if (!plan) notFound();

  const caps = captions as Record<string, string>;
  const captionList = plan.photos.map((src) => caps[`${plan.folder}/${src.split("/").pop()}`] ?? "");

  // Every model has its own page, so "other models" is simply all the rest.
  const others = plansSorted.filter((p) => p.slug !== plan.slug);

  // Short values first; the bedroom option is a quieter second line so it
  // never has to squeeze into a narrow column.
  const specs: { label: string; value: string; note?: string; wide?: boolean }[] = [
    { label: "Size", value: `${plan.sqft.toLocaleString("en-US")} sq ft` },
    {
      label: "Bedrooms",
      value: `${plan.beds} bedrooms`,
      note: plan.optionalBeds ? `with a ${plan.optionalBeds}-bedroom option` : undefined,
      wide: true,
    },
    { label: "Baths", value: String(plan.baths) },
    { label: "Stories", value: plan.stories === 1 ? "Single-story" : "Two-story" },
    ...(plan.garage ? [{ label: "Garage", value: plan.garage }] : []),
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:py-12">
      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/floor-plans" className="hover:text-ink">
              Floor plans
            </Link>{" "}
            / <span className="text-ink">{plan.name}</span>
          </nav>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {plan.name}
          </h1>
          <p className="mt-2 text-lg text-clay">{plan.headline}</p>
          {plan.price && (
            <p className="mt-3 font-display text-3xl font-semibold text-clay">
              From {usd(plan.price)}
            </p>
          )}

          <div className="mt-6">
            <PhotoGallery photos={plan.photos} captions={captionList} planName={plan.name} />
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-sand py-5 sm:grid-cols-3">
            {specs.map((s) => (
              <div key={s.label} className={s.wide ? "sm:col-span-2" : undefined}>
                <dt className="text-xs font-medium tracking-wide text-muted">{s.label}</dt>
                <dd className="mt-1 text-base font-semibold text-ink">
                  {s.value}
                  {s.note && <span className="block text-sm font-normal text-muted">{s.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs leading-5 text-muted">
            Renderings are artist concepts and may differ from completed construction. Photos may
            show optional upgrades or furnishings that are not standard.
          </p>
        </div>

        {/* Sticky only where the whole form fits under the header. */}
        <div
          id="reserve"
          className="min-w-0 scroll-mt-24 lg:top-24 [@media(min-height:760px)]:lg:sticky"
        >
          <LeadForm
            intent={`plan:${plan.slug}`}
            title={plan.firstRelease ? `Reserve ${plan.name}` : `Ask about ${plan.name}`}
            blurb={
              plan.firstRelease
                ? "First-release homes are reserving now. Send this form and we'll follow up within 30 minutes during business hours."
                : "We'll send current pricing, availability and what's customizable on this model."
            }
          />
        </div>
      </div>

      {/* Blueprint, on the same two-column grid as the top of the page */}
      {plan.blueprint && (
        <section className="mt-16" aria-labelledby="floor-plan-heading">
          <h2 id="floor-plan-heading" className="font-display text-2xl font-semibold text-ink">
            Floor plan
          </h2>
          <div className="mt-5 grid gap-x-10 gap-y-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div className="min-w-0">
              <BlueprintView
                src={plan.blueprint}
                alt={`${plan.name} floor plan blueprint`}
                pdfHref={`/plans/${plan.slug}.pdf`}
                planName={plan.name}
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs font-medium tracking-wide text-muted">Highlights</h3>
              <ul className="mt-3 space-y-2.5">
                {plan.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-base text-ink">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                    {h}
                  </li>
                ))}
              </ul>
              {plan.dimensions && (
                <p className="mt-6 text-sm text-muted">
                  Footprint: <span className="font-semibold text-ink">{plan.dimensions}</span>
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Other plans */}
      <section className="mt-16 border-t border-sand pt-10" aria-labelledby="other-models-heading">
        <h2 id="other-models-heading" className="font-display text-2xl font-semibold text-ink">
          Other models
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {others.map((p) => (
            <PlanCard key={p.slug} plan={p} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
