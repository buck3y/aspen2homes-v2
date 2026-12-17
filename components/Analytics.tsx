"use client";

import { useEffect } from "react";

const KEY = "aspen2-analytics-consent";

/**
 * Consent-gated trackers. Nothing loads until the visitor accepts analytics
 * in the consent bar, and each tool only loads if its id is configured at
 * build time (NEXT_PUBLIC_GA4_ID, NEXT_PUBLIC_CLARITY_ID, NEXT_PUBLIC_META_PIXEL_ID).
 * With no ids configured the site tracks nobody, bar included.
 */
export default function Analytics() {
  useEffect(() => {
    if (window.localStorage.getItem(KEY) !== "accepted") return;

    const ga = process.env.NEXT_PUBLIC_GA4_ID;
    if (ga) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
      document.head.appendChild(s);
      const w = window as unknown as {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
      };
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
    if (clarity) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.clarity.ms/tag/${clarity}`;
      document.head.appendChild(s);
    }

    const meta = process.env.NEXT_PUBLIC_META_PIXEL_ID;
    if (meta) {
      type Fbq = {
        (...args: unknown[]): void;
        queue?: unknown[];
        loaded?: boolean;
        callMethod?: (...args: unknown[]) => void;
      };
      const w = window as unknown as { fbq?: Fbq };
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
      if (!w.fbq.loaded) {
        const s = document.createElement("script");
        s.async = true;
        s.src = "https://connect.facebook.net/en_US/fbevents.js";
        document.head.appendChild(s);
      }
      w.fbq("init", meta);
      w.fbq("track", "PageView");
    }
  }, []);

  return null;
}
