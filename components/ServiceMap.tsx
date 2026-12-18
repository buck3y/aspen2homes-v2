"use client";

import { useEffect, useRef, useState } from "react";
import type { DivIcon, LatLngBoundsExpression, LatLngTuple, Map as LeafletMap, Marker } from "leaflet";
import type { Flavor } from "@protomaps/basemaps";
import "leaflet/dist/leaflet.css";
import { officeSpot, serviceAreaSpots, site } from "@/lib/site";

/*
 * Self-hosted vector basemap: two PMTiles archives in /public/maps, extracted
 * from the Protomaps daily build (OpenStreetMap data, ODbL) and drawn to canvas
 * by protomaps-leaflet. No third-party tile server is involved.
 */
const AREA_ARCHIVE = { url: "/maps/kern-east.pmtiles", dataZoom: 12, bounds: [[34.6, -119.1], [36.0, -117.2]] as LatLngTuple[] };
const OFFICE_ARCHIVE = { url: "/maps/tehachapi-office.pmtiles", dataZoom: 15, bounds: [[35.062, -118.683], [35.116, -118.617]] as LatLngTuple[] };

const ATTRIBUTION =
  '<a href="https://www.openstreetmap.org/copyright">&copy; OpenStreetMap contributors</a> &middot; <a href="https://protomaps.com">Protomaps</a>';

// Basemap palette, drawn from the site tokens in globals.css (bone, sand, ink, clay).
const PALETTE = {
  light: {
    land: "#f1e9db",
    soft: "#ede4d3",
    green: "#e7e6d2",
    water: "#cdd6d6",
    roadMinor: "#e2d7c2",
    roadMajor: "#d6c9ae",
    roadHighway: "#c3b28d",
    rail: "#cfc3ad",
    line: "#cdbfa6",
    building: "#e3d8c3",
    label: "#8a7b64",
    labelHalo: "#f1e9db",
    waterLabel: "#7f9094",
  },
  dark: {
    land: "#1a1712",
    soft: "#1d1913",
    green: "#1d1c15",
    water: "#242c2f",
    roadMinor: "#2d261c",
    roadMajor: "#3b3226",
    roadHighway: "#5c4c33",
    rail: "#3a3226",
    line: "#3a3226",
    building: "#251f17",
    label: "#8f8471",
    labelHalo: "#1a1712",
    waterLabel: "#6b7c82",
  },
} as const;

function brandFlavor(base: Flavor, mode: "light" | "dark"): Flavor {
  const c = PALETTE[mode];
  return {
    ...base,
    background: c.land,
    earth: c.land,
    park_a: c.green,
    park_b: c.green,
    wood_a: c.green,
    wood_b: c.green,
    scrub_a: c.soft,
    scrub_b: c.soft,
    sand: c.soft,
    beach: c.soft,
    glacier: c.land,
    hospital: c.soft,
    industrial: c.soft,
    school: c.soft,
    pedestrian: c.soft,
    aerodrome: c.soft,
    zoo: c.soft, // protomaps-leaflet also paints military land with this
    military: c.soft,
    runway: c.roadMajor,
    pier: c.roadMinor,
    water: c.water,
    buildings: c.building,
    // protomaps-leaflet draws every road class with `major`; highways and
    // major roads are layered on top in extraRules().
    major: c.roadMinor,
    highway: c.roadHighway,
    railway: c.rail,
    boundaries: c.line,
    roads_label_minor: c.label,
    roads_label_minor_halo: c.labelHalo,
    roads_label_major: c.label,
    roads_label_major_halo: c.labelHalo,
    ocean_label: c.waterLabel,
    city_label: c.label,
    city_label_halo: c.labelHalo,
    state_label: c.label,
    state_label_halo: c.labelHalo,
    country_label: c.label,
    landcover: {
      grassland: c.soft,
      barren: c.land,
      urban_area: c.soft,
      farmland: c.soft,
      glacier: c.land,
      scrub: c.soft,
      forest: c.green,
    },
  };
}

// --- service-area shape -----------------------------------------------------

/** Convex hull of the town points, padded by padKm and rounded (hull of circles). Not a legal boundary. */
function paddedHull(points: { lat: number; lon: number }[], padKm: number): LatLngTuple[] {
  const lat0 = points.reduce((s, p) => s + p.lat, 0) / points.length;
  const lon0 = points.reduce((s, p) => s + p.lon, 0) / points.length;
  const kx = 111.32 * Math.cos((lat0 * Math.PI) / 180);
  const ky = 110.57;
  const cloud: [number, number][] = [];
  for (const p of points) {
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      cloud.push([(p.lon - lon0) * kx + Math.cos(a) * padKm, (p.lat - lat0) * ky + Math.sin(a) * padKm]);
    }
  }
  cloud.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: [number, number][] = [];
  for (const p of cloud) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: [number, number][] = [];
  for (const p of [...cloud].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  const hull = [...lower.slice(0, -1), ...upper.slice(0, -1)];
  return hull.map(([x, y]) => [lat0 + y / ky, lon0 + x / kx] as LatLngTuple);
}

// --- markers ---------------------------------------------------------------

function popupHtml(title: string, sub: string, query: string) {
  const gmaps = `https://www.google.com/maps?q=${encodeURIComponent(query)}`;
  return (
    `<b>${title}</b>` +
    (sub ? `<br/>${sub}` : "") +
    `<br/><a href="${gmaps}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>`
  );
}

// Label placements tried in order; the first that does not collide wins.
type Dir = "right" | "left" | "top" | "bottom" | "top-right" | "top-left" | "bottom-right" | "bottom-left";
const DEFAULT_DIRS: Dir[] = ["right", "left", "top", "bottom", "top-right", "bottom-right", "top-left", "bottom-left"];
const TOWN_DIRS: Record<string, Dir[]> = {
  // The Tehachapi cluster is crowded: Cummings Valley sits on top of Tehachapi
  // and Golden Hills just west, so each label gets its own side.
  Tehachapi: ["right", "top-right", "top", "top-left"],
  "Cummings Valley": ["bottom-right", "right", "bottom"],
  "Golden Hills": ["top-left", "left", "top", "bottom-left"],
  "Bear Valley Springs": ["top-left", "top", "left", "top-right"],
  "Stallion Springs": ["left", "bottom-left", "bottom"],
};
// Placement priority: earlier entries claim their space first.
const PRIORITY = ["Aspen II Homes office", "Tehachapi", "Golden Hills", "Bear Valley Springs", "Stallion Springs", "Cummings Valley"];

// Basemap towns kept (quietly) around the service area for orientation.
const CONTEXT_PLACES = new Set(["Bakersfield", "Lancaster", "Rosamond", "Boron", "Lake Isabella"]);

const DOT_BOX = 28; // hit area of a town dot
const PIN = 26; // office badge diameter

interface Item {
  name: string;
  marker: Marker;
  label: HTMLElement;
  leader: HTMLElement;
  dirs: Dir[];
  // Rect occupied by the symbol, relative to the anchor point.
  sym: { x1: number; y1: number; x2: number; y2: number };
  gap: number;
}

const rectsOverlap = (a: { x1: number; y1: number; x2: number; y2: number }, b: { x1: number; y1: number; x2: number; y2: number }) =>
  a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;

const OFFICE_MARK =
  '<svg viewBox="292 170 474 500" width="15" height="16" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="40" stroke-linecap="round"><line x1="320" y1="660" x2="480" y2="190"/><line x1="560" y1="190" x2="740" y2="660"/><line x1="410" y1="660" x2="525" y2="330"/><polyline points="540,300 690,660"/></g></svg>';

export default function ServiceMap({ officeOnly = false, className = "h-[420px] w-full" }: { officeOnly?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Shown behind the map when the basemap archive cannot be read (offline, blocked, missing).
  const [tilesFailed, setTilesFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let map: LeafletMap | undefined;
    let cancelled = false;
    let themeObserver: MutationObserver | undefined;
    let removeListeners: (() => void) | undefined;

    async function build() {
      // Leaflet touches window at module scope, so load it client-side only,
      // and only once the map is about to scroll into view. The vector renderer
      // rides in the same lazy chunk and never reaches the main bundle.
      const [leaflet, pl, basemaps] = await Promise.all([import("leaflet"), import("protomaps-leaflet"), import("@protomaps/basemaps")]);
      const L = leaflet.default;
      // protomaps-leaflet extends the global L.GridLayer.
      (globalThis as { L?: unknown }).L ??= L;
      if (cancelled || !el) return;

      const archive = officeOnly ? OFFICE_ARCHIVE : AREA_ARCHIVE;
      const root = document.documentElement;
      const isDark = () =>
        root.dataset.theme ? root.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;

      const ours = new Set(serviceAreaSpots.map((s) => s.name));
      const hull = officeOnly ? [] : paddedHull(serviceAreaSpots, 8);
      const bounds: LatLngBoundsExpression = officeOnly
        ? [[officeSpot.lat - 0.012, officeSpot.lon - 0.015], [officeSpot.lat + 0.012, officeSpot.lon + 0.015]]
        : hull;

      map = L.map(el, {
        scrollWheelZoom: false,
        zoomControl: false,
        attributionControl: false,
        zoomSnap: 0.25,
        zoomDelta: 1,
        maxBounds: archive.bounds,
        maxBoundsViscosity: 1,
        // Region view tops out one step past the z12 data; the office view is street level.
        maxZoom: officeOnly ? 17 : 14,
        minZoom: officeOnly ? 14 : 6,
      });
      const m = map;
      m.getContainer().classList.add("a2-map");
      L.control.zoom({ position: "topleft" }).addTo(m);
      L.control.attribution({ position: "bottomright", prefix: '<a href="https://leafletjs.com">Leaflet</a>' }).addTo(m);

      if (officeOnly) m.setView([officeSpot.lat, officeSpot.lon], 16, { animate: false });
      else {
        m.fitBounds(bounds, { padding: [14, 14], animate: false });
        m.setMinZoom(m.getZoom()); // never zoom out past the framing, into emptiness
      }

      // --- basemap ---
      const makeLayer = (dark: boolean) => {
        const mode = dark ? "dark" : "light";
        const flavor = brandFlavor(basemaps.namedFlavor(mode), mode);
        const lineW = (z: number, stops: [number, number][]) => pl.exp(1.6, stops)(z);
        const kind = (f: { props: Record<string, unknown> }) => f.props.kind;
        const paint = [
          ...pl.paintRules(flavor),
          // Major roads and highways read a step stronger than the local grid.
          {
            dataLayer: "roads",
            symbolizer: new pl.LineSymbolizer({
              color: PALETTE[mode].roadMajor,
              width: (z: number) => lineW(z, [[6, 0], [12, 1.8], [15, 3.4], [18, 13]]),
            }),
            filter: (_z: number, f: { props: Record<string, unknown> }) => kind(f) === "major_road",
          },
          {
            dataLayer: "roads",
            symbolizer: new pl.LineSymbolizer({
              color: PALETTE[mode].roadHighway,
              width: (z: number) => lineW(z, [[3, 0], [6, 1.2], [12, 2.4], [15, 5.2], [18, 15]]),
            }),
            filter: (_z: number, f: { props: Record<string, unknown> }) => kind(f) === "highway",
          },
        ];
        const labels = pl.labelRules(flavor, "en").flatMap((r) => {
          if (r.dataLayer !== "places") {
            // Street names appear one zoom sooner on the street-level map.
            return [officeOnly && r.minzoom === 16 ? { ...r, minzoom: 15 } : r];
          }
          // The street-level map carries only our own label, plus street names.
          if (officeOnly) return [];
          const orig = r.filter;
          return [
            {
              ...r,
              // No country/state labels, and no basemap name under our own town labels.
              filter: (z: number, f: { props: Record<string, unknown> }) => {
                const k = kind(f);
                if (k === "region" || k === "country") return false;
                if (ours.has(String(f.props.name))) return false;
                // Only the big neighbors stay for orientation; the rest would crowd our labels.
                if (!CONTEXT_PLACES.has(String(f.props.name))) return false;
                return orig ? (orig as (z: number, f: unknown) => boolean)(z, f) : true;
              },
            },
          ];
        });
        return pl.leafletLayer({
          url: archive.url,
          paintRules: paint as never,
          labelRules: labels as never,
          backgroundColor: flavor.background,
          maxDataZoom: archive.dataZoom,
          attribution: ATTRIBUTION,
          lang: "en",
          tileDelay: 1,
        });
      };

      let base = makeLayer(isDark()).addTo(m);
      let baseDark = isDark();
      themeObserver = new MutationObserver(() => {
        if (isDark() === baseDark) return;
        baseDark = isDark();
        const next = makeLayer(baseDark).addTo(m);
        const prev = base;
        base = next;
        // Drop the old layer once the new one has drawn, so there is no flash.
        next.once("load", () => m.removeLayer(prev));
        window.setTimeout(() => m.hasLayer(prev) && m.removeLayer(prev), 1500);
      });
      themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

      // If the archive cannot be read, drop the basemap and show the text fallback.
      fetch(archive.url, { headers: { Range: "bytes=0-15" } })
        .then(async (r) => {
          if (!r.ok) throw new Error(String(r.status));
          await r.arrayBuffer();
          if (!cancelled) setTilesFailed(false);
        })
        .catch(() => {
          if (cancelled) return;
          setTilesFailed(true);
          m.removeLayer(base);
        });

      // --- service area ---
      if (!officeOnly) {
        L.polygon(hull, {
          className: "a2-area",
          interactive: false,
          stroke: true,
          weight: 1.5,
          lineJoin: "round",
          fill: true,
        }).addTo(m);
      }

      // --- markers ---
      const items: Item[] = [];
      const makeIcon = (html: string, size: [number, number], anchor: [number, number], popup: [number, number]): DivIcon =>
        L.divIcon({ className: "", html, iconSize: size, iconAnchor: anchor, popupAnchor: popup });

      if (!officeOnly) {
        for (const s of serviceAreaSpots) {
          const marker = L.marker([s.lat, s.lon], {
            icon: makeIcon(
              `<span class="a2-dot"></span><span class="a2-leader"></span><span class="a2-label">${s.name}</span>`,
              [DOT_BOX, DOT_BOX],
              [DOT_BOX / 2, DOT_BOX / 2],
              [0, -8],
            ),
            keyboard: true,
            riseOnHover: true,
          })
            .addTo(m)
            .bindPopup(popupHtml(s.name, "", `${s.name}, California`));
          items.push({
            name: s.name,
            marker,
            label: marker.getElement()!.querySelector<HTMLElement>(".a2-label")!,
            leader: marker.getElement()!.querySelector<HTMLElement>(".a2-leader")!,
            dirs: [...(TOWN_DIRS[s.name] ?? []), ...DEFAULT_DIRS],
            sym: { x1: -6, y1: -6, x2: 6, y2: 6 },
            gap: 6,
          });
        }
      }

      const officeName = "Aspen II Homes office";
      const office = L.marker([officeSpot.lat, officeSpot.lon], {
        icon: makeIcon(
          `<span class="a2-pin">${OFFICE_MARK}</span><span class="a2-leader"></span><span class="a2-label a2-label--office">${officeName}</span>`,
          [PIN, PIN],
          [PIN / 2, PIN / 2],
          [0, -PIN / 2 + 1],
        ),
        keyboard: true,
        zIndexOffset: 1000,
        riseOnHover: true,
      })
        .addTo(m)
        .bindPopup(popupHtml(officeName, site.address, site.address));
      items.push({
        name: officeName,
        marker: office,
        label: office.getElement()!.querySelector<HTMLElement>(".a2-label")!,
        leader: office.getElement()!.querySelector<HTMLElement>(".a2-leader")!,
        // On the region map the neighbors are mostly north, west and east of the office.
        dirs: officeOnly ? ["right", "left", "bottom", "top"] : ["bottom", "left", "right", "bottom-left", "bottom-right"],
        sym: { x1: -PIN / 2, y1: -PIN / 2, x2: PIN / 2, y2: PIN / 2 },
        gap: 6,
      });
      for (const it of items) {
        const icon = it.marker.getElement();
        icon?.setAttribute("aria-label", it.name === officeName ? `${it.name}, ${site.address}` : it.name);
      }

      // --- label layout ---
      // Pick, per label, the first direction that stays clear of every dot, pin,
      // control and already-placed label. A label that fits nowhere is hidden (its
      // dot keeps a name tooltip) and returns when there is room to zoom in.
      const layoutLabels = () => {
        const size = m.getSize();
        const mapBox = m.getContainer().getBoundingClientRect();
        type R = { x1: number; y1: number; x2: number; y2: number };
        const blocked: R[] = [];
        for (const c of m.getContainer().querySelectorAll<HTMLElement>(".leaflet-control")) {
          const r = c.getBoundingClientRect();
          blocked.push({ x1: r.left - mapBox.left - 4, y1: r.top - mapBox.top - 4, x2: r.right - mapBox.left + 4, y2: r.bottom - mapBox.top + 4 });
        }
        const pts = items.map((it) => {
          const p = m.latLngToContainerPoint(it.marker.getLatLng());
          return { it, x: p.x, y: p.y };
        });
        for (const { it, x, y } of pts) blocked.push({ x1: x + it.sym.x1, y1: y + it.sym.y1, x2: x + it.sym.x2, y2: y + it.sym.y2 });
        const placed: R[] = [];
        const order = [...pts].sort((a, b) => {
          const ia = PRIORITY.indexOf(a.it.name);
          const ib = PRIORITY.indexOf(b.it.name);
          return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
        });
        for (const { it, x, y } of order) {
          const w = it.label.offsetWidth;
          const h = it.label.offsetHeight;
          const s = it.sym;
          const cy = (s.y1 + s.y2) / 2;
          // Each direction offers a few slides along its side, so a label can
          // tuck beside a neighbor instead of giving up.
          const spots = (d: Dir, extra: number): [number, number][] => {
            const lift = h / 2 + 5;
            const g = it.gap + extra;
            switch (d) {
              case "right": return [[s.x2 + g, cy - h / 2], [s.x2 + g, cy - h / 2 - lift], [s.x2 + g, cy - h / 2 + lift]];
              case "left": return [[s.x1 - g - w, cy - h / 2], [s.x1 - g - w, cy - h / 2 - lift], [s.x1 - g - w, cy - h / 2 + lift]];
              case "top": return [[-w / 2, s.y1 - g - h], [-8, s.y1 - g - h], [8 - w, s.y1 - g - h]];
              case "bottom": return [[-w / 2, s.y2 + g], [-8, s.y2 + g], [8 - w, s.y2 + g]];
              case "top-right": return [[s.x2 - 2, s.y1 - g - h + 3]];
              case "top-left": return [[s.x1 - w + 2, s.y1 - g - h + 3]];
              case "bottom-right": return [[s.x2 - 2, s.y2 + g - 3]];
              case "bottom-left": return [[s.x1 - w + 2, s.y2 + g - 3]];
            }
          };
          let chosen: [number, number] | null = null;
          let pushed = false;
          // Second pass pushes labels a little further from their dot before giving up.
          search: for (const extra of [0, 14]) {
            for (const d of it.dirs) {
              for (const [dx, dy] of spots(d, extra)) {
                const r: R = { x1: x + dx - 1, y1: y + dy - 1, x2: x + dx + w + 1, y2: y + dy + h + 1 };
                if (r.x1 < 4 || r.y1 < 4 || r.x2 > size.x - 4 || r.y2 > size.y - 4) continue;
                if (blocked.some((b) => rectsOverlap(r, b)) || placed.some((p) => rectsOverlap(r, p))) continue;
                chosen = [dx, dy];
                pushed = extra > 0;
                placed.push(r);
                break search;
              }
            }
          }
          const iconEl = it.marker.getElement();
          if (chosen) {
            it.label.style.transform = `translate(${Math.round(chosen[0])}px, ${Math.round(chosen[1])}px)`;
            it.label.classList.remove("is-hidden");
            // A label pushed away from its dot gets a hairline back to it.
            if (pushed) {
              const nx = Math.min(Math.max(0, chosen[0]), chosen[0] + w);
              const ny = Math.min(Math.max(0, chosen[1]), chosen[1] + h);
              it.leader.style.width = `${Math.round(Math.hypot(nx, ny))}px`;
              it.leader.style.transform = `rotate(${Math.atan2(ny, nx)}rad)`;
              it.leader.classList.add("is-on");
            } else it.leader.classList.remove("is-on");
            iconEl?.removeAttribute("title");
          } else {
            it.label.classList.add("is-hidden");
            it.leader.classList.remove("is-on");
            iconEl?.setAttribute("title", it.name);
          }
        }
      };
      layoutLabels();
      m.on("zoomend resize", layoutLabels);
      void document.fonts?.ready.then(() => !cancelled && layoutLabels());
      removeListeners = () => m.off("zoomend resize", layoutLabels);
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
      themeObserver?.disconnect();
      removeListeners?.();
      map?.remove();
    };
  }, [officeOnly]);

  return (
    <div className={`relative bg-bone ${className}`}>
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
        // The basemap paints its own land color; keep the container clear so the fallback shows through.
        style={{ background: "transparent" }}
        className="absolute inset-0"
        role="region"
        aria-label={officeOnly ? "Map of the Aspen II Homes office in Tehachapi" : "Map of the areas Aspen II Homes builds in"}
      />
    </div>
  );
}
