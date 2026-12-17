import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  blurb?: string;
  children?: ReactNode;
};

/** Page opening band: white canvas, big ink headline, hairline below. GitHub-clean. */
export default function PageHero({ eyebrow, title, blurb, children }: Props) {
  return (
    <section className="border-b border-sand bg-paper">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-16 text-center sm:pb-14 sm:pt-20">
        <p className="eyebrow text-clay">{eyebrow}</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        {blurb && <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted">{blurb}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
