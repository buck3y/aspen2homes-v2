import Image from "next/image";

/**
 * Full-bleed photo mosaic, tilted tiles, masked to white in the center so
 * headline copy sits on clean canvas and the photos frame the edges.
 * (Direction borrowed from tv.chooch.net's poster wall.)
 */
const TILES = [
  "/assets/photos/sunset-retreat/04.webp",
  "/assets/photos/sunset-retreat/01.webp",
  "/assets/photos/tranquil-oasis/03.webp",
  "/assets/photos/sunset-retreat/05.webp",
  "/assets/photos/sunset-retreat/17.webp",
  "/assets/photos/tranquil-oasis/04.webp",
  "/assets/photos/sunset-retreat/09.webp",
  "/assets/photos/sunrise-view/01.webp",
  "/assets/photos/sunset-retreat/03.webp",
  "/assets/photos/tranquil-abode/03.webp",
  "/assets/photos/sunset-retreat/16.webp",
  "/assets/photos/enchanted-haven/03.webp",
  "/assets/photos/sunset-retreat/02.webp",
  "/assets/photos/tranquil-oasis/06.webp",
  "/assets/photos/sunset-retreat/06.webp",
  "/assets/photos/sunrise-view/02.webp",
  "/assets/photos/sunset-retreat/12.webp",
  "/assets/photos/tranquil-abode/04.webp",
];

const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1"];

const MASK =
  "radial-gradient(ellipse 78% 68% at 50% 42%, transparent 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.85) 62%, black 80%)";

export default function PhotoWall({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
    >
      <div className="grid h-full w-full grid-cols-3 gap-3 p-3 sm:grid-cols-4 lg:grid-cols-6">
        {TILES.map((src, i) => (
          <div key={src} className={`relative overflow-hidden rounded-lg ${TILT[i % TILT.length]}`}>
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 17vw, 33vw"
              className="object-cover"
              tabIndex={-1}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
