import Link from "next/link";
import Image from "next/image";
import type { Plan } from "@/lib/site";
import { bedroomLabel, coverFor, planUrl, usd } from "@/lib/site";

// Card teaser: the summary's first sentence, unless it just repeats the spec
// line ("3 bedrooms with a 4-bedroom option."), in which case skip ahead.
function teaser(plan: Plan): string {
  const sentences = plan.summary.split(". ");
  if (!/^\d+ bedrooms/.test(sentences[0])) return `${sentences[0]}.`;
  return `${sentences[1]}.`;
}

export default function PlanCard({ plan }: { plan: Plan }) {
  const cover = coverFor(plan);
  return (
    <Link
      href={planUrl(plan)}
      className="group overflow-hidden rounded-card border border-sand bg-paper transition-shadow hover:shadow-[0_12px_40px_-12px_rgba(16,40,11,0.25)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-2">
        {cover ? (
          <Image
            src={cover}
            alt={`${plan.name} exterior`}
            fill
            sizes="(min-width: 768px) 33vw, 90vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          // No photography yet: show the blueprint instead.
            <Image
            src={plan.blueprint!}
            alt={`${plan.name} floor plan`}
            fill
            sizes="(min-width: 768px) 33vw, 90vw"
            className="object-contain p-6"
          />
        )}
        {plan.firstRelease && (
          <span className="absolute left-3 top-3 rounded-full bg-clay px-3 py-1 text-xs font-semibold text-white">
            Now reserving
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-ink">{plan.name}</h3>
          {plan.price ? (
            <p className="shrink-0 text-sm font-semibold text-clay">From {usd(plan.price)}</p>
          ) : (
            <p className="shrink-0 text-sm text-muted">{plan.sqft.toLocaleString()} sq ft</p>
          )}
        </div>
        <p className="mt-1 text-sm text-muted">
          {bedroomLabel(plan)} · {plan.baths} baths · {plan.stories === 1 ? "Single-story" : "Two-story"}
        </p>
        <p className="mt-3 text-sm leading-6 text-muted">{teaser(plan)}</p>
        <p className="mt-4 text-sm font-semibold text-clay group-hover:text-clay-hover">
          View plan & photos <span aria-hidden>→</span>
        </p>
      </div>
    </Link>
  );
}
