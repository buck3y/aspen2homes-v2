import type { ReactNode } from "react";

const gridBg: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(248,243,231,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(248,243,231,0.045) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
};

type Props = {
  eyebrow: string;
  title: ReactNode;
  blurb?: string;
  children?: ReactNode;
};

/** Dark ink band that opens every inner page. Same dialect as the homepage hero. */
export default function PageHero({ eyebrow, title, blurb, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink text-bone" style={gridBg}>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-8%] h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #c98a00 0%, transparent 65%)" }}
      />
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-24 sm:pb-16 sm:pt-28">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {blurb && <p className="mt-5 max-w-2xl text-base leading-7 text-on-dark-muted">{blurb}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
