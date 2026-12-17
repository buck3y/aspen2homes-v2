import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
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
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="eyebrow text-gold">Our process</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
        From first call to keys
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Buying a new home shouldn&apos;t feel like a black box. Here&apos;s exactly how it works
        with Aspen II Homes — and we put the terms in writing at every step.
      </p>

      <ol className="mt-12 space-y-6">
        {detailSteps.map(([title, text, points], i) => (
          <li
            key={title}
            className="grid gap-6 rounded-card border border-sand bg-paper p-7 sm:grid-cols-[auto_1fr_1fr] sm:items-start sm:p-9"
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

      <section className="mt-16 grid gap-8 rounded-card bg-ink p-8 text-bone sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Start with step 01</h2>
          <p className="mt-3 text-sm leading-6 text-on-dark-muted">
            A quick call or the form — that&apos;s it. We follow up {site.followUp}.
          </p>
        </div>
        <div className="[&_input]:!bg-ink [&_input]:!border-ink-2 [&_input]:!text-bone [&_input]:!placeholder:text-on-dark-muted/50">
          <LeadForm intent="process" compact />
        </div>
      </section>
    </div>
  );
}
