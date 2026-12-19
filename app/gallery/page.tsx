import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import { isLandscaped, LANDSCAPED_NOTE, plansSorted } from "@/lib/site";
import captions from "@/data/captions.json";

export const metadata: Metadata = {
  title: "Photo gallery: Sunset Retreat homes and models",
  description:
    "Photography and artist renderings of Aspen II Homes models in Tehachapi, CA, labeled by model. Photos may show optional upgrades; features and finishes vary by home.",
};

const caps = captions as Record<string, string>;

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Photo gallery"
        blurb="Sets labeled by model. Artist renderings are marked and may differ from completed construction; photos may show optional upgrades or furnishings that are not standard. Yards marked virtually landscaped were edited to show lawn and plantings; the houses are unedited."
      />
      <div className="mx-auto max-w-6xl space-y-16 px-5 py-16">
        {plansSorted.map((p) => {
          const photos = p.photos.map((src) => ({
            src,
            caption: `${caps[src.replace("/assets/photos/", "")] ?? p.name}${isLandscaped(src) ? ` · ${LANDSCAPED_NOTE.toLowerCase()}` : ""}`,
          }));
          return (
            <section key={p.slug} id={p.slug} className="scroll-mt-24">
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">{p.name}</h2>
                <span className="rounded-full bg-taupe px-3 py-0.5 text-xs font-semibold text-ink">
                  {photos.length === 0
                    ? "Blueprint only, no photos yet"
                    : p.rendering
                      ? "Artist renderings"
                      : "Photography"}
                </span>
              </div>
              {photos.length > 0 ? (
                <div className="mt-6">
                  <Gallery photos={photos} planName={p.name} />
                </div>
              ) : (
                <p className="mt-4 text-sm leading-6 text-muted">
                  No photography supplied yet.{" "}
                  <Link href={`/floor-plans/${p.slug}`} className="font-semibold text-clay hover:underline">
                    See the blueprint and specs
                  </Link>
                  .
                </p>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
