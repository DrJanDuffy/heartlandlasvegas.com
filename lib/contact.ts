/**
 * NAP, site URL, and contact CTAs for heartlandlasvegas.com.
 * No client phone on this site until a tracking number is assigned.
 */

export const SITE_PHONE: string | null = null;

const CANONICAL_ORIGIN = "https://www.heartlandlasvegas.com";

function buildCtaPhone(phone: string | null) {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  return {
    display: phone,
    displayShort: digits,
    tel: digits,
    href: `tel:${digits}`,
  } as const;
}

export const ctaPhone = buildCtaPhone(SITE_PHONE);

export function normalizeHostname(hostname: string): string {
  return hostname
    .replace(/^www\./i, "")
    .split(":")[0]
    .toLowerCase();
}

/** Canonical origin — always www for production. */
export function resolveSiteUrl(_hostname?: string | null): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  return CANONICAL_ORIGIN;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? CANONICAL_ORIGIN;

export const nap = {
  name: "Dr. Jan Duffy - Berkshire Hathaway HomeServices Nevada Properties",
  shortName: "Dr. Jan Duffy",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
  license: "S.0197614.LLC",
  email: "homes@heyberkshire.com",
  emailHref: "mailto:homes@heyberkshire.com",
  city: "Las Vegas",
  state: "NV",
} as const;

export const businessHours = [
  {
    day: "Monday",
    opens: "09:00",
    closes: "18:00",
    label: "9:00 AM – 6:00 PM",
  },
  {
    day: "Tuesday",
    opens: "09:00",
    closes: "18:00",
    label: "9:00 AM – 6:00 PM",
  },
  {
    day: "Wednesday",
    opens: "09:00",
    closes: "18:00",
    label: "9:00 AM – 6:00 PM",
  },
  {
    day: "Thursday",
    opens: "09:00",
    closes: "18:00",
    label: "9:00 AM – 6:00 PM",
  },
  {
    day: "Friday",
    opens: "09:00",
    closes: "18:00",
    label: "9:00 AM – 6:00 PM",
  },
  {
    day: "Saturday",
    opens: "10:00",
    closes: "16:00",
    label: "10:00 AM – 4:00 PM",
  },
  { day: "Sunday", opens: null, closes: null, label: "By appointment" },
] as const;

export const hoursSummary =
  "Mon–Fri 9am–6pm · Sat 10am–4pm · Sun by appointment";

export const bookCallUrl =
  "https://calendly.com/drjanduffy/15min?utm_source=heartlandlasvegas-com&utm_medium=website&utm_campaign=book-a-call";

export const googleReviewsUrl =
  "https://www.google.com/search?q=Dr+Jan+Duffy+Berkshire+Hathaway+HomeServices+Nevada+Properties+reviews";

export const socialProfiles = {
  facebook: "https://www.facebook.com/drjanduffy",
  instagram: "https://www.instagram.com/drjanduffy",
  linkedin: "https://www.linkedin.com/in/drjanduffy",
  youtube: "https://www.youtube.com/@drjanduffy",
} as const;

export const realscout = {
  agentEncodedId: "QWdlbnQtMjI1MDUw",
  searchUrl: "https://drjanduffy.realscout.com/",
  scriptSrc: "https://em.realscout.com/widgets/realscout-web-components.esm.js",
} as const;

export {
  calendly,
  calendlyEvents,
  calendlyPlanForPath,
} from "./calendly-config";

export const LEAD_SOURCE = "heartlandlasvegas.com";
