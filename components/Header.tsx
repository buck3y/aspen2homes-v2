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
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // The homepage hero is dark ink: header sits on it with light text until scrolled.
  const light = pathname === "/" && !scrolled;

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

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        light
          ? "bg-ink"
          : scrolled
            ? "bg-paper/90 shadow-[0_1px_0_0_var(--color-sand)] backdrop-blur-md"
            : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link
          href="/"
          className={`font-display text-xl font-semibold tracking-tight ${light ? "text-bone" : "text-ink"}`}
        >
          Aspen <span className={light ? "text-gold" : "text-clay"}>II</span> Homes
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                light ? "text-bone/85 hover:text-bone" : "text-muted hover:text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className={`text-sm font-semibold ${light ? "text-bone" : "text-clay hover:text-clay-hover"}`}
          >
            {site.phone}
          </a>
          <Link href="/contact" className={`${light ? "btn-gold" : "btn-primary"} !px-5 !py-2.5`}>
            Get in touch
          </Link>
        </nav>

        <button
          type="button"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden ${
            light ? "border-bone/40" : "border-sand"
          }`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-full transition-transform ${
                light && !open ? "bg-bone" : "bg-ink"
              } ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-0.5 w-full transition-opacity ${
                light && !open ? "bg-bone" : "bg-ink"
              } ${open ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-full transition-transform ${
                light && !open ? "bg-bone" : "bg-ink"
              } ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-0 top-[68px] z-40 flex flex-col gap-1 bg-paper px-5 py-6 md:hidden"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 font-display text-2xl text-ink hover:bg-sand-2"
            >
              {label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="mt-2 rounded-xl px-3 py-3 font-display text-2xl text-clay"
            onClick={() => setOpen(false)}
          >
            {site.phone}
          </a>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-4 w-full"
          >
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
