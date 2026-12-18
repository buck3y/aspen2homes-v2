import Image from "next/image";
import Link from "next/link";
import Year from "./Year";
import { profiles, serviceAreaNames, site, disclaimer } from "@/lib/site";

const FIND_ICONS: Record<string, string> = {
  Google: "/assets/find-google.png",
  Houzz: "/assets/find-houzz.png",
  BuildZoom: "/assets/find-buildzoom.png",
};

// Hover: ink color plus an underline, so the change is not color alone.
const linkHover = "transition-colors hover:text-ink hover:underline hover:underline-offset-4";

const columns: { heading: string; links: [string, string][] }[] = [
  {
    heading: "Homes",
    links: [
      ["Reserve a home", "/floor-plans/sunset-retreat#reserve"],
      ["Floor plans", "/floor-plans"],
      ["Semi-custom homes", "/semi-custom-homes"],
      ["Gallery", "/gallery"],
    ],
  },
  {
    heading: "Buying",
    links: [
      ["How it works", "/our-process"],
      ["Financing", "/financing"],
      ["Buyer guides", "/guides"],
    ],
  },
  {
    heading: "Company",
    links: [
      ["About", "/about"],
      ["Areas we serve", "/areas"],
      ["Contact", "/contact"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-sand bg-bone">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 md:grid-cols-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Image
            src="/assets/logo-full-clean.png"
            alt="Aspen II Homes"
            width={1265}
            height={871}
            sizes="144px"
            className="h-24 w-auto only-light"
          />
          <Image
            src="/assets/logo-full-light.png"
            alt=""
            width={1265}
            height={871}
            sizes="144px"
            className="h-24 w-auto only-dark"
            aria-hidden
          />
          <p className="mt-2 text-base text-muted">{site.tagline}</p>
          <address className="mt-5 text-sm not-italic leading-6 text-muted">
            <a href={site.mapsUrl} className={linkHover}>
              {site.address}
            </a>
            <br />
            <a href={site.phoneHref} className={linkHover}>
              {site.phone}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className={linkHover}>
              {site.email}
            </a>
          </address>
          <p className="label mt-6 text-ink">Service area</p>
          <p className="mt-3 text-sm leading-6 text-muted">{serviceAreaNames.join(", ")}</p>
          <p className="mt-5 text-xs text-muted">
            {site.license} &middot; {site.currentEntity} &middot; Building in Tehachapi since {site.since}
          </p>
        </div>

        {columns.map(({ heading, links }) => (
          <nav key={heading} aria-label={`Footer, ${heading}`}>
            <p className="label text-ink">{heading}</p>
            <ul className="mt-4 space-y-2.5 text-base">
              {links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className={`text-muted ${linkHover}`}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <p className="label text-ink">Find us on</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {profiles.map(([name, url]) => (
              <li key={name}>
                <a
                  href={url}
                  className={`inline-flex items-center gap-2.5 text-muted ${linkHover}`}
                  rel="me"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                    <Image
                      src={FIND_ICONS[name]}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 object-contain"
                    />
                  </span>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-sand">
        <div className="mx-auto max-w-6xl px-5 py-6 text-xs leading-5 text-muted">
          <p>{disclaimer}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="w-full sm:w-auto">
              © <Year /> {site.currentEntity} All rights reserved.
            </span>
            <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="underline underline-offset-2 hover:text-ink">
              Terms
            </Link>
            <Link href="/sms-terms" className="underline underline-offset-2 hover:text-ink">
              Text terms
            </Link>
            <span>Equal Housing Opportunity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
