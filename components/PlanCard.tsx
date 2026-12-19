import Link from "next/link";
import Image from "next/image";
import type { Plan } from "@/lib/site";
import { bedroomLabel, coverFor, isLandscaped, LANDSCAPED_NOTE, planUrl, usd } from "@/lib/site";

// Card teaser: the summary's first sentence, unless it just repeats the spec
// line ("3 bedrooms with a 4-bedroom option."), in which case skip ahead.
function teaser(plan: Plan): string {
  const sentences = plan.summary.split(".");
  if (!/^\d+ bedrooms/.test(sentences[0])) return `${sentences[0]}.`;
  return `${sentences[1]}.`;
}

const tag = "absolute top-3 rounded-full px-3 py-1 text-xs font-semibold text-paper";

/** Cover image with its status tags; plans without photography get a framed drawing. */
function PlanMedia({ plan, sizes }: { plan: Plan; sizes: string }) {
  const cover = coverFor(plan);
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-sand-2">
      {cover ? (
        <Image
          src={cover}
          alt={`${plan.name} exterior`}
          fill
          sizes={sizes}
          quality={90}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        // No photography yet: show the drawing on a framed sheet, labeled as such.
        <div className="absolute inset-4 overflow-hidden rounded-lg border border-sand bg-white dark:bg-black">
          <Image
            src={plan.blueprint!}
            alt={`${plan.name} floor plan drawing`}
            fill
            sizes={sizes}
            className="plan-inv object-contain p-3 dark:opacity-90"
          />
        </div>
      )}
      {plan.firstRelease && <span className={`${tag} left-3 bg-gold`}>Now reserving</span>}
      {/* This model's only images so far are artist renderings; say so on the card. */}
      {plan.slug === "sunrise-view-residence" && (
        <span className={`${tag} right-3 bg-ink/70`}>Artist rendering</span>
      )}
      {!cover && <span className={`${tag} right-3 bg-ink/70`}>Floor plan drawing</span>}
      {isLandscaped(cover) && <span className={`${tag} right-3 bg-ink/70`}>{LANDSCAPED_NOTE}</span>}
    </div>
  );
}

const stories = (plan: Plan) => (plan.stories === 1 ? "Single-story" : "Two-story");

/**
 * Full card: name, one spec line, bedrooms, teaser, then the link (with the
 * price opposite it where there is one). `compact` is the small image-and-name
 * version used for "Other models".
 */
export default function PlanCard({ plan, compact = false }: { plan: Plan; compact?: boolean }) {
  const sqft = `${plan.sqft.toLocaleString("en-US")} sq ft`;

  if (compact) {
    return (
      <Link
        href={planUrl(plan)}
        className="group flex h-full flex-col overflow-hidden rounded-card border border-sand bg-card shadow-soft transition-shadow hover:shadow-[0_12px_40px_-12px_rgba(16,40,11,0.25)]"
      >
        <PlanMedia plan={plan} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" />
        <div className="p-4">
          <h3 className="font-display text-base font-semibold leading-snug text-ink">{plan.name}</h3>
          <p className="tnum mt-0.5 text-sm text-muted">{sqft}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={planUrl(plan)}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-sand bg-card shadow-soft transition-shadow hover:shadow-[0_12px_40px_-12px_rgba(16,40,11,0.25)]"
    >
      <PlanMedia plan={plan} sizes="(min-width: 768px) 33vw, 90vw" />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-ink">{plan.name}</h3>
        <p className="tnum mt-1 text-sm font-medium text-ink">
          {sqft} · {plan.baths} baths · {stories(plan)}
        </p>
        <p className="mt-0.5 text-sm text-muted">{bedroomLabel(plan)}</p>
        <p className="mt-3 text-base leading-7 text-muted">{teaser(plan)}</p>
        <div className="mt-auto flex items-baseline justify-between gap-3 pt-4">
          <span className="text-base font-semibold text-clay group-hover:text-clay-hover">
            View plan &amp; photos
          </span>
          {plan.price ? (
            <span className="tnum text-sm font-semibold text-ink">From {usd(plan.price)}</span>
          ) : (
            <span className="text-sm text-muted">Ask for pricing</span>
          )}
        </div>
      </div>
    </Link>
  );
}
