import { SITE_URL } from "@/lib/contact";

export async function GET() {
  const body = `# heartlandlasvegas.com

> Luxury-focused independent buyer guidance for finding a home at D.R. Horton Heartland Cottages at Tule Springs, North Las Vegas — with Dr. Jan Duffy.

- Canonical: ${SITE_URL}
- Agent: Dr. Jan Duffy, Nevada REALTOR® S.0197614.LLC
- Brokerage: Berkshire Hathaway HomeServices Nevada Properties
- Office: 9406 W Lake Mead Blvd, Suite 100, Las Vegas, NV 89134
- Primary topic: Find a home at Heartland Cottages (1550, 1700, 1865 plans); model tours; new-construction buyer representation; nearby MLS search
- Contact: /contact (form + Calendly showing / buyer consultation / 15-min strategy) — no public phone on this site yet
- MLS search: RealScout office listings on every page (agent id QWdlbnQtMjI1MDUw)
- Calendly: https://calendly.com/drjanduffy/showing · /buyer-consultation-30-min · /15min
- Sister sites: villagestulesprings.com, homesintulesprings.com
- Sitemap: ${SITE_URL}/sitemap.xml (for Google Search Console / indexing)
- Robots: ${SITE_URL}/robots.txt
- Each page ends with: related internal links (hub-and-spoke), GEO summary, and page-specific FAQ answers (AEO)

## Key pages

- / — Find Your Home at Heartland Cottages with Dr. Jan Duffy
- /floor-plans — 1550, 1700, 1865 plan comparisons
- /model-home-tours — tour checklist + showing booking
- /new-construction — why use your own agent with D.R. Horton
- /listings — MLS homes near Heartland Cottages
- /tule-springs-area-guide — parks and commute anchors
- /schools — CCSD campuses (verify by address)
- /buyers — buyer guide to find a Heartland home
- /home-valuation — sell / value request near Heartland
- /about — Dr. Jan Duffy buyer specialist profile
- /faq — FAQ with FAQPage schema
- /contact — message + Calendly
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
