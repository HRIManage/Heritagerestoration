/**
 * Heritage Restoration: SEO & Structured Data Utilities
 * Covers: LocalBusiness, Service, FAQPage, BreadcrumbList, Article schemas
 */

import { pickVariant } from "./data/locations";

export const BASE_URL = "https://www.firewaterstorm.com";

// ─── Business Schema (inject on every page) ─────────────────────────────────
export const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${BASE_URL}/#business`,
  name: "Heritage Restoration",
  alternateName: "Heritage Restoration Inc.",
  description:
    "Heritage Restoration provides 24/7 emergency fire, water, and storm damage restoration across Western Washington. IICRC certified technicians, 60-minute response guarantee, and direct insurance billing since 2004.",
  url: BASE_URL,
  telephone: "+1-360-456-1886",
  email: "office@firewaterstorm.com",
  foundingDate: "2004",
  priceRange: "$$",
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Check, Credit Card, Insurance",
  areaServed: [
    { "@type": "State", name: "Washington" },
    { "@type": "County", name: "Thurston County" },
    { "@type": "County", name: "Pierce County" },
    { "@type": "County", name: "Lewis County" },
    { "@type": "County", name: "Mason County" },
  ],
  address: [
    {
      "@type": "PostalAddress",
      "@id": `${BASE_URL}/#address-lacey`,
      streetAddress: "8695 Martin Way E, Unit 103",
      addressLocality: "Lacey",
      addressRegion: "WA",
      postalCode: "98516",
      addressCountry: "US",
    },
    {
      "@type": "PostalAddress",
      "@id": `${BASE_URL}/#address-chehalis`,
      streetAddress: "1581 N. National Ave",
      addressLocality: "Chehalis",
      addressRegion: "WA",
      postalCode: "98532",
      addressCountry: "US",
    },
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.034,
    longitude: -122.823,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Restoration Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Fire Damage Restoration" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Water Damage Restoration" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Storm Damage Recovery" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Mold Remediation" },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Contents Services & Pack-Out",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Emergency Board-Up (1-800-BOARDUP)",
        },
      },
    ],
  },
  sameAs: [
    "https://www.facebook.com/people/Heritage-Restoration/61596898621251/",
    "https://www.instagram.com/heritagerestoration_wa?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==",
  ],
  knowsAbout: [
    "Fire Damage Restoration",
    "Water Damage Mitigation",
    "Storm Damage Recovery",
    "Mold Remediation",
    "Insurance Claims Assistance",
    "Structural Drying",
    "Smoke & Soot Removal",
    "Contents Pack-Out & Storage",
    "IICRC Certification",
  ],
};

// ─── Service Schema generator ────────────────────────────────────────────────
export const buildServiceSchema = (
  name: string,
  description: string,
  url: string,
  keywords: string[]
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: `${BASE_URL}${url}`,
  provider: {
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#business`,
    name: "Heritage Restoration",
  },
  areaServed: { "@type": "State", name: "Washington" },
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `${BASE_URL}${url}`,
    availableLanguage: "English",
  },
  keywords: keywords.join(", "),
});

// ─── FAQ Schema generator ────────────────────────────────────────────────────
export const buildFAQSchema = (
  items: { question: string; answer: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(item => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
});

// ─── BreadcrumbList Schema generator ────────────────────────────────────────
export const buildBreadcrumbSchema = (
  crumbs: { name: string; url: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: crumb.name,
    item: `${BASE_URL}${crumb.url}`,
  })),
});

// ─── Article Schema generator ─────────────────────────────────────────────
export const buildArticleSchema = (
  headline: string,
  description: string,
  url: string
) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline,
  description,
  url: `${BASE_URL}${url}`,
  author: {
    "@type": "Organization",
    name: "Heritage Restoration",
    url: BASE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: "Heritage Restoration",
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/photo/heritage-logo.png`,
    },
  },
});

// ─── Per-page service schemas ────────────────────────────────────────────────
export const FIRE_SERVICE_SCHEMA = buildServiceSchema(
  "Fire Damage Restoration",
  "Complete fire damage cleanup and reconstruction by IICRC-certified specialists. Emergency board-ups, soot removal, smoke odor elimination, structural repairs, and full cosmetic rebuilds across Western Washington.",
  "/services/fire-restoration",
  [
    "fire damage restoration",
    "smoke damage cleanup",
    "soot removal",
    "fire restoration Washington",
  ]
);

export const WATER_SERVICE_SCHEMA = buildServiceSchema(
  "Water Damage Restoration & Structural Drying",
  "24/7 emergency water extraction, industrial dehumidification, thermal moisture mapping, and complete structural drying by IICRC-certified technicians in Washington State.",
  "/services/water-restoration",
  [
    "water damage restoration",
    "water extraction",
    "structural drying",
    "flood cleanup Washington",
  ]
);

export const STORM_SERVICE_SCHEMA = buildServiceSchema(
  "Fallen Tree & Storm Damage Repair",
  "One-stop fallen tree damage repair for homes and businesses in Western Washington: tree removal, emergency roof tarping and board-ups, insurance coordination, drying, and full structural and interior reconstruction.",
  "/services/storm-recovery",
  [
    "fallen tree damage repair",
    "tree on house",
    "fallen tree removal",
    "storm damage repair",
    "roof tarping",
    "wind damage restoration",
    "storm recovery Washington",
  ]
);

export const CONTENTS_SERVICE_SCHEMA = buildServiceSchema(
  "Contents Services & Pack-Out",
  "Professional content pack-out, cleaning, deodorization, and climate-controlled storage for your personal belongings during property restoration.",
  "/services/contents-services",
  [
    "contents pack-out",
    "personal property restoration",
    "content cleaning",
    "climate controlled storage",
  ]
);

export const COMMERCIAL_SERVICE_SCHEMA = buildServiceSchema(
  "Commercial Restoration & Reconstruction",
  "Commercial fire, water and storm damage restoration and rebuild for apartments, HOAs, medical and dental clinics, hotels, schools and offices across Western Washington. One crew and one contract from emergency board-up and drying through permits, reconstruction and final walkthrough.",
  "/commercial",
  [
    "commercial restoration",
    "commercial fire damage restoration",
    "commercial water damage restoration",
    "multi-family restoration",
    "property manager restoration contractor",
  ]
);

// ─── Location (city) landing page schema ────────────────────────────────────
type LocationSchemaCity = {
  name: string;
  full: string;
  county: string;
  slug: string;
  lat: number;
  lng: number;
  zips: string[];
  nearby: string[];
};
type LocationSchemaOffice = {
  key: "North" | "South";
  town: string;
  street: string;
  postalCode: string;
  phone: string;
  tel: string;
  lat: number;
  lng: number;
};

const DISPATCH_DISPLAY = "(360) 456-1886";

/** "Lacey, Tumwater and Yelm" */
const joinList = (items: string[]) =>
  items.length <= 1
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** "North office in Lacey" — wording shared by the page and the FAQ text. */
export const officeLabel = (office: LocationSchemaOffice) =>
  `${office.key === "North" ? "North" : "South"} office in ${office.town}`;

/**
 * Builds a JSON-LD @graph for a city service-area page: the office that serves
 * the city (LocalBusiness, linked to the main business), the four core
 * Services with areaServed = the city, a BreadcrumbList and a FAQPage built
 * from the same getLocalFaqs() text the page shows, so the two never drift.
 */
export const buildLocationSchema = (
  city: LocationSchemaCity,
  office: LocationSchemaOffice
) => {
  const url = `${BASE_URL}/service-area/${city.slug}`;
  const cityNode = {
    "@type": "City",
    name: `${city.name}, WA`,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: `${city.county}, Washington`,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: city.lat,
      longitude: city.lng,
    },
  };
  const officeId = `${BASE_URL}/#office-${office.town.toLowerCase()}`;

  const services = [
    { name: "Fire Damage Restoration", path: "/services/fire-restoration" },
    { name: "Water Damage Restoration", path: "/services/water-restoration" },
    { name: "Storm Damage Recovery", path: "/services/storm-recovery" },
    { name: "Contents Pack-Out & Cleaning", path: "/services/contents-services" },
    { name: "Commercial Restoration", path: "/commercial" },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": officeId,
        name: "Heritage Restoration",
        description: `Heritage Restoration's ${office.key} office in ${office.town}, WA, serving ${city.full} and ${city.county}.`,
        parentOrganization: { "@id": `${BASE_URL}/#business` },
        url: BASE_URL,
        telephone: office.tel.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, "+1-$1-$2-$3"),
        email: "office@firewaterstorm.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: office.street,
          addressLocality: office.town,
          addressRegion: "WA",
          postalCode: office.postalCode,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: office.lat,
          longitude: office.lng,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
        areaServed: [
          cityNode,
          { "@type": "AdministrativeArea", name: `${city.county}, Washington` },
          { "@type": "State", name: "Washington" },
        ],
      },
      ...services.map(s => ({
        "@type": "Service",
        "@id": `${url}#service-${s.path.split("/").pop()}`,
        name: `${s.name} in ${city.name}, WA`,
        serviceType: s.name,
        url: `${BASE_URL}${s.path}`,
        provider: { "@id": officeId },
        areaServed: cityNode,
      })),
      buildBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Service Areas", url: "/service-areas" },
        { name: city.full, url: `/service-area/${city.slug}` },
      ]),
      { ...buildFAQSchema(getLocalFaqs(city, office)), "@id": `${url}#faq` },
    ].map(node => {
      // nodes inside @graph don't repeat @context
      const { ["@context"]: _ctx, ...rest } = node as Record<string, unknown>;
      return rest;
    }),
  };
};

// ─── City FAQ (plain text only — no JSX) ─────────────────────────────────────
/**
 * The FAQ shown on each city page AND serialised into its FAQPage JSON-LD
 * (5 questions). The response-time and insurance answers keep the site's
 * existing approved wording word for word — don't change them without Ben's
 * sign-off. The other questions rotate phrasing per city (pickVariant) so
 * neighbouring pages don't read as duplicates.
 */
export const getLocalFaqs = (
  city: LocationSchemaCity,
  office: LocationSchemaOffice
) => {
  let n = 0;
  const v = <T,>(o: [T, T, T]) => pickVariant(city.slug, o, `${n++}`);
  const officeLine =
    office.key === "North"
      ? `${city.name} is served by our ${officeLabel(office)} at ${office.street}, ${office.town}, WA ${office.postalCode}. Call ${DISPATCH_DISPLAY}, answered 24/7.`
      : `${city.name} is served by our ${officeLabel(office)} at ${office.street}, ${office.town}, WA ${office.postalCode}. Call the South office at ${office.phone}, or our 24/7 dispatch line at ${DISPATCH_DISPLAY}.`;
  const zipLine = city.zips.length
    ? ` ZIP codes we serve in ${city.name} include ${joinList(city.zips)}.`
    : "";

  return [
    {
      question: v([
        `Does Heritage Restoration serve ${city.full}?`,
        `Which Heritage Restoration office covers ${city.name}?`,
        `Is there a restoration company near me in ${city.name}, WA?`,
      ]),
      answer: `Yes. Heritage Restoration provides 24/7 fire, water and storm damage restoration in ${city.name} and across ${city.county}. ${officeLine}`,
    },
    {
      question: v([
        `What restoration services do you offer in ${city.name}?`,
        `What kinds of damage do you repair in ${city.name}?`,
        `Which services are available to ${city.name} homes and businesses?`,
      ]),
      answer: `In ${city.name} we handle fire and smoke damage restoration, water damage restoration, storm damage recovery, contents pack-out, cleaning and storage, and commercial restoration, through to the rebuild. We work with your insurance company directly.`,
    },
    {
      question: `How quickly can you respond to a property emergency in ${city.name} or surrounding ${city.county}?`,
      answer: `We guarantee a fast emergency response time of 60 minutes or less in ${city.name} and across ${city.county}. Our disaster restoration crews are on standby 24/7, 365 days a year, including nights, weekends, and holidays.`,
    },
    {
      question: `Do you offer direct billing to my insurance company for ${city.name} restoration claims?`,
      answer: `Yes. We handle direct insurance billing for all qualifying restoration projects in ${city.name}. We prepare detailed Xactimate estimates, coordinate directly with your insurance adjuster, and bill your carrier so you only have to pay your deductible.`,
    },
    {
      question: v([
        `Which areas near ${city.name} do you also serve?`,
        `Do you also cover communities around ${city.name}?`,
        `What other towns near ${city.name} do you serve?`,
      ]),
      answer: `We also serve ${joinList(city.nearby)} and the rest of ${city.county}.${zipLine}`,
    },
  ];
};

// ─── FAQ items for JSON-LD (plain text only — no JSX) ───────────────────────
export const FAQ_SCHEMA_ITEMS = [
  {
    question:
      "How quickly can you respond to a property emergency in Lewis, Pierce, or Thurston County?",
    answer:
      "We guarantee a fast emergency response time of 60 minutes or less across our entire service area. Our disaster restoration crews are on standby 24/7, 365 days a year, including nights, weekends, and holidays.",
  },
  {
    question:
      "What should I do immediately after discovering emergency water, fire, or storm damage?",
    answer:
      "Check structural safety and evacuate if needed. Avoid electrical hazards near standing water. Photograph all damage before cleanup. Shut off main utilities if safe. Do not attempt DIY cleanup as this can spread mold or soot. Call our emergency dispatch immediately.",
  },
  {
    question:
      "Do you provide emergency board-up services on weekends and holidays?",
    answer:
      "Yes, our property restoration teams operate with zero days off, including all major holidays. Through our 1-800-BOARDUP division, we provide rapid structural security, commercial roof tarping, and window/door board-ups 24/7.",
  },
  {
    question: "How quickly can water damage lead to toxic mold growth?",
    answer:
      "Mold spores activate and begin colonizing damp organic materials within 24 to 48 hours of initial water exposure. Professional structural drying must begin immediately to prevent toxic indoor air quality issues.",
  },
  {
    question:
      "Do you provide professional water extraction and structural drying?",
    answer:
      "Yes. We deploy industrial-grade truck-mounted water extractors, commercial LGR dehumidifiers, and high-velocity air movers. Our IICRC-certified technicians use infrared thermal imaging and moisture meters to track hidden water pockets.",
  },
  {
    question:
      "Can you completely eliminate smoke odors after a structural fire?",
    answer:
      "Yes. We use thermal fogging, industrial ozone treatments, and hydroxyl generators to permanently destroy smoke odors at the molecular level without masking agents or perfumes.",
  },
  {
    question:
      "Do you offer certified mold removal and black mold remediation services?",
    answer:
      "Yes. We are fully certified mold remediation experts. Our protocols include negative-pressure containment, industrial HEPA air scrubbers, EPA-registered antimicrobials, and fixing the underlying moisture source.",
  },
  {
    question: "Do you work directly with major homeowners insurance companies?",
    answer:
      "Yes. We have over two decades of experience coordinating with all major insurance carriers including State Farm, Allstate, Liberty Mutual, Farmers, and USAA. We use Xactimate, the exact estimating software preferred by insurance adjusters.",
  },
  {
    question: "Do you offer direct billing to my insurance company?",
    answer:
      "Yes. We handle direct insurance billing to remove the financial stress from your shoulders. You are typically only responsible for your standard policy deductible.",
  },
  {
    question:
      "Are your property restoration technicians licensed, bonded, and certified?",
    answer:
      "Yes. We are a fully licensed, bonded, and insured general contractor in Washington State. Every field technician is IICRC-certified in water damage restoration, fire/smoke cleanup, or microbial remediation.",
  },
  {
    question: "How long have you been serving local Washington communities?",
    answer:
      "We have been proudly serving local property owners, landlords, and commercial businesses since 2004 — over 22 years of local history restoring thousands of properties.",
  },
  {
    question:
      "How long does a typical property water damage restoration project take?",
    answer:
      "Emergency water extraction takes 1-2 days. Structural drying and dehumidification takes 3-5 days. Property reconstruction and cosmetic rebuild typically takes 1-3 weeks depending on the scope of damage.",
  },
  {
    question:
      "Do you offer a warranty on your work?",
    answer:
      "Yes. We back our work with a 5-year warranty on workmanship. Written warranty terms are available on request.",
  },
  {
    question:
      "Do you serve communities and housing near Joint Base Lewis-McChord (JBLM)?",
    answer:
      "Yes, absolutely. We proudly support military families and veterans surrounding JBLM including Lakewood, Tacoma, DuPont, Parkland, and Spanaway. We work directly with USAA and other military insurance providers.",
  },
];
