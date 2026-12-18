import Link from "next/link";

type Props = {
  href: string;
  title: string;
  blurb: string;
  cta: string;
};

/** Whole-card link used for guides and related-reading rows. */
export default function GuideCard({ href, title, blurb, cta }: Props) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-card border border-sand bg-card p-6 transition-colors hover:border-muted"
    >
      <h3 className="text-lg font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{blurb}</p>
      <span className="mt-auto pt-5 text-sm font-semibold text-clay group-hover:text-clay-hover">
        {cta} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">&rarr;</span>
      </span>
    </Link>
  );
}
