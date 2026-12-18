"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { officeSpot, serviceAreaSpots, site } from "@/lib/site";

const CLAY = "#7a561c";
const GOLD = "#d8a43b";

function popupHtml(title: string, sub: string, query: string) {
  const gmaps = `https://www.google.com/maps?q=${encodeURIComponent(query)}`;
  return (
    `<b>${title}</b>` +
    (sub ? `<br/>${sub}` : "") +
    `<br/><a href="${gmaps}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>`
  );
}

export default function ServiceMap({ officeOnly = false, className = "h-[420px] w-full" }: { officeOnly?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Shown behind the map when tiles cannot load (offline, blocked, slow tile server).
  const [tilesFailed, setTilesFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let map: LeafletMap | undefined;
    let cancelled = false;

    async function build() {
      // Leaflet touches window at module scope, so load it client-side only,
      // and only once the map is about to scroll into view.
      const L = (await import("leaflet")).default;
      if (cancelled || !el) return;

      map = L.map(el, { scrollWheelZoom: false }).setView(
        officeOnly ? [officeSpot.lat, officeSpot.lon] : [35.2, -118.2],
        officeOnly ? 15 : 9,
      );

      let anyTile = false;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 17,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      })
        .on("tileload", () => {
          anyTile = true;
          setTilesFailed(false);
        })
        .on("tileerror", () => {
          if (!anyTile) setTilesFailed(true);
        })
        .addTo(map);

      if (!officeOnly) {
        for (const s of serviceAreaSpots) {
          L.circleMarker([s.lat, s.lon], {
            radius: 8,
            color: CLAY,
            weight: 2,
            fillColor: GOLD,
            fillOpacity: 0.85,
          })
            .addTo(map)
            .bindPopup(popupHtml(s.name, "", `${s.name}, California`));
        }
      }

      L.circleMarker([officeSpot.lat, officeSpot.lon], {
        radius: 10,
        color: GOLD,
        weight: 3,
        fillColor: CLAY,
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup(popupHtml("Office & home base", site.address, site.address));
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void build();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      map?.remove();
    };
  }, [officeOnly]);

  return (
    <div className={`relative bg-sand-2 ${className}`}>
      {tilesFailed && (
        <p className="absolute inset-x-0 top-[calc(50%+1.75rem)] px-6 text-center text-sm leading-5 text-muted">
          {officeOnly ? (
            <>
              <span className="font-semibold text-ink">Aspen II Homes office</span>
              <br />
              {site.address}
            </>
          ) : (
            "The map is not loading right now."
          )}
        </p>
      )}
      <div
        ref={ref}
        // Leaflet's stylesheet paints its container grey; keep it clear so the fallback shows through.
        style={{ background: "transparent" }}
        className="absolute inset-0"
        role="region"
        aria-label={officeOnly ? "Map of the Aspen II Homes office in Tehachapi" : "Map of the areas Aspen II Homes builds in"}
      />
    </div>
  );
}
