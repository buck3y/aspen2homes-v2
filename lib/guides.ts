export type Guide = { href: string; title: string; blurb: string };

/** Buyer guides, in index order. Shared by the guides index, article sidebars and /financing. */
export const guides: Guide[] = [
  {
    href: "/guides/first-time-buyer-programs-kern-county",
    title: "First-time buyer programs in Kern County",
    blurb: "CalHFA MyHome, Dream For All, VA and FHA loans, with example amounts on a $459,000 home.",
  },
  {
    href: "/guides/new-home-costs-tehachapi",
    title: "What to budget for a new home in Tehachapi",
    blurb: "Price per square foot, property tax, the supplemental tax bill and the homeowners' exemption.",
  },
  {
    href: "/guides/tehachapi-weather-new-home",
    title: "Building a home for Tehachapi's weather",
    blurb: "Snow, wind, elevation and sun, and the questions to ask any builder.",
  },
];
