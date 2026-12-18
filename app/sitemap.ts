import type { MetadataRoute } from "next";
import { plans, site } from "@/lib/site";

// No lastModified: nothing here tracks real edit dates, and a fresh "now" on
// every build tells crawlers every page changed every time.
export default function sitemap(): MetadataRoute.Sitemap {
  const statics = [
    "",
    "/floor-plans",
    "/financing",
    "/about",
    "/our-process",
    "/contact",
    "/areas",
    "/semi-custom-homes",
    "/guides",
    "/guides/first-time-buyer-programs-kern-county",
    "/guides/new-home-costs-tehachapi",
    "/guides/tehachapi-weather-new-home",
    "/gallery",
    "/privacy",
    "/terms",
    "/sms-terms",
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  // Every plan page, including the for-sale home (sunset-retreat), once each.
  const planPages = plans.map((p) => ({
    url: `${site.url}/floor-plans/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: p.slug === "sunset-retreat" ? 0.9 : 0.8,
  }));

  return [...statics, ...planPages];
}
