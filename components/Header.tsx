"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links: [string, string][] = [
  ["Floor plans", "/floor-plans"],
  ["How it works", "/our-process"],
  ["Financing", "/financing"],
  ["About", "/about"],
];

// Quieter second tier, in the mobile drawer only.
const moreLinks: [string, string][] = [
  ["Gallery", "/gallery"],
  ["Buyer guides", "/guides"],
  ["Areas we serve", "/areas"],
  ["Contact", "/contact"],
];

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const isVisible = (el: HTMLElement) => el.getClientRects().length > 0;

/**
 * "page" on the exact route, "true" when the visitor is somewhere inside it
 * (every plan page keeps Floor plans lit).
 */
function currentState(pathname: string, href: string): "page" | "true" | undefined {
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile drawer: scroll lock, inert page behind, Escape, Tab trap, and
  // close if the viewport grows into the desktop layout.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const behind = Array.from(document.querySelectorAll<HTMLElement>("main, body > footer"));
    behind.forEach((el) => el.setAttribute("inert", ""));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = [
        ...(headerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
        ...(drawerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
      ].filter(isVisible);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !active || !nodes.includes(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !active || !nodes.includes(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => el.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // Close the drawer when the route changes (state adjusted during render).
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 border-b border-sand bg-paper/80 backdrop-blur-md transition-shadow ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(20,16,10,0.45)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-8 px-5 py-3">
          <Link href="/" className="shrink-0" aria-label="Aspen II Homes, home">
            {/* Only the logo for the active theme is fetched: the hidden one stays lazy. */}
            <Image
              src="/assets/logo-full-clean.png"
              alt="Aspen II Homes"
              width={1265}
              height={871}
              sizes="96px"
              fetchPriority="high"
              className="h-16 w-auto only-light"
            />
            <Image
              src="/assets/logo-full-light.png"
              alt=""
              width={1265}
              height={871}
              sizes="96px"
              fetchPriority="high"
              className="h-16 w-auto only-dark"
              aria-hidden
            />
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
            {links.map(([label, href]) => {
              const state = currentState(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={state}
                  className={`whitespace-nowrap text-base transition-colors ${
                    state ? "font-semibold text-clay" : "font-medium text-muted hover:text-ink"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto hidden items-center gap-2 sm:flex">
            <a
              href={site.phoneHref}
              aria-label={`Call us at ${site.phone}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-ink px-5 py-2.5 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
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
            <Link
              href="/floor-plans/sunset-retreat#reserve"
              className="hidden items-center whitespace-nowrap rounded-full border-2 border-ink px-5 py-2.5 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper lg:inline-flex"
            >
              Reserve a home
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand lg:hidden sm:ml-0"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-5" aria-hidden>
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
          ref={drawerRef}
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-0 z-[45] flex flex-col gap-1 overflow-y-auto bg-paper px-5 pb-8 pt-24 lg:hidden"
        >
          {links.map(([label, href]) => {
            const state = currentState(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={state}
                className={`rounded-md px-3 py-3 text-lg hover:bg-sand-2 ${
                  state ? "font-semibold text-clay" : "font-medium text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
          {/* Two clear actions. The Call button only shows where the header phone pill is hidden. */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-1">
            <Link
              href="/floor-plans/sunset-retreat#reserve"
              className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-ink px-4 py-2.5 text-base font-semibold text-paper"
            >
              Reserve a home
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center rounded-full border-2 border-ink px-4 py-2.5 text-base font-semibold text-ink sm:hidden"
            >
              Call us
            </a>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-x-2 border-t border-sand pt-4">
            {moreLinks.map(([label, href]) => {
              const state = currentState(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={state}
                    className={`block rounded-md px-3 py-2.5 text-base hover:bg-sand-2 ${
                      state ? "font-semibold text-clay" : "font-medium text-muted hover:text-ink"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 px-3 text-xs text-muted">
            {site.address}. {site.hours}
          </p>
        </nav>
      )}
    </>
  );
}
