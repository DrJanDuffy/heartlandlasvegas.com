import {
  SITE_URL,
  nap,
  geo,
  businessHours,
  SITE_PHONE,
  socialProfiles,
} from "./contact";
import { heartlandFaqs, heartlandSite } from "./heartland-site";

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
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/listings`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateHeartlandFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/faq#faq`,
    mainEntity: heartlandFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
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
}: {
  path: string;
  name: string;
  description: string;
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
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
      url: `${SITE_URL}/images/luxury/hero-estate.jpg`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "main p"],
    },
  };
}
