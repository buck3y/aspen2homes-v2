"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const KEY = "aspen2-analytics-consent";
/** The consent bar dispatches this on the window right after a choice is saved:
 *  window.dispatchEvent(new Event("aspen2-consent")) */
const CONSENT_EVENT = "aspen2-consent";

type Gtag = (...args: unknown[]) => void;
type Fbq = {
  (...args: unknown[]): void;
  queue?: unknown[];
  loaded?: boolean;
  callMethod?: (...args: unknown[]) => void;
};
type TrackerWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag; fbq?: Fbq };

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/**
 * Consent-gated trackers. Nothing loads until the visitor accepts analytics
 * in the consent bar, and each tool only loads if its id is configured at
 * build time (NEXT_PUBLIC_GA4_ID, NEXT_PUBLIC_CLARITY_ID, NEXT_PUBLIC_META_PIXEL_ID).
 * With no ids configured the site tracks nobody, bar included.
 *
 * Trackers start on mount if consent is already stored, on the consent event,
 * or on the next navigation after a yes. Client-side navigations are reported
 * as page views once loaded (the App Router never reloads the page).
 */
export default function Analytics() {
  const pathname = usePathname();
  const loaded = useRef(false);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const consented = () => window.localStorage.getItem(KEY) === "accepted";

    const load = () => {
      if (loaded.current || !consented()) return;
      loaded.current = true;
      const w = window as TrackerWindow;

      const ga = process.env.NEXT_PUBLIC_GA4_ID;
      if (ga) {
        addScript(`https://www.googletagmanager.com/gtag/js?id=${ga}`);
        w.dataLayer = w.dataLayer ?? [];
        w.gtag =
          w.gtag ??
          ((...args: unknown[]) => {
            w.dataLayer?.push(args);
          });
        w.gtag("js", new Date());
        w.gtag("config", ga, { page_path: window.location.pathname });
      }

      const clarity = process.env.NEXT_PUBLIC_CLARITY_ID;
      if (clarity) addScript(`https://www.clarity.ms/tag/${clarity}`);

      const meta = process.env.NEXT_PUBLIC_META_PIXEL_ID;
      if (meta) {
        if (!w.fbq) {
          const queue: unknown[] = [];
          const stub = ((...args: unknown[]) => {
            if (stub.callMethod) stub.callMethod(...args);
            else queue.push(args);
          }) as Fbq;
          stub.queue = queue;
          stub.loaded = true;
          w.fbq = stub;
        }
        if (!w.fbq.loaded) addScript("https://connect.facebook.net/en_US/fbevents.js");
        w.fbq("init", meta);
        w.fbq("track", "PageView");
      }
      lastPath.current = window.location.pathname;
    };

    // Mount, or a later navigation.
    if (!loaded.current) {
      load();
    } else if (consented() && lastPath.current !== pathname) {
      const w = window as TrackerWindow;
      lastPath.current = pathname;
      w.gtag?.("event", "page_view", { page_path: pathname, page_location: window.location.href });
      w.fbq?.("track", "PageView");
    }

    // Same tab: the banner dispatches CONSENT_EVENT. Other tabs: native storage event.
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) load();
    };
    window.addEventListener(CONSENT_EVENT, load);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(CONSENT_EVENT, load);
      window.removeEventListener("storage", onStorage);
    };
  }, [pathname]);

  return null;
}
