/**
 * Heartland home-search Calendly event types for Dr. Jan Duffy.
 * Three primary scheduling paths: quick strategy, buyer consult, on-site showing.
 */

export type CalendlyEventKey =
  | "marketStrategy"
  | "buyerConsultation"
  | "showing";

export const calendlyEvents = {
  marketStrategy: {
    key: "marketStrategy" as const,
    name: "Free Market Strategy Call (15 Min)",
    url: "https://calendly.com/drjanduffy/15min",
    durationMin: 15,
    useWhen:
      "Quick Heartland / Tule Springs inventory and timing questions before a full tour.",
  },
  buyerConsultation: {
    key: "buyerConsultation" as const,
    name: "Buyer Consultation (30 Min)",
    url: "https://calendly.com/drjanduffy/buyer-consultation-30-min",
    durationMin: 30,
    useWhen:
      "Plan selection, builder registration, financing path, and representation for Heartland Cottages.",
  },
  showing: {
    key: "showing" as const,
    name: "Home Showing Experience",
    url: "https://calendly.com/drjanduffy/showing",
    durationMin: 30,
    useWhen:
      "Model-home walk-throughs at Heartland Cottages or nearby Tule Springs resale showings.",
  },
} as const;

/** Legacy alias kept for existing imports. */
export const calendly = {
  showingUrl: calendlyEvents.showing.url,
  buyerConsultationUrl: calendlyEvents.buyerConsultation.url,
  marketStrategyUrl: calendlyEvents.marketStrategy.url,
  appointmentUrl: "https://calendly.com/drjanduffy/appointment",
  listingConsultationUrl:
    "https://calendly.com/drjanduffy/listing-consultation",
} as const;

export type PageCalendlyPlan = {
  inline: CalendlyEventKey;
  popup: CalendlyEventKey;
  badgeLabel: string;
};

/** Default Calendly pairing per route focus. */
export function calendlyPlanForPath(path: string): PageCalendlyPlan {
  if (path.startsWith("/home-valuation")) {
    return {
      inline: "marketStrategy",
      popup: "buyerConsultation",
      badgeLabel: "Book a market strategy call",
    };
  }
  if (
    path.startsWith("/model-home-tours") ||
    path.startsWith("/listings") ||
    path.startsWith("/floor-plans")
  ) {
    return {
      inline: "showing",
      popup: "buyerConsultation",
      badgeLabel: "Schedule a Heartland showing",
    };
  }
  if (
    path.startsWith("/buyers") ||
    path.startsWith("/new-construction") ||
    path.startsWith("/about")
  ) {
    return {
      inline: "buyerConsultation",
      popup: "showing",
      badgeLabel: "Book a buyer consultation",
    };
  }
  if (path.startsWith("/contact")) {
    return {
      inline: "showing",
      popup: "buyerConsultation",
      badgeLabel: "Schedule with Dr. Jan Duffy",
    };
  }
  return {
    inline: "marketStrategy",
    popup: "showing",
    badgeLabel: "Talk Heartland inventory",
  };
}
