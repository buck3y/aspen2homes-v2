import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works: from first call to keys",
  description: `How buying or building with Aspen II Homes works: two paths, reserve and customize or semi-custom, then six stages from first call to keys.`,
};

const stages: [string, string, string | null][] = [
  ["Explore", "Look at the current release and the six semi-custom floor plans.", null],
  [
    "Talk it through",
    "Share your goals, budget, financing situation and timeline. We tell you which path and programs fit.",
    null,
  ],
  ["Choose", "Pick a first-release home or one of the six semi-custom models.", null],
  [
    "Review the details",
    "Go over selections, specifications, pricing and contract terms before you commit.",
    null,
  ],
  [
    "Build",
    "Construction with milestone updates along the way. Timing depends on the homesite, permits and conditions.",
    "The California Ranch: about 3 months. Other builds vary.",
  ],
  ["Move in", "Final walkthrough, closing and warranty handoff.", null],
];

// Same chip treatment as the hero reel: says what the photo shows.
const chip =
  "absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-[#f5efe2] backdrop-blur-sm";

const paths = [
  {
    name: "The California Ranch",
    meta: "1,715 sq ft · Single-story · Tehachapi",
    body: "The first homes of the first release. Reserve early and customize your finishes before they are built. Ask about pricing terms.",
    price: "From $459,000",
    photo: "/assets/photos/sunset-retreat/01.webp",
    alt: "The California Ranch, exterior",
    pictured: null,
    status: "Now reserving",
    cta: { href: "/floor-plans/sunset-retreat#reserve", label: "See availability", primary: true },
  },
  {
    name: "Semi-custom: choose your model",
    meta: "Six layouts · Curated finishes",
    body: "Pick from our proven model layouts and personalize the details that matter most. A guided path to a brand-new home.",
    price: "Priced by homesite, finishes and options",
    photo: "/assets/photos/enchanted-haven/03.webp",
    alt: "Kitchen in The Post-and-Beam, a home we built",
    pictured: "Pictured: The Post-and-Beam kitchen",
    status: null,
    cta: { href: "/floor-plans", label: "Compare floor plans", primary: false },
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title="How it works"
        blurb="Two ways in, one team. We walk you through every step and put the terms in writing before you commit."
      />

      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {/* Two ways in: equal cards, so it reads as a choice */}
        <h2 className="sr-only">Two ways in</h2>
        <div data-reveal className="grid gap-6 md:grid-cols-2">
          {paths.map((p) => (
            <article
              key={p.name}
              className="flex flex-col overflow-hidden rounded-card border border-sand bg-card shadow-soft"
            >
              <div className="dark-grade relative aspect-[16/10]">
                <Image
                  src={p.photo}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
                  quality={90}
                  className="object-cover"
                />
                {p.pictured && <span className={chip}>{p.pictured}</span>}
                {p.status && (
                  // Same status tag as the plan cards
                  <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-paper">
                    {p.status}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.meta}</p>
                <p className="mt-3 text-base leading-7 text-ink/80">{p.body}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                  <p className={p.cta.primary ? "text-lg font-semibold text-ink" : "text-sm text-muted"}>
                    {p.price}
                  </p>
                  <Link
                    href={p.cta.href}
                    className={`${p.cta.primary ? "btn-primary" : "btn-quiet"} !rounded-full !px-6 !py-3`}
                  >
                    {p.cta.label}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* From first call to keys: a timeline beside a finished interior */}
        <section
          aria-labelledby="steps-heading"
          className="mt-16 grid gap-10 border-t border-sand pt-14 lg:grid-cols-[1fr_24rem] lg:gap-16"
        >
          <div>
            <h2
              id="steps-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink"
            >
              From first call to keys
            </h2>
            <ol data-reveal className="mt-8">
              {stages.map(([title, text, note], i) => (
                <li key={title} className="relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-8 last:pb-0">
                  {/* connector line runs from this marker to the next */}
                  {i < stages.length - 1 && (
                    <span aria-hidden className="absolute bottom-0 left-5 top-10 w-px -translate-x-1/2 bg-sand" />
                  )}
                  <span
                    aria-hidden
                    className="tnum relative flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-card text-sm font-semibold text-clay"
                  >
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-lg font-semibold text-ink">
                      <span className="sr-only">Step {i + 1}: </span>
                      {title}
                    </h3>
                    <p className="mt-1 max-w-xl text-base leading-7 text-muted">{text}</p>
                    {note && <p className="mt-2 text-sm font-medium text-ink">{note}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure className="lg:sticky lg:top-24 lg:self-start">
            <div className="dark-grade relative aspect-[4/3] overflow-hidden rounded-card lg:aspect-[4/5]">
              <Image
                src="/assets/photos/sunset-retreat/04.webp"
                alt="Kitchen in The California Ranch"
                fill
                sizes="(min-width: 1024px) 384px, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs leading-5 text-muted">
              The California Ranch, kitchen.
            </figcaption>
          </figure>
        </section>

        {/* One closing ask, same card as the About page */}
        <section className="mt-16 rounded-card border border-sand bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                Start with a conversation
              </h2>
              <p className="mt-2 max-w-xl text-base leading-7 text-muted">
                Questions about lots, models, financing or timelines? We follow up {site.followUp}.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/floor-plans/sunset-retreat#reserve"
                className="btn-primary !rounded-full !px-6 !py-3"
              >
                Reserve a home
              </Link>
              <a href={site.phoneHref} className="btn-quiet !rounded-full !px-6 !py-3">
                Call {site.phone}
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
