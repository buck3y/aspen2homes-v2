// Single source of truth for site content.
// Facts verified against aspen2homes.com (checked 2026-12-16). Update `verified` when re-checking.

export const site = {
  name: "Aspen II Homes",
  tagline: "New homes in Tehachapi, reserving now",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aspen2homes-v2.vercel.app",
  phone: "(661) 776-8635",
  phoneHref: "tel:+16617768635",
  email: "Aspen2homes@gmail.com",
  address: "30330 Horsethief Dr, Tehachapi, CA 93561",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Aspen+II+Homes%2C+30330+Horsethief+Dr%2C+Tehachapi%2C+CA&query_place_id=ChIJb9O2iVtswYARqyJ0SolyLBg",
  followUp: "within 30 minutes during business hours",
  hours: "Open daily, 7:00 AM – 7:00 PM",
  since: 1994,
  incorporated: 2015,
  originalEntity: "Aspen Homes, Inc.",
  currentEntity: "Aspen II Homes, Inc.",
  license: "CSLB #1004058",
  verified: "September 2026",
};

export const profiles: [string, string][] = [
  ["Google", site.mapsUrl],
  ["Houzz", "https://www.houzz.com/pro/aspenii-homes"],
  ["BuildZoom", "https://www.buildzoom.com/contractor/aspen-ii-homes-ca"],
];

export const offer = {
  community: "Sunset Retreat",
  city: "Tehachapi, CA",
  from: 459000,
  sqft: 1715,
  moveIn: "3 months",
  downPayment: "0%",
  earlyCredit: 15000,
  release: [
    ["Sunset Retreat", "Reserving"],
  ] as [string, string][],
};

const joinList = (a: string[]) =>
  a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;
const countWord = (n: number) =>
  ["No", "One", "Two", "Three", "Four", "Five", "Six"][n] ?? String(n);
const releaseHomes = offer.release.filter(([h]) => /^Home /.test(h));
const reservingHomes = releaseHomes.filter(([, s]) => s === "Reserving").map(([h]) => h);
const verb = reservingHomes.length > 1 ? "are" : "is";

export const availability = {
  releaseCount: countWord(releaseHomes.length),
  reservingCount: countWord(reservingHomes.length),
  reservingList: joinList(reservingHomes),
  reservingNow: reservingHomes.length
    ? `${joinList(reservingHomes)} ${verb} reserving now`
    : "No homes are reserving right now",
  nowReserving: reservingHomes.length
    ? `${joinList(reservingHomes)} now reserving`
    : "Availability by request",
  allReserving: reservingHomes.length > 0 && reservingHomes.length === releaseHomes.length,
};

const dollars = (n: number) => "$" + n.toLocaleString("en-US");
export const earlyShort = `$${Math.round(offer.earlyCredit / 1000)}K`;
export const fromShort = `$${Math.round(offer.from / 1000)}K`;

export const financing = {
  programs: [
    "0% Down First-Time Buyer",
    "FHA Low Down",
    "VA Veterans",
    "Conventional",
    `Up to ${earlyShort} Early-Buyer Credit`,
  ],
  perks: [
    [
      "0% Down Option",
      "First-time buyer programs may let you get in with little to nothing down. Ask us to check your eligibility.",
    ],
    [
      `Up to ${dollars(offer.earlyCredit)} Early-Buyer Savings`,
      `Reserve early and apply a credit of up to ${dollars(offer.earlyCredit)} directly toward your floor plan.`,
    ],
    ["Rate Buydown Options", "Ask whether a rate buydown is available for your home. Contact us for more information."],
    [
      "Closing-Cost Credit",
      "Ask about credits that reduce your out-of-pocket at close, so getting into your new home costs less up front.",
    ],
    ["New-Home Warranty", "Every new home comes with warranty coverage. Ask us for the current warranty document and what it covers."],
    [
      "Early Reservation Pricing",
      "Reserve now and the pricing in your reservation agreement applies, ahead of the next phase. Ask us for the terms in writing.",
    ],
  ] as [string, string][],
  disclaimer:
    "0% down and savings programs are subject to eligibility, lender approval, and program terms, and may not be available to all buyers. Amounts, rates, and credits are estimates and are not a commitment to lend. This is not legal, tax, or financial advice.",
};

export type Plan = {
  slug: string;
  folder: string;
  name: string;
  sqft: number;
  beds: 3 | 4;
  optionalBeds?: 4;
  baths: number;
  stories: 1 | 2;
  price?: number;
  firstRelease?: boolean;
  rendering?: boolean;
  tagline: string;
  status: string;
  garage: string | null;
  dimensions: string | null;
  headline: string;
  summary: string;
  highlights: string[];
  photos: string[];
  blueprint?: string;
  layout?: { text: string; rooms: string[] };
};

export const bedroomLabel = (p: Pick<Plan, "beds" | "optionalBeds">): string =>
  `${p.beds} bedrooms${p.optionalBeds ? ` with a ${p.optionalBeds}-bedroom option` : ""}`;

const photo = (folder: string, n: string) => `/assets/photos/${folder}/${n}.webp`;
const shots = (folder: string, count: number) =>
  Array.from({ length: count }, (_, i) => photo(folder, String(i + 1).padStart(2, "0")));

export const plans: Plan[] = [
  {
    slug: "tranquil-oasis",
    folder: "tranquil-oasis",
    name: "Tranquil Oasis",
    sqft: 1507,
    beds: 3,
    baths: 2,
    stories: 1,
    tagline: "Open-concept living",
    garage: null,
    dimensions: null,
    status: "Contact us for availability and pricing",
    headline: "Charming, efficient, easy to love.",
    summary:
      "An open floor plan connects the living room, dining area and kitchen, with large windows pulling natural light through the whole home. The kitchen brings modern appliances, ample countertop space and sleek cabinetry.",
    highlights: [
      "Open living, dining & kitchen",
      "Large windows throughout",
      "Primary bedroom with private bath",
      "Dedicated utility room",
    ],
    photos: shots("tranquil-oasis", 12),
    blueprint: "/assets/blueprints/tranquil-oasis.webp",
  },
  {
    slug: "sunset-retreat",
    folder: "sunset-retreat",
    name: "Sunset Retreat",
    sqft: 1715,
    beds: 3,
    optionalBeds: 4,
    baths: 2,
    stories: 1,
    price: 459000,
    firstRelease: true,
    tagline: "Everyday comfort",
    garage: "2-car garage",
    dimensions: "52′ × 58′ overall",
    status: "Now reserving",
    headline: "Now reserving in Tehachapi.",
    summary:
      "3 bedrooms with a 4-bedroom option. A welcoming open-concept layout connects the great room, dining area and kitchen, with a breakfast nook opening to a covered patio. The primary suite is a quiet retreat with its own bath and wardrobe.",
    highlights: [
      "Great room with breakfast nook",
      "Kitchen with pantry",
      "Primary suite with private bath",
      "Rear patio",
      "2-car garage",
    ],
    photos: shots("sunset-retreat", 17),
    blueprint: "/assets/blueprints/sunset-retreat.webp",
    layout: {
      text: "Single-story plan with 3 bedrooms with a 4-bedroom option and two baths. The illustrated layout is a three-bedroom plan with a two-car garage. The overall footprint is about 52 feet wide by 58 feet deep. You enter through a covered porch into the entry. The great room opens to the dining area and the kitchen, which has a pantry and a breakfast nook. The nook opens to a rear patio. The primary bedroom sits at one end of the house with its own bath and walk-in wardrobe. Bedrooms 2 and 3 share a hall bath on the opposite side. The laundry is off the garage entry. The garage fits two cars, has a 16-foot sectional door, and houses the tankless water heater. The home is fire-sprinklered.",
      rooms: [
        "Entry with covered porch",
        "Great room, open to dining and kitchen",
        "Kitchen with pantry and breakfast nook, patio access",
        "Primary bedroom with private bath and walk-in wardrobe",
        "Bedrooms 2 and 3 sharing a hall bath",
        "Laundry",
        "2-car garage, 16′ sectional door, tankless water heater",
      ],
    },
  },
  {
    slug: "the-tranquil-abode",
    folder: "tranquil-abode",
    name: "The Tranquil Abode",
    sqft: 1736,
    beds: 4,
    baths: 2.5,
    stories: 2,
    tagline: "Two-story living",
    garage: null,
    dimensions: null,
    status: "Contact us for availability and pricing",
    headline: "Two stories. All the calm.",
    summary:
      "4 bedrooms, with living on the main floor and sleeping upstairs. The second-floor primary suite includes a walk-in closet, alongside additional bedrooms and a full bath, with a half bath downstairs for guests.",
    highlights: [
      "Second-floor primary suite",
      "Walk-in closets",
      "Main-floor guest half bath",
      "Kitchen open to living",
    ],
    photos: shots("tranquil-abode", 16),
    blueprint: "/assets/blueprints/tranquil-abode.webp",
  },
  {
    slug: "sunrise-view-residence",
    folder: "sunrise-view",
    name: "Sunrise View Residence",
    sqft: 1848,
    beds: 4,
    baths: 2,
    stories: 1,
    rendering: true,
    tagline: "Room to grow",
    garage: null,
    dimensions: null,
    status: "Contact us for availability and pricing",
    headline: "4 bedrooms, room to grow.",
    summary:
      "Connected living and dining spaces, a spacious kitchen with ample storage, and 4 bedrooms that flex as guest rooms, a home office or hobby space. The primary bath is designed for a spa-like start to the day.",
    highlights: [
      "4 bedrooms",
      "Primary suite with private bath",
      "Kitchen with ample storage",
      "Adjacent dining area",
    ],
    photos: shots("sunrise-view", 2),
    blueprint: "/assets/blueprints/sunrise-view.webp",
  },
  {
    slug: "enchanted-haven",
    folder: "enchanted-haven",
    name: "Enchanted Haven",
    sqft: 1910,
    beds: 4,
    baths: 2,
    stories: 1,
    tagline: "Semi-custom living",
    garage: null,
    dimensions: null,
    status: "Contact us for availability and pricing",
    headline: "Made yours, down to the cabinetry.",
    summary:
      "A light-filled living room, spacious kitchen and peaceful primary suite. Personalize flooring, paint colors and cabinetry, and shape the kitchen around how you actually cook.",
    highlights: [
      "Semi-custom finish selections",
      "Customizable kitchen",
      "Primary suite with private bath",
      "Dedicated utility room",
    ],
    photos: shots("enchanted-haven", 12),
    blueprint: "/assets/blueprints/enchanted-haven.webp",
  },
  {
    slug: "the-grand-haven",
    folder: "grand-haven",
    name: "The Grand Haven",
    sqft: 2348,
    beds: 4,
    baths: 2.5,
    stories: 1,
    tagline: "Spacious semi-custom living",
    garage: null,
    dimensions: null,
    status: "Contact us for availability and pricing",
    headline: "Our largest plan. Built to host.",
    summary:
      "An open-concept great room flows into a modern kitchen with a generous island, pantry and a bay-windowed dining room opening to the patio. 4 bedrooms provide flexibility, with opportunities to personalize finishes.",
    highlights: [
      "Kitchen island & pantry",
      "Bay-window dining room",
      "Primary suite with walk-in closet",
      "4 bedrooms",
      "Covered patio",
    ],
    photos: shots("grand-haven", 18),
    blueprint: "/assets/blueprints/grand-haven.webp",
  },
];

/** The reserving home first, wherever plans are listed. */
export const plansSorted = [...plans].sort(
  (a, b) => Number(!!b.firstRelease) - Number(!!a.firstRelease)
);

export const faq: [string, string, string][] = [
  [
    "Where does Aspen II Homes build?",
    "Sunset Retreat is reserving now in Tehachapi. We also serve buyers in Golden Hills, Bear Valley Springs, Stallion Springs, Cummings Valley, California City, Mojave and Ridgecrest. Contact us to confirm current lot availability and construction status.",
    "/areas",
  ],
  [
    "How much do the new homes cost?",
    "Sunset Retreat starts at $459,000. Pricing for other models depends on the home, lot, design, finishes and options. Ask us for a current quote.",
    "/floor-plans/sunset-retreat",
  ],
  [
    "Which home models can I choose from?",
    "Six: Tranquil Oasis, Sunset Retreat, The Tranquil Abode, Sunrise View Residence, Enchanted Haven and The Grand Haven, from 1,507 to 2,348 sq ft. Each model page has photos and a downloadable blueprint.",
    "/floor-plans",
  ],
  [
    "Can I customize my new home?",
    "Yes. Reserve Sunset Retreat and choose your finishes, or pick one of six semi-custom models. Available choices depend on the model and construction stage.",
    "/our-process",
  ],
  [
    "Is 0% down financing available?",
    "A 0% down option is available for eligible first-time buyers. Eligibility, lender approval and program terms apply. We also work with FHA, VA and conventional financing.",
    "/financing",
  ],
  [
    "How do early-buyer savings work?",
    `Reserve early and apply up to ${dollars(offer.earlyCredit)} in early-buyer savings toward your floor plan. Availability, eligibility and program terms apply.`,
    "/financing",
  ],
  [
    "How long until I can move in?",
    "Sunset Retreat is estimated at roughly three months to move-in.",
    "/floor-plans/sunset-retreat",
  ],
  [
    "Can I use a VA loan?",
    "VA, FHA and conventional loans are options for eligible buyers. Eligibility, lender approval and program terms apply, and new construction has its own requirements, so confirm details with your lender. Contact us for more information.",
    "/financing",
  ],
];

export const buyingSteps: [string, string][] = [
  ["Tell us your goals", "Share your budget, timeline and whether you're a first-time buyer. A quick call or form is all it takes."],
  ["We explain your options", "We introduce you to lenders and explain the programs, early-buyer savings and credits that may apply to you."],
  ["Reserve & customize", "Reserve your home, choose your model and personalize your finishes before it is built. Pricing terms are in your reservation agreement."],
];

export const googleReviewsUrl =
  "https://www.google.com/maps/search/?api=1&query=Aspen%20II%20Homes%2C%2030330%20Horsethief%20Dr%2C%20Tehachapi%2C%20CA%2093561";

// Verbatim from the owner's Google Business Profile reviews (all 5-star),
// trimmed at sentence boundaries only.
export const testimonials: { quote: string; name: string; source: string; href: string }[] = [
  {
    quote:
      "I purchased a new Aspen II home in September of 2025. Mark and his company did an amazing job with our beautiful home. We absolutely love our home. It is full of upgrades and everything is high quality.",
    name: "Brad",
    source: "Google review",
    href: googleReviewsUrl,
  },
  {
    quote:
      "We highly recommend Aspen II Homes. Especially if you are a first time homebuyer. The team is super knowledgeable, and they will make sure to give you all the information you need to make the right decision.",
    name: "IJB Quality Painting",
    source: "Google review",
    href: googleReviewsUrl,
  },
  {
    quote:
      "Nathaniel with Aspen II Homes is one of the best people I have had the pleasure of working with. Down to earth and honest. Truly cares about everyone he works with.",
    name: "James LaFon",
    source: "Google review",
    href: googleReviewsUrl,
  },
  {
    quote:
      "I've had the pleasure of working with Aspen 2 Homes for the past six years, and their quality of workmanship, attention to detail, and commitment to excellence are unmatched in the areas they serve.",
    name: "Tattoo Billy Von",
    source: "Google review",
    href: googleReviewsUrl,
  },
  {
    quote:
      "My husband and I own Omega stucco and we have been doing business with Mark and Greg Sheehan for years. They are always professional and genuinely a joy to work with.",
    name: "Marianna Gutierrez",
    source: "Google review",
    href: googleReviewsUrl,
  },
  {
    quote:
      "Awesome experience with our home. They were extremely detailed and very communicative and up-front. We had a few requests, including making alterations to the cabinets and fencing, and they were more than happy to oblige. If you want a high quality, brand new house in Ridgecrest, they are definitely the only way to go.",
    name: "Joe D.",
    source: "BuildZoom review",
    href: "https://www.buildzoom.com/contractor/aspen-ii-homes-ca#!#reviews",
  },
];

export const disclaimer =
  "Renderings are artist concepts and may differ from completed construction. Photos may show optional upgrades, furnishings or finishes that are not standard; features and finishes vary by home. Pricing, availability, incentives, floor plans, and square footage are estimates subject to change and buyer verification.";

export const serviceAreaSpots: { name: string; lat: number; lon: number }[] = [
  { name: "Tehachapi", lat: 35.13219, lon: -118.44897 },
  { name: "Golden Hills", lat: 35.15279, lon: -118.50484 },
  { name: "Bear Valley Springs", lat: 35.18005, lon: -118.62885 },
  { name: "Stallion Springs", lat: 35.09744, lon: -118.66241 },
  { name: "Cummings Valley", lat: 35.12426, lon: -118.44105 },
  { name: "California City", lat: 35.12593, lon: -117.95987 },
  { name: "Mojave", lat: 35.01096, lon: -118.19028 },
  { name: "Ridgecrest", lat: 35.62476, lon: -117.67126 },
];

export const officeSpot = { lat: 35.08883, lon: -118.64997 };

export const serviceAreaNames = [
  "Tehachapi",
  "Golden Hills",
  "Bear Valley Springs",
  "Stallion Springs",
  "Cummings Valley",
  "California City",
  "Mojave",
  "Ridgecrest",
];

export const usd = (n: number) => "$" + n.toLocaleString("en-US");
export const theName = (name: string) => (/^the /i.test(name) ? name : `the ${name}`);
export const sqftRange = () => {
  const s = plans.map((p) => p.sqft);
  return `${Math.min(...s).toLocaleString("en-US")}–${Math.max(...s).toLocaleString("en-US")}`;
};

export const planUrl = (p: { slug: string }) => `/floor-plans/${p.slug}`;

// Card covers lead with the front of the house, so every card shows the home
// itself; interiors are the fallback for a set without an exterior.
import captions from "@/data/captions.json";
const caps = captions as Record<string, string>;
const COVER_PRIORITY = ["Exterior", "Exterior rendering", "Kitchen", "Great room", "Living room", "Primary suite"];
// Per-model cover overrides, for when the caption pick is not the best frame.
const COVER_OVERRIDE: Record<string, string> = {};
export const coverFor = (plan: Plan): string | undefined => {
  if (COVER_OVERRIDE[plan.slug] && plan.photos.includes(COVER_OVERRIDE[plan.slug])) {
    return COVER_OVERRIDE[plan.slug];
  }
  const owned = new Set(plan.photos);
  for (const want of COVER_PRIORITY) {
    const hit = Object.keys(caps).find(
      (k) => k.startsWith(`${plan.folder}/`) && caps[k] === want && owned.has(`/assets/photos/${k}`)
    );
    if (hit) return `/assets/photos/${hit}`;
  }
  return plan.photos[0];
};

// Hero + key photos, derived the same way the old site did (by caption would need captions.json;
// we use known-good slots instead so the build doesn't depend on file order).
// Photos whose bare-dirt yard was replaced with lawn and plantings in editing.
// The house in each is the real photograph; anywhere one is shown, say so.
export const LANDSCAPED = new Set(
  [
    "enchanted-haven/01", "grand-haven/01", "grand-haven/02", "grand-haven/03", "grand-haven/18",
    "sunset-retreat/01", "sunset-retreat/02", "sunset-retreat/16", "sunset-retreat/17",
    "tranquil-abode/01", "tranquil-abode/02",
  ].map((k) => `/assets/photos/${k}.webp`),
);
export const isLandscaped = (src?: string) => !!src && LANDSCAPED.has(src);
export const LANDSCAPED_NOTE = "Virtually landscaped";

export const heroPhoto = "/assets/photos/sunset-retreat/01.webp";
export const kitchenPhoto = "/assets/photos/sunset-retreat/04.webp";
export const cardKitchenPhoto = "/assets/photos/sunset-retreat/05.webp";
