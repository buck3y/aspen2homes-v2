import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Fixed Call + Reserve bar on phones; hidden from md up.
 *
 * Height is 3.8125rem (8px + 44px buttons + 8px + 1px border) plus the iOS home
 * indicator inset. The body's pb-16 clears the fixed part; the spacer below adds
 * the inset so the footer's last line is never hidden. CookieBanner stacks above
 * this bar using the same number.
 */
export default function MobileActionBar() {
  return (
    <>
      {/* Keyboard focus and #anchors scroll clear of the bar instead of landing behind it. */}
      <style>{`@media (max-width: 767px) { html { scroll-padding-bottom: calc(4.5rem + env(safe-area-inset-bottom)); } }`}</style>
      <div aria-hidden className="h-[env(safe-area-inset-bottom)] md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-sand bg-paper/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a
          href={site.phoneHref}
          className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-sand bg-card px-4 text-sm font-semibold text-ink"
        >
          Call {site.phone}
        </a>
        <Link
          href="/floor-plans/sunset-retreat#reserve"
          className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-ink px-4 text-sm font-semibold text-paper transition-colors hover:bg-ink/90"
        >
          Reserve a home
        </Link>
      </div>
    </>
  );
}
