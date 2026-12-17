import Image from "next/image";
import Link from "next/link";
import Year from "./Year";
import { profiles, serviceAreaNames, site, disclaimer } from "@/lib/site";

const FIND_ICONS: Record<string, string> = {
  Google: "/assets/find-google.png",
  Houzz: "/assets/find-houzz.png",
  BuildZoom: "/assets/find-buildzoom.png",
};

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-sand bg-bone">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/assets/logo-full-clean.png"
            alt="Aspen II Homes"
            width={1265}
            height={871}
            className="h-24 w-auto only-light"
          />
          <Image
            src="/assets/logo-full-light.png"
            alt=""
            width={1265}
            height={871}
            className="h-24 w-auto only-dark"
            aria-hidden
          />
          <p className="mt-2 text-base text-muted">{site.tagline}</p>
          <address className="mt-5 text-sm not-italic leading-6 text-muted">
            <a href={site.mapsUrl} className="hover:text-ink">
              {site.address}
            </a>
            <br />
            <a href={site.phoneHref} className="hover:text-ink">
              {site.phone}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className="hover:text-ink">
              {site.email}
            </a>
            <br />
            {site.hours}
          </address>
          <p className="mt-3 text-sm text-muted">Equal Housing Opportunity.</p>
          <p className="mt-5 text-xs text-muted">
            {site.license}, {site.currentEntity}. Building in Tehachapi since {site.since}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="label text-ink">Explore</p>
          <ul className="mt-4 space-y-2.5 text-base">
            {(
              [
                ["Home", "/"],
                ["Floor plans", "/floor-plans"],
                ["For sale", "/floor-plans/sunset-retreat"],
                ["Financing", "/financing"],
                ["About", "/about"],
                ["Our Process", "/our-process"],
                ["Contact", "/contact"],
                ["Semi-custom homes", "/semi-custom-homes"],
                ["Buyer guides", "/guides"],
                ["Areas", "/areas"],
                ["Gallery", "/gallery"],
              ] as [string, string][]
            ).map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-muted hover:text-ink">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label text-ink">Service area</p>
          <p className="mt-4 text-sm leading-6 text-muted">{serviceAreaNames.join(", ")}</p>
          <p className="label mt-6 text-ink">Find us on</p>
          <ul className="mt-3 space-y-2 text-sm">
            {profiles.map(([name, url]) => (
              <li key={name}>
                <a
                  href={url}
                  className="inline-flex items-center gap-2.5 text-muted hover:text-ink"
                  rel="me"
                >
                  <Image
                    src={FIND_ICONS[name]}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4 object-contain"
                  />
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
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              © <Year /> {site.currentEntity}. All rights reserved.
            </span>
            <Link href="/privacy" className="underline hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="underline hover:text-ink">
              Terms
            </Link>
            <Link href="/sms-terms" className="underline hover:text-ink">
              Text terms
            </Link>
            <span>Equal Housing Opportunity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
