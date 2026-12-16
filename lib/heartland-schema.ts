import {
  SITE_URL,
  nap,
  geo,
  businessHours,
  SITE_PHONE,
  socialProfiles,
} from "./contact";
import { heartlandFaqs, heartlandSite, floorPlans } from "./heartland-site";
import type { HeartlandFaqItem } from "./heartland-page-seo";
import { photoForPath } from "./media";

/** Approximate pin for D.R. Horton Heartland Cottages sales office (358 Tiffany Springs Ave.). */
const heartlandCommunityGeo = {
  "@type": "GeoCoordinates" as const,
  latitude: 36.295,
  longitude: -115.145,
};

function openingHoursSpecification() {
  return businessHours
    .filter((row) => row.opens && row.closes)
    .map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: row.day,
      opens: row.opens,
      closes: row.closes,
    }));
}

export function generateHeartlandLocalBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "RealEstateAgent"],
    "@id": `${SITE_URL}/#business`,
    name: nap.name,
    description:
      "Independent buyer representation for finding a home at D.R. Horton Heartland Cottages at Tule Springs and nearby North Las Vegas resale.",
    url: SITE_URL,
    email: nap.email,
    image: `${SITE_URL}/images/agent/dr-jan-duffy-headshot.jpg`,
    logo: `${SITE_URL}/images/agent/dr-jan-duffy-headshot.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: nap.street,
      addressLocality: nap.city,
      addressRegion: nap.state,
      postalCode: nap.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    openingHoursSpecification: openingHoursSpecification(),
    areaServed: [
      {
        "@type": "Place",
        name: "Heartland Cottages at Tule Springs, North Las Vegas, NV",
      },
      {
        "@type": "City",
        name: "North Las Vegas",
        containedInPlace: {
          "@type": "State",
          name: "Nevada",
        },
      },
    ],
    knowsAbout: [
      "Heartland Cottages at Tule Springs",
      "D.R. Horton Express Series Cottages",
      "Heartland Cottages 1550 plan",
      "Heartland Cottages 1700 plan",
      "Heartland Cottages 1865 plan",
      "New construction buyer representation",
      "Tule Springs North Las Vegas home search",
    ],
    sameAs: [
      socialProfiles.facebook,
      socialProfiles.instagram,
      socialProfiles.linkedin,
      socialProfiles.youtube,
    ],
    employee: { "@id": `${SITE_URL}/#person` },
  };

  if (SITE_PHONE) {
    schema.telephone = SITE_PHONE;
  }

  return schema;
}

export function generateHeartlandPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: nap.shortName,
    jobTitle: "REALTOR®",
    worksFor: { "@id": `${SITE_URL}/#business` },
    url: `${SITE_URL}/about`,
    image: `${SITE_URL}/images/agent/dr-jan-duffy-headshot.jpg`,
    email: nap.email,
    description:
      "Nevada REALTOR® helping buyers find a home at Heartland Cottages at Tule Springs with independent representation.",
    knowsAbout: heartlandSite.keywords,
    address: {
      "@type": "PostalAddress",
      streetAddress: nap.street,
      addressLocality: nap.city,
      addressRegion: nap.state,
      postalCode: nap.zip,
      addressCountry: "US",
    },
    sameAs: [
      socialProfiles.facebook,
      socialProfiles.instagram,
      socialProfiles.linkedin,
      socialProfiles.youtube,
    ],
  };
}

export function generateHeartlandWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Heartland Cottages at Tule Springs — Dr. Jan Duffy",
    description: heartlandSite.metaDescription,
    publisher: { "@id": `${SITE_URL}/#business` },
    about: { "@id": `${SITE_URL}/#person` },
  };
}

function faqMainEntity(
  items: readonly HeartlandFaqItem[] | HeartlandFaqItem[],
) {
  return items.map((item) => ({
    "@type": "Question" as const,
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer" as const,
      text: item.answer,
    },
  }));
}

export function generateHeartlandFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/faq#faq`,
    mainEntity: faqMainEntity(heartlandFaqs),
  };
}

export function generateHeartlandFaqSchemaFromItems(
  items: HeartlandFaqItem[],
  pagePath: string,
) {
  if (items.length === 0) return null;
  const url = `${SITE_URL}${pagePath === "/" ? "" : pagePath}`;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#aeo-faq`,
    mainEntity: faqMainEntity(items),
  };
}

export function generateHeartlandPlaceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `${SITE_URL}/#heartland-cottages`,
    name: "Heartland Cottages at Tule Springs",
    description:
      "D.R. Horton new-home community in the Tule Springs area of North Las Vegas, Nevada — Cottages plans from roughly 1,550 to 1,865 sq. ft.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "358 Tiffany Springs Ave.",
      addressLocality: "North Las Vegas",
      addressRegion: "NV",
      postalCode: "89084",
      addressCountry: "US",
    },
    geo: heartlandCommunityGeo,
    containedInPlace: {
      "@type": "City",
      name: "North Las Vegas",
      containedInPlace: { "@type": "State", name: "Nevada" },
    },
  };
}

export function generateHeartlandFloorPlanItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/floor-plans#plans`,
    name: "Heartland Cottages floor plans",
    itemListElement: floorPlans.map((plan, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: plan.name,
      url: plan.drHortonUrl,
    })),
  };
}

export function generateHeartlandHowToSchema(
  steps: { name: string; text: string }[],
  path: string,
) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: "How to buy a home at Heartland Cottages with a buyer agent",
    description:
      "Six steps for North Las Vegas buyers finding a home at D.R. Horton Heartland Cottages with Dr. Jan Duffy.",
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function generateHeartlandBreadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http")
        ? item.path
        : `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function generateHeartlandWebPageSchema({
  path,
  name,
  description,
  relatedPaths,
}: {
  path: string;
  name: string;
  description: string;
  relatedPaths?: string[];
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const photo = photoForPath(path);
  const relatedLink = relatedPaths?.map(
    (p) => `${SITE_URL}${p === "/" ? "" : p}`,
  );
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}${photo.src}`,
      caption: photo.alt,
    },
    inLanguage: "en-US",
    contentLocation: {
      "@type": "Place",
      name: "Heartland Cottages at Tule Springs, North Las Vegas, Nevada",
      geo: heartlandCommunityGeo,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [
        "h1",
        ".heartland-section h2",
        ".heartland-section h3",
        ".heartland-aeo dt",
        ".heartland-aeo dd",
        "main p",
      ],
    },
    ...(relatedLink && relatedLink.length > 0 ? { relatedLink } : {}),
  };
}
