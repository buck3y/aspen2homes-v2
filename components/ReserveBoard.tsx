"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "./LeadForm";
import { offer, plans, site, usd } from "@/lib/site";

const releaseHomes = offer.release.filter(([home]) => /^Home /.test(home));
const waitlistRows = offer.release.filter(([home]) => !/^Home /.test(home));
const releaseSlug = plans.find((p) => p.name === offer.community)?.slug ?? "sunset-retreat";

/**
 * The reservation board: one card per release home plus the waitlist,
 * each button pre-selects the home in the form below and scrolls to it.
 * This is the page's whole job — turning a visitor into a reservation.
 */
export default function ReserveBoard() {
  const [home, setHome] = useState("");
  const formRef = useRef<HTMLDivElement>(null);

  function pick(value: string) {
    setHome(value);
    // Pull the form up to the top of the viewport, then land on the first field.
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      formRef.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    }, 450);
  }

  const single = releaseHomes.length + waitlistRows.length === 1;

  return (
    <div id="reserve" className="scroll-mt-24">
      <div
        className={
          single
            ? "grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start"
            : "grid gap-4 md:grid-cols-2"
        }
      >
        {releaseHomes.map(([name, status]) => (
          <div
            key={name}
            className="flex flex-col overflow-hidden rounded-card bg-card border border-sand transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Link
              href={`/gallery#${releaseSlug}`}
              className="block"
              aria-label={`See photos of the ${name} home`}
            >
              <Image
                src="/assets/photos/sunset-retreat/01.webp"
                alt={`${name}: the Sunset Retreat model exterior`}
                width={1536}
                height={1024}
                className="aspect-[16/10] w-full object-cover"
              />
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-xl font-semibold tracking-tight text-ink">{name}</p>
                <span className="rounded-full bg-ink px-3 py-0.5 text-xs font-semibold text-paper">
                  {status}
                </span>
              </div>
              <p className="tnum mt-4 text-2xl font-semibold tracking-tight text-ink">
                From {usd(offer.from)}
              </p>
              <p className="mt-2 text-sm text-muted">
                {offer.sqft.toLocaleString("en-US")} sq ft &middot; 3 bd + 4-bed option &middot; 2 ba
                &middot; about {offer.moveIn} to move-in
              </p>
              <button
                type="button"
                onClick={() => pick(name)}
                className="btn-primary mt-auto w-full !rounded-full pt-0"
                style={{ marginTop: "1.25rem" }}
              >
                Reserve {name}
              </button>
            </div>
          </div>
        ))}

        {waitlistRows.map(([name, status]) => (
          <div
            key={name}
            className="flex flex-col overflow-hidden rounded-card bg-bone border border-sand transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Image
              src="/assets/blueprints/sunset-retreat.webp"
              alt=""
              width={1536}
              height={1024}
              className="plan-inv aspect-[16/10] w-full object-cover opacity-70"
              aria-hidden
            />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-xl font-semibold tracking-tight text-ink">{name}</p>
                <span className="rounded-full bg-taupe px-3 py-0.5 text-xs font-semibold text-ink">
                  {status}
                </span>
              </div>
              <p className="mt-4 text-2xl font-semibold tracking-tight text-ink">Pricing TBA</p>
              <button
                type="button"
                onClick={() => pick(name)}
                className="btn-gold mt-auto w-full !rounded-full"
                style={{ marginTop: "1.25rem" }}
              >
                Join the {name} waitlist
              </button>
            </div>
          </div>
        ))}
      <div
          id="reserve-form"
          ref={formRef}
          className={single ? "scroll-mt-24" : "mx-auto mt-10 max-w-2xl scroll-mt-24 md:col-span-2"}
        >
        <LeadForm
          key={home || "any"}
          intent="reserve"
          defaultHome={home}
          title="Reserve or ask"
          blurb={`We reply ${site.followUp}.`}
        />
      </div>
      </div>
    </div>
  );
}
