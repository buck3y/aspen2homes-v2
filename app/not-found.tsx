import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-28 text-center">
      <p className="font-display text-7xl font-semibold text-sand">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 text-sm text-muted">
        That page doesn&rsquo;t exist or has moved. Try one of these:
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/floor-plans" className="btn-ghost !text-clay hover:!bg-sand-2">Floor plans</Link>
        <Link href="/contact" className="btn-ghost !text-clay hover:!bg-sand-2">Contact</Link>
      </div>
    </div>
  );
}
