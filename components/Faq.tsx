import { faq } from "@/lib/site";

export default function Faq() {
  return (
    <div className="divide-y divide-sand rounded-card bg-card border border-sand">
      {faq.map(([q, a, href]) => (
        <details key={q} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink marker:content-none">
            {q}
            <span
              aria-hidden
              className="shrink-0 text-clay transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-sm leading-6 text-muted">{a}</p>
          <a
            href={href}
            className="mt-3 inline-block text-sm font-medium text-clay hover:text-clay-hover"
          >
            Full answer
          </a>
        </details>
      ))}
    </div>
  );
}
