import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  blurb?: string;
  children?: ReactNode;
};

/** Plain page title: left-aligned, no marketing band. */
export default function PageHero({ title, blurb, children }: Props) {
  return (
    <section className="border-b border-sand bg-paper">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-10 sm:pb-10 sm:pt-14">
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        {blurb && <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{blurb}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
