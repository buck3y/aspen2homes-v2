import Link from "next/link";
import type { ReactNode } from "react";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

/**
 * Long-form guide layout: a ~70ch reading column aligned with the page hero's left edge,
 * and a quiet sidebar of the other guides so the right side is not dead space on desktop.
 */
export default function ArticleShell({ current, children }: { current: string; children: ReactNode }) {
  const others = guides.filter((g) => g.href !== current);
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,42rem)_17rem] lg:justify-between">
        <article className="min-w-0">{children}</article>
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start" aria-label="More from Aspen II Homes">
          <div>
            <h2 className="text-sm font-semibold text-ink">More guides</h2>
            <ul className="mt-3 divide-y divide-sand border-y border-sand">
              {others.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="block py-3 text-sm font-medium leading-6 text-clay hover:text-clay-hover"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guides" className="block py-3 text-sm leading-6 text-muted hover:text-ink">
                  All buyer guides
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-ink">Questions?</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Call{" "}
              <a className="font-semibold text-clay hover:text-clay-hover" href={site.phoneHref}>
                {site.phone}
              </a>
              . {site.hours}.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
