"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links: [string, string][] = [
  ["For sale", "/floor-plans/sunset-retreat"],
  ["Floor plans", "/floor-plans"],
  ["How It Works", "/our-process"],
  ["About", "/about"],
  ["Areas we serve", "/areas"],
];

// Hover menu on desktop, flat list in the mobile drawer.
const resourceLinks: [string, string][] = [
  ["Financing", "/financing"],
  ["Buyer guides", "/guides"],
  ["Gallery", "/gallery"],
];
const resourcePrefixes = resourceLinks.map(([, href]) => href);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
    <header
        className={`sticky top-0 z-50 border-b border-sand bg-paper/80 backdrop-blur-md transition-shadow ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(20,16,10,0.45)]" : ""
        }`}
      >
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-5 py-3">
        <Link href="/" className="shrink-0" aria-label="Aspen II Homes — home">
          <Image
            src="/assets/logo-full-clean.png"
            alt="Aspen II Homes"
            width={1265}
            height={871}
            className="h-16 w-auto only-light"
            priority
          />
          <Image
            src="/assets/logo-full-light.png"
            alt=""
            width={1265}
            height={871}
            className="h-16 w-auto only-dark"
            aria-hidden
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`whitespace-nowrap text-base transition-colors ${
                pathname === href ? "font-semibold text-clay" : "font-medium text-muted hover:text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 text-base transition-colors ${
                resourcePrefixes.some((p) => pathname.startsWith(p))
                  ? "font-semibold text-clay"
                  : "font-medium text-muted group-hover:text-ink group-focus-within:text-ink"
              }`}
            >
              Resources
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden className="mt-0.5">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="invisible absolute left-0 top-full translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <ul className="min-w-48 rounded-card border border-sand bg-card py-2 shadow-[0_12px_40px_-12px_rgba(16,40,11,0.25)]">
                {resourceLinks.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`block px-4 py-2.5 text-base ${
                        pathname.startsWith(href) ? "font-semibold text-clay" : "text-muted hover:bg-sand-2 hover:text-ink"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>

        <div className="ml-auto hidden items-center gap-2 sm:flex">
            <a
              href={site.phoneHref}
              aria-label={`Call us at ${site.phone}`}
              className="hidden items-center gap-2 whitespace-nowrap rounded-full border-2 border-ink px-5 py-2.5 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper sm:inline-flex"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {site.phone}
            </a>
          <Link href="/floor-plans/sunset-retreat#reserve" className="hidden items-center whitespace-nowrap rounded-full border-2 border-ink px-5 py-2.5 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper xl:inline-flex">
            Reserve a home
          </Link>
        </div>

        <button
          type="button"
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-sand lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-full bg-ink transition-transform ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-0.5 w-full bg-ink transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-full bg-ink transition-transform ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

    </header>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-0 z-40 flex flex-col gap-1 bg-paper px-5 pb-6 pt-24 md:hidden"
        >
          <div className="mb-3 flex items-center justify-between px-3">
                <a href={site.phoneHref} className="text-sm font-semibold text-ink">
              {site.phone}
            </a>
          </div>
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-3 text-lg font-medium text-ink hover:bg-sand-2"
            >
              {label}
            </Link>
          ))}
          <p className="mb-1 mt-3 px-3 text-xs font-semibold uppercase tracking-wide text-muted">Resources</p>
          {resourceLinks.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-3 text-lg font-medium text-ink hover:bg-sand-2"
            >
              {label}
            </Link>
          ))}
          <Link href="/floor-plans/sunset-retreat#reserve" className="mt-4 inline-flex w-full items-center justify-center rounded-full border-2 border-ink px-5 py-2.5 text-base font-semibold text-ink">
            Reserve a home
          </Link>
          <p className="mt-4 px-3 text-xs text-muted">
            {site.address}. {site.hours}
          </p>
        </nav>
      )}
    </>
  );
}
