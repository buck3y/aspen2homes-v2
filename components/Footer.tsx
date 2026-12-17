import Link from "next/link";
import Year from "./Year";
import { profiles, serviceAreaNames, site, disclaimer } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-bone">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold">
            Aspen <span className="text-gold">II</span> Homes
          </p>
          <p className="mt-1 text-sm text-on-dark-muted">{site.tagline}</p>
          <address className="mt-5 text-sm not-italic text-on-dark-muted">
            <a href={site.mapsUrl} className="hover:text-bone">
              {site.address}
            </a>
            <br />
            <a href={site.phoneHref} className="hover:text-bone">
              {site.phone}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className="hover:text-bone">
              {site.email}
            </a>
            <br />
            {site.hours}
          </address>
          <p className="mt-5 text-xs text-on-dark-muted">
            {site.license} · {site.currentEntity} · Building in Tehachapi since {site.since}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="label text-gold">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {(
              [
                ["Home", "/"],
                ["Floor Plans", "/floor-plans"],
                ["Available Homes", "/available-homes"],
                ["Financing", "/financing"],
                ["About", "/about"],
                ["Our Process", "/our-process"],
                ["Contact", "/contact"],
              ] as [string, string][]
            ).map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-on-dark-muted hover:text-bone">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label text-gold">Service area</p>
          <p className="mt-4 text-sm leading-6 text-on-dark-muted">{serviceAreaNames.join(" · ")}</p>
          <p className="label mt-6 text-gold">Find us on</p>
          <ul className="mt-3 space-y-2 text-sm">
            {profiles.map(([name, url]) => (
              <li key={name}>
                <a href={url} className="text-on-dark-muted hover:text-bone" rel="me">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-2">
        <div className="mx-auto max-w-6xl px-5 py-6 text-xs leading-5 text-on-dark-muted/80">
          <p>{disclaimer}</p>
          <p className="mt-3">
            © <Year /> {site.currentEntity}. All rights reserved. ·{" "}
            <Link href="/privacy" className="underline hover:text-bone">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="underline hover:text-bone">
              Terms
            </Link>{" "}
            · Equal Housing Opportunity
          </p>
        </div>
      </div>
    </footer>
  );
}
