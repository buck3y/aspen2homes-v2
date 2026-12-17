import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import BlueprintView from "@/components/BlueprintView";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import { bedroomLabel, plans, plansSorted, planUrl, site, usd } from "@/lib/site";
import captions from "@/data/captions.json";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return plans.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plan = plans.find((p) => p.slug === slug);
  if (!plan) return {};
  return {
    title: `${plan.name} — ${plan.sqft.toLocaleString("en-US")} sq ft Home Plan`,
    description: `${plan.name}: ${bedroomLabel(plan)}, ${plan.baths} baths, ${
      plan.stories === 1 ? "single-story" : "two-story"
    }. ${plan.price ? `From ${usd(plan.price)}.` : "Contact us for pricing."} Photos and blueprint.`,
    openGraph: plan.photos[0]
      ? {
          type: "website",
          images: [
            {
              url: `${site.url}${plan.photos[0]}`,
              width: 1536,
              height: 1024,
              alt: plan.name,
            },
          ],
        }
      : undefined,
  };
}

export default async function PlanPage({ params }: Props) {
  const { slug } = await params;
  const plan = plans.find((p) => p.slug === slug);
  if (!plan) notFound();

  const caps = captions as Record<string, string>;
  const photos = plan.photos.map((src) => ({
    src,
    caption: caps[`${plan.folder}/${src.split("/").pop()}`] ?? "",
  }));

  const others = plansSorted.filter((p) => p.slug !== plan.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/floor-plans" className="hover:text-ink">
          Floor plans
        </Link>{" "}
        / <span className="text-ink">{plan.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {plan.name}
          </h1>
          <p className="mt-2 text-lg text-clay">{plan.headline}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            {[
              `${plan.sqft.toLocaleString("en-US")} sq ft`,
              bedroomLabel(plan),
              `${plan.baths} baths`,
              plan.stories === 1 ? "Single-story" : "Two-story",
              plan.garage ?? undefined,
            ]
              .filter(Boolean)
              .map((chip) => (
                <span
                  key={chip as string}
                  className="rounded-full border border-sand bg-bone px-4 py-1.5 font-medium text-ink"
                >
                  {chip}
                </span>
              ))}
          </div>
          {plan.price && (
            <p className="mt-5 font-display text-3xl font-semibold text-clay">
              From {usd(plan.price)}
            </p>
          )}
          

          <p className="mt-6 rounded-xl bg-bone px-4 py-3 text-xs leading-5 text-muted">
            <strong className="text-ink">Status:</strong> {plan.status}
            {plan.dimensions && (
              <>
                {" "}
                <strong className="text-ink">Footprint:</strong> {plan.dimensions}
              </>
            )}
          </p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-card">
            <Image
              src={plan.photos[0]}
              alt={`${plan.name} exterior`}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="lg:sticky lg:top-24">
          <LeadForm
            intent={`plan:${plan.slug}`}
            title={plan.firstRelease ? `Reserve ${plan.name}` : `Ask about ${plan.name}`}
            blurb={
              plan.firstRelease
                ? "Phase 1 homes are reserving now. Send this form and we'll follow up within 30 minutes during business hours."
                : "We'll send current pricing, availability and what's customizable on this model."
            }
          />
        </div>
      </div>

      {/* Gallery */}
      {photos.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-ink">Photos</h2>
          <p className="mt-2 text-sm text-muted">
            Renderings are artist concepts and may differ from completed construction. Photos may
            show optional upgrades or furnishings that are not standard.
          </p>
          <div className="mt-6">
            <Gallery photos={photos} planName={plan.name} />
          </div>
        </section>
      )}

      {/* Blueprint */}
      {plan.blueprint && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-ink">Floor plan</h2>
          <div className="mt-5">
            <BlueprintView
              src={plan.blueprint}
              alt={`${plan.name} floor plan blueprint`}
              pdfHref={`/plans/${plan.slug}.pdf`}
              planName={plan.name}
            />
          </div>
        </section>
      )}

      {/* Room-by-room layout (owner-approved text only) */}
      {plan.layout && (
        <section className="mt-12 grid gap-8 rounded-card bg-bone border border-sand p-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Layout, room by room</h2>
            <p className="mt-4 text-sm leading-7 text-muted">{plan.layout.text}</p>
          </div>
          <ul className="space-y-3">
            {plan.layout.rooms.map((r) => (
              <li key={r} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Other plans */}
      <section className="mt-20 border-t border-sand pt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">Other models</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={planUrl(p)}
              className="rounded-full border border-sand bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-clay hover:text-clay"
            >
              {p.name}, {p.sqft.toLocaleString("en-US")} sq ft
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
