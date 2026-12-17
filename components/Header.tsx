"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/site";

const links: [string, string][] = [
  ["The Homes", "/floor-plans"],
  ["What's Available", "/available-homes"],
  ["Financing", "/financing"],
  ["How It Works", "/our-process"],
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
    <header className="sticky top-0 z-50 border-b border-sand bg-paper/80 backdrop-blur-md">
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
              className={`text-base transition-colors ${
                pathname === href ? "font-semibold text-clay" : "font-medium text-muted hover:text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 sm:flex">
          <ThemeToggle />
          <a href={site.phoneHref} className="btn-quiet hidden !rounded-full !px-4 !py-2 sm:inline-flex">
            {site.phone}
          </a>
          <Link href="/available-homes#reserve" className="btn-primary !rounded-full !px-4 !py-2">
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

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-0 z-40 flex flex-col gap-1 bg-paper px-5 pb-6 pt-24 md:hidden"
        >
          <div className="mb-3 flex items-center justify-between px-3">
            <ThemeToggle />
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
          <Link href="/available-homes#reserve" className="btn-primary mt-4 w-full !rounded-full">
            Reserve a home
          </Link>
          <p className="mt-4 px-3 text-xs text-muted">
            {site.address}. {site.hours}
          </p>
        </nav>
      )}
    </header>
  );
}
