import Link from"next/link";
import Image from"next/image";
import type { Plan } from"@/lib/site";
import { bedroomLabel, coverFor, planUrl, usd } from"@/lib/site";

// Card teaser: the summary's first sentence, unless it just repeats the spec
// line ("3 bedrooms with a 4-bedroom option."), in which case skip ahead.
function teaser(plan: Plan): string {
  const sentences = plan.summary.split(".");
  if (!/^\d+ bedrooms/.test(sentences[0])) return `${sentences[0]}.`;
  return `${sentences[1]}.`;
}

export default function PlanCard({ plan }: { plan: Plan }) {
  const cover = coverFor(plan);
  return (
    <Link
      href={planUrl(plan)}
      className="group flex h-full flex-col overflow-hidden rounded-card bg-card border border-sand shadow-soft transition-shadow hover:shadow-[0_12px_40px_-12px_rgba(16,40,11,0.25)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-2">
        {cover ? (
          <Image
            src={cover}
            alt={`${plan.name} exterior`}
            fill
            sizes="(min-width: 768px) 33vw, 90vw"
              quality={90}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          // No photography yet: show the blueprint instead.
            <Image
            src={plan.blueprint!}
            alt={`${plan.name} floor plan`}
            fill
            sizes="(min-width: 768px) 33vw, 90vw"
            className="plan-inv object-contain p-6"
          />
        )}
        {plan.firstRelease && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-paper">
            Now reserving
          </span>
        )}
        {/* This model's only images so far are artist renderings; say so on the card. */}
        {plan.slug === "sunrise-view-residence" && (
          <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-paper">
            Artist rendering
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="whitespace-nowrap font-display text-xl font-semibold text-ink">{plan.name}</h3>
        {plan.price ? (
          <p className="mt-1 text-sm font-semibold text-clay">From {usd(plan.price)}</p>
        ) : (
          <p className="mt-1 text-sm text-muted">{plan.sqft.toLocaleString()} sq ft</p>
        )}
        <p className="mt-1 text-base text-muted">
          {bedroomLabel(plan)}, {plan.baths} baths, {plan.stories === 1 ?"Single-story" :"Two-story"}
        </p>
        <p className="mt-3 text-base leading-7 text-muted">{teaser(plan)}</p>
        <p className="mt-auto pt-4 text-base font-semibold text-clay group-hover:text-clay-hover">
          View plan & photos
        </p>
      </div>
    </Link>
  );
}
