"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links: [string, string][] = [
  ["Floor Plans", "/floor-plans"],
  ["Available Homes", "/available-homes"],
  ["Financing", "/financing"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
    <header className="sticky top-0 z-50 border-b border-sand bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <Link href="/" className="text-lg font-bold tracking-tight text-ink">
          Aspen <span className="text-clay">II</span> Homes
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                pathname === href ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
          <a href={site.phoneHref} className="text-sm font-semibold text-clay hover:text-clay-hover">
            {site.phone}
          </a>
          <Link href="/contact" className="btn-primary !px-4 !py-2">
            Get in touch
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-sand md:hidden"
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

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-0 top-[57px] z-40 flex flex-col gap-1 bg-paper px-5 py-6 md:hidden"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-3 text-lg font-semibold text-ink hover:bg-bone"
            >
              {label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="rounded-md px-3 py-3 text-lg font-semibold text-clay"
          >
            {site.phone}
          </a>
          <Link href="/contact" className="btn-primary mt-4 w-full">
            Get in touch
          </Link>
          <p className="mt-4 px-3 text-xs text-muted">
            {site.address} · {site.hours}
          </p>
        </nav>
      )}
    </header>
  );
}
