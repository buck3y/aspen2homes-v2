import { faq } from "@/lib/site";

// Native <details>/<summary>: keyboard operable (Enter/Space) and exposed to
// assistive tech with an expanded/collapsed state, no script needed.
export default function Faq() {
  return (
    <div className="divide-y divide-sand overflow-hidden rounded-card border border-sand bg-card">
      {faq.map(([q, a, href]) => (
        <details key={q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-medium text-ink transition-colors marker:content-none hover:bg-sand-2 focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden className="relative block h-3.5 w-3.5 shrink-0 text-clay">
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-current transition-transform duration-200 group-open:rotate-90" />
            </span>
          </summary>
          <div className="px-6 pb-5">
            <p className="text-sm leading-6 text-ink/80">{a}</p>
            <a
              href={href}
              className="mt-3 inline-block text-sm font-medium text-clay hover:text-clay-hover"
            >
              Full answer
            </a>
          </div>
        </details>
      ))}
    </div>
  );
}
