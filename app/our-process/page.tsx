import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { buyingSteps, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Process — From First Call to Keys",
  description: `How buying a new Aspen II Homes home works: share your goals, review financing options, reserve and customize your finishes before construction.`,
};

const detailSteps: [string, string, string[]][] = [
  [
    "Tell us your goals",
    "Share your budget, timeline and whether you're a first-time buyer. A quick call or form is all it takes.",
    ["What you're looking for", "Budget range", "Timeline", "Financing questions"],
  ],
  [
    "We explain your options",
    "We introduce you to lenders and explain the programs, early-buyer savings and credits that may apply to you.",
    ["0% down eligibility", "Early-buyer credit", "Rate buydowns", "FHA / VA / conventional"],
  ],
  [
    "Reserve & customize",
    "Reserve your home, choose your model and personalize your finishes before it is built. Pricing terms are in your reservation agreement.",
    ["Choose your model", "Select finishes", "Reservation agreement", "Construction updates"],
  ],
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title="How it works"
        blurb="Buying a new home shouldn't feel like a black box. Here's exactly how it works with Aspen II Homes — and we put the terms in writing at every step."
      />
      <div className="mx-auto max-w-6xl px-5 py-16">
      <ol className="space-y-6">
        {detailSteps.map(([title, text, points], i) => (
          <li
            key={title}
            className="grid gap-6 rounded-card bg-card border border-sand p-7 sm:grid-cols-[auto_1fr_1fr] sm:items-start sm:p-9"
          >
            <p className="font-display text-5xl font-semibold text-sand">
              {String(i + 1).padStart(2, "0")}
            </p>
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </div>
            <ul className="space-y-2">
              {points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-ink">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  {pt}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Words we use</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          {(
            [
              ["Earnest money", "A small deposit that shows you mean it. It goes toward the purchase at closing."],
              ["Escrow", "A neutral company holds the money and paperwork until everything is signed and recorded."],
              ["Closing", "The final step: money changes hands, the title transfers, you get the keys."],
              ["Walk-through", "One last look before closing to check the home is complete and nothing is damaged."],
            ] as [string, string][]
          ).map(([term, def]) => (
            <div key={term}>
              <dt className="font-semibold text-ink">{term}</dt>
              <dd className="mt-1 text-sm leading-6 text-muted">{def}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16 grid gap-8 rounded-card border border-sand bg-bone p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Start with a call</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            A quick call or the form — that&rsquo;s it. We follow up {site.followUp}.
          </p>
        </div>
        <div className="[&_input]:!bg-ink [&_input]:!border-ink-2 [&_input]:!text-bone [&_input]:!placeholder:text-muted/50">
          <LeadForm intent="process" compact />
        </div>
      </section>
      </div>
    </>
  );
}
