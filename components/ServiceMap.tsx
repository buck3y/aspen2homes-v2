"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { officeSpot, serviceAreaSpots } from "@/lib/site";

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

export default function ServiceMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.ready) return;
    el.dataset.ready = "1";
    let cancelled = false;

    // Leaflet touches window at module scope, so load it client-side only.
    void (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el) return;

      const map = L.map(el, { scrollWheelZoom: false }).setView([35.2, -118.2], 9);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 17,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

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

      L.circleMarker([officeSpot.lat, officeSpot.lon], {
        radius: 10,
        color: GOLD,
        weight: 3,
        fillColor: CLAY,
        fillOpacity: 1,
      })
        .addTo(map)
        .bindPopup(
          popupHtml("Office & home base", "30330 Horsethief Dr, Tehachapi, CA 93561", "30330 Horsethief Dr, Tehachapi, CA 93561"),
        );
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return <div ref={ref} className="h-[420px] w-full" aria-label="Map of the areas Aspen II Homes builds in" />;
}