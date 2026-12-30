// Central config for Lisa Luvs Pets landing pages.

export const SITE = {
  business: "Lisa Luvs Pets",
  tagline: "Trusted pet care in Long Beach",
  phone: "(650) 245-1496",
  phoneHref: "tel:+16502451496",
  smsHref: "sms:+16502451496",
  email: "koharalisa@gmail.com",
  emailHref: "mailto:koharalisa@gmail.com",
  area: "Long Beach & nearby cities",
  // The service area shown to visitors. MUST cover every city we run ads to. Keep in sync with
  // `cities` in clients/lisa-luvs-pets/client.json (the ad-side source of truth). Lisa moved from
  // Belmont to Long Beach; this is the list on her own site, lisaluvspets.com (2026-12-30).
  cities: [
    "Long Beach", "Signal Hill", "Lakewood", "Bellflower", "Paramount",
    "Carson", "Wilmington", "San Pedro", "Seal Beach", "Los Alamitos",
    "Rossmoor", "Hawaiian Gardens", "Cerritos",
  ],
} as const;

// Google Ads conversion action "Lisa Luvs Pets - Website Lead" (created via API).
export const CONVERSION = {
  awId: "AW-1071985499",
  sendTo: "AW-1071985499/oCu1CMO-38scENvmlP8D",
} as const;

// Conversion action "Lisa Luvs Pets - Call From Website" (WEBSITE_CALL).
// gtag swaps SITE.phone for a Google forwarding number for visitors who arrived from an
// ad, so a real call gets attributed to the keyword. Only calls >= 30s count. Everyone
// else still sees the real number. `cssClass` marks the call buttons that show no number.
export const CALL_CONVERSION = {
  sendTo: "AW-1071985499/xU8zCKLJ488cENvmlP8D",
  cssClass: "gads-call",
} as const;

// Conversion action "Lisa Luvs Pets - Text Click". Lisa takes text leads, but nothing can
// confirm a text was actually sent — tapping the sms: link is the only signal there is. So
// this is a click proxy, kept separate from the (verified) form and call conversions.
export const TEXT_CONVERSION = {
  sendTo: "AW-1071985499/P3nTCPGk5M8cENvmlP8D",
} as const;

// The cities we serve (City x Service matrix). slug drives the dynamic route.
export const CITIES = [
  { name: "Long Beach", slug: "long-beach" },
  { name: "Signal Hill", slug: "signal-hill" },
  { name: "Lakewood", slug: "lakewood" },
  { name: "Bellflower", slug: "bellflower" },
  { name: "Paramount", slug: "paramount" },
  { name: "Carson", slug: "carson" },
  { name: "Wilmington", slug: "wilmington" },
  { name: "San Pedro", slug: "san-pedro" },
  { name: "Seal Beach", slug: "seal-beach" },
  { name: "Los Alamitos", slug: "los-alamitos" },
  { name: "Rossmoor", slug: "rossmoor" },
  { name: "Hawaiian Gardens", slug: "hawaiian-gardens" },
  { name: "Cerritos", slug: "cerritos" },
] as const;

export type Variant = {
  slug: string;
  heroImage: string;
  h1: string;
  sub: string;
  city: string;
  service: string;
  pitchLine: string;
  bullets: string[];
  steps: { title: string; body: string }[];
  priceLine: string;
  prices: [string, string][];
  metaTitle: string;
  metaDescription: string;
};

type ServiceTemplate = {
  label: string;
  service: string;
  hero: string;
  sub: (city: string) => string;
  pitchLine: string;
  bullets: string[];
  steps: { title: string; body: string }[];
  priceLine: string;
  prices: [string, string][];
};

// From the pricing section of lisaluvspets.com (2026-12-30). Drop-in visits have no listed price, so none is shown.
const WALK: [string, string] = ["Dog walk, 30-45 minutes", "$30"];
const SITTING: [string, string][] = [
  ["House and pet sitting with walks, one pet", "$100 a day"],
  ["House and pet sitting with walks, two pets", "$120 a day"],
  ["Each additional pet", "+$25"],
];

export const SERVICES: Record<string, ServiceTemplate> = {
  "dog-walking": {
    label: "Dog Walking",
    service: "dog walking",
    hero: "/hero-dog-walking.jpg",
    sub: (city) =>
      `A real, local dog walker — not a rotating app. The same friendly face every walk, a photo after each one, and my own cell number. Now serving ${city}.`,
    priceLine: "$30 for a 30-45 minute walk. No booking fees.",
    prices: [WALK, ...SITTING],
    pitchLine: "One local walker — I keep a small route so every walk stays unrushed.",
    bullets: [
      "Trusted, one-on-one care",
      "Same-week start available",
      "A photo after every walk",
      "Local to Long Beach",
    ],
    steps: [
      { title: "Book a free meet & greet", body: "We come meet you and your pup — no obligation, no pressure." },
      { title: "Set your walk schedule", body: "Daily, a few times a week, or one-off. You're always in control." },
      { title: "Relax — we've got the leash", body: "Every walk ends with a photo update and a happy, tired dog." },
    ],
  },
  "pet-sitting": {
    label: "In-Home Pet Sitting",
    service: "in-home pet care",
    hero: "/hero-pet-sitting.jpg",
    sub: (city) =>
      `A real, local pet sitter — not an app. Your pet stays home on their own routine, with a photo after every visit and my own cell number. Now serving ${city}.`,
    priceLine: "House and pet sitting is $100 a day. No booking fees.",
    prices: [...SITTING, WALK],
    pitchLine: "One local sitter — I keep a small client list so every visit stays unrushed.",
    bullets: [
      "In-home visits — no kennels",
      "Feeding, meds, litter & playtime",
      "Daily photo & text updates",
      "Trusted, one-on-one care",
    ],
    steps: [
      { title: "Book a free meet & greet", body: "We learn your pet's routine, feeding, and quirks up front." },
      { title: "Pick your visit schedule", body: "Drop-in visits, daily check-ups, or overnight care." },
      { title: "Travel with peace of mind", body: "You get updates after every visit — your pet never feels alone." },
    ],
  },
};

/** Build a keyword-matched landing-page variant for a given service + city slug. */
export function cityVariant(serviceKey: string, citySlug: string): Variant | null {
  const t = SERVICES[serviceKey];
  const city = CITIES.find((c) => c.slug === citySlug);
  if (!t || !city) return null;
  return {
    slug: `${serviceKey}-${citySlug}`,
    heroImage: t.hero,
    h1: `${t.label} in ${city.name}`,
    sub: t.sub(city.name),
    city: city.name,
    service: t.service,
    pitchLine: t.pitchLine,
    bullets: t.bullets,
    priceLine: t.priceLine,
    prices: t.prices,
    steps: t.steps,
    metaTitle: `${t.label} in ${city.name}, CA | Lisa Luvs Pets`,
    metaDescription: `Trusted ${t.service} in ${city.name}. Photo updates, free meet & greet. Call ${SITE.phone}.`,
  };
}
