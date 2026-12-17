import Link from "next/link";
import { site } from "@/lib/site";

/** Fixed Call + Reserve bar on phones; hidden from md up. */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-sand bg-paper/95 p-3 backdrop-blur md:hidden">
      <a
        href={site.phoneHref}
        className="flex flex-1 items-center justify-center rounded-full border border-sand bg-card px-4 py-3 text-sm font-semibold text-ink"
      >
        Call {site.phone}
      </a>
      <Link
        href="/floor-plans/sunset-retreat#reserve"
        className="flex flex-1 items-center justify-center rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink/90"
      >
        Reserve a home
      </Link>
    </div>
  );
}
