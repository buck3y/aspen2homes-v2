import type { Metadata } from "next";
import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import { kitchenPhoto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Talk to a Local Builder",
  description: `Contact Aspen II Homes in Tehachapi, CA. Call ${site.phone}, email ${site.email}, or send the form. Open daily, ${site.hours}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <p className="eyebrow text-gold">Contact</p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Let&apos;s talk about your home
          </h1>
          <p className="mt-4 text-base leading-7 text-muted">
            Questions about lots, models, financing or timelines? Call, email, or send the form —
            we follow up {site.followUp}.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-2 font-display text-lg font-semibold text-clay" aria-hidden>
                ☎
              </span>
              <div>
                <p className="label text-muted">Phone</p>
                <a href={site.phoneHref} className="text-lg font-semibold text-clay hover:text-clay-hover">
                  {site.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-2 font-display text-lg font-semibold text-clay" aria-hidden>
                ✉
              </span>
              <div>
                <p className="label text-muted">Email</p>
                <a href={`mailto:${site.email}`} className="text-lg font-semibold text-clay hover:text-clay-hover">
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-2 font-display text-lg font-semibold text-clay" aria-hidden>
                ⌂
              </span>
              <div>
                <p className="label text-muted">Office</p>
                <a href={site.mapsUrl} className="text-lg font-semibold text-clay hover:text-clay-hover">
                  {site.address}
                </a>
                <p className="mt-0.5 text-sm text-muted">{site.hours}</p>
              </div>
            </div>
          </div>

          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-card">
            <Image
              src={kitchenPhoto}
              alt="Kitchen in a Sunset Retreat home"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:sticky lg:top-24">
          <LeadForm
            intent="contact"
            title="Send us a message"
            blurb="Budget, timeline, first-time buyer — anything helps us point you the right way."
          />
        </div>
      </div>
    </div>
  );
}
