"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links: [string, string][] = [
  ["For sale", "/floor-plans/sunset-retreat"],
  ["Floor plans", "/floor-plans"],
  ["About", "/about"],
  ["Areas we serve", "/areas"],
];

// Click/keyboard/hover menu on desktop, flat list in the mobile drawer.
const resourceLinks: [string, string][] = [
  ["How It Works", "/our-process"],
  ["Financing", "/financing"],
  ["Buyer guides", "/guides"],
  ["Gallery", "/gallery"],
];
const resourcePrefixes = resourceLinks.map(([, href]) => href);

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const isVisible = (el: HTMLElement) => el.getClientRects().length > 0;

/**
 * "page" on the exact route, "true" when the visitor is somewhere inside it
 * (a plan page keeps Floor plans lit; the for-sale home is its own tab).
 */
function currentState(pathname: string, href: string): "page" | "true" | undefined {
  if (pathname === href) return "page";
  // A plan page keeps Floor plans lit, unless that page is already its own tab (For sale).
  const ownTab = links.some(([, h]) => h === pathname);
  if (href === "/floor-plans" && pathname.startsWith("/floor-plans/") && !ownTab) return "true";
  return undefined;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const resRef = useRef<HTMLDivElement>(null);
  const resButtonRef = useRef<HTMLButtonElement>(null);
  const resListRef = useRef<HTMLUListElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const focusFirst = useRef(false);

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

  // Close both menus when the route changes (state adjusted during render).
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
    setResOpen(false);
  }

  // Resources menu: click outside closes; ArrowDown from the button lands on
  // the first link once the menu is visible.
  useEffect(() => {
    if (!resOpen) return;
    if (focusFirst.current) {
      focusFirst.current = false;
      resListRef.current?.querySelector<HTMLElement>("a")?.focus();
    }
    const onDown = (e: PointerEvent) => {
      if (!resRef.current?.contains(e.target as Node)) setResOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [resOpen]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Hover intent: a short delay in, a longer one out, so crossing the gap
  // between the button and the panel never flickers it. Mouse only; touch
  // and pen go through the click toggle.
  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setResOpen(next), next ? 80 : 220);
  };

  const onResKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && resOpen) {
      e.stopPropagation();
      setResOpen(false);
      resButtonRef.current?.focus();
    }
  };

  const onButtonKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (resOpen) resListRef.current?.querySelector<HTMLElement>("a")?.focus();
      else {
        focusFirst.current = true;
        setResOpen(true);
      }
    }
  };

  const onListKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("a"));
    const i = items.indexOf(document.activeElement as HTMLElement);
    const move = (to: number) => {
      e.preventDefault();
      items[(to + items.length) % items.length]?.focus();
    };
    if (e.key === "ArrowDown") move(i + 1);
    else if (e.key === "ArrowUp") move(i - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(items.length - 1);
  };

  const onResBlur = (e: React.FocusEvent) => {
    if (!resRef.current?.contains(e.relatedTarget as Node | null)) setResOpen(false);
  };

  const resourcesActive = resourcePrefixes.some((p) => pathname.startsWith(p));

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
            <div
              ref={resRef}
              className="relative"
              onPointerEnter={hover(true)}
              onPointerLeave={hover(false)}
              onKeyDown={onResKeyDown}
              onBlur={onResBlur}
            >
              <button
                ref={resButtonRef}
                type="button"
                aria-expanded={resOpen}
                aria-controls="resources-menu"
                onClick={() => {
                  window.clearTimeout(hoverTimer.current);
                  setResOpen((v) => !v);
                }}
                onKeyDown={onButtonKeyDown}
                className={`inline-flex items-center gap-1.5 text-base transition-colors ${
                  resourcesActive
                    ? "font-semibold text-clay"
                    : resOpen
                      ? "font-medium text-ink"
                      : "font-medium text-muted hover:text-ink"
                }`}
              >
                Resources
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  className={`mt-0.5 transition-transform duration-200 ${resOpen ? "rotate-180" : ""}`}
                >
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div
                id="resources-menu"
                className={`absolute left-0 top-full pt-3 transition-[opacity,transform] duration-200 ${
                  resOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
                }`}
              >
                <ul
                  ref={resListRef}
                  onKeyDown={onListKeyDown}
                  className="min-w-48 rounded-card border border-sand bg-card py-2 shadow-[0_12px_40px_-12px_rgba(16,40,11,0.25)]"
                >
                  {resourceLinks.map(([label, href]) => {
                    const state = currentState(pathname, href) ?? (pathname.startsWith(`${href}/`) ? "true" : undefined);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          aria-current={state}
                          className={`block px-4 py-2.5 text-base ${
                            state ? "font-semibold text-clay" : "text-muted hover:bg-sand-2 hover:text-ink"
                          }`}
                        >
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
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
              className="hidden items-center whitespace-nowrap rounded-full border-2 border-ink px-5 py-2.5 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper xl:inline-flex"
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
          <div className="mb-3 flex items-center justify-between px-3 sm:hidden">
            <a href={site.phoneHref} className="text-sm font-semibold text-ink">
              {site.phone}
            </a>
          </div>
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
          <p className="mb-1 mt-3 px-3 text-xs font-semibold uppercase tracking-wide text-muted">Resources</p>
          {resourceLinks.map(([label, href]) => {
            const state = currentState(pathname, href) ?? (pathname.startsWith(`${href}/`) ? "true" : undefined);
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
          <Link
            href="/floor-plans/sunset-retreat#reserve"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full border-2 border-ink px-5 py-2.5 text-base font-semibold text-ink"
          >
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
