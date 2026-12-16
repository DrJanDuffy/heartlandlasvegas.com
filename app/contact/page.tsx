import CalendlyWidget from "@/components/calendly/CalendlyWidget";
import CalendlyButton from "@/components/calendly/CalendlyButton";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { heartlandSite } from "@/lib/heartland-site";
import {
  generateHeartlandBreadcrumbSchema,
  generateHeartlandWebPageSchema,
} from "@/lib/heartland-schema";
import SchemaScript from "@/components/SchemaScript";
import HeartlandPageHero from "@/components/heartland/HeartlandPageHero";
import HeartlandListingsBand from "@/components/heartland/HeartlandListingsBand";
import { calendlyEvents } from "@/lib/calendly-config";
import { LEAD_SOURCE, maps, nap, hoursSummary } from "@/lib/contact";
import { photos } from "@/lib/media";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: `Contact Dr. Jan Duffy | Heartland Cottages Home Search`,
  description:
    "Contact Dr. Jan Duffy to find a home at Heartland Cottages — message form plus Calendly for showings, buyer consultations, and market strategy calls.",
  keywords: [...heartlandSite.keywords],
});

export default function ContactPage() {
  const title = "Contact Dr. Jan Duffy about Heartland Cottages";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/contact",
          name: title,
          description: String(metadata.description),
        })}
        id="contact-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
        id="contact-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle="Request Heartland Cottages tour times, ask about the 1550/1700/1865 plans, or start a resale search near Tule Springs. Dr. Jan Duffy answers through the form and Calendly — no public phone queue on this site yet."
        photo={photos.office}
      />

      <HeartlandListingsBand
        heading="Browse Heartland-area homes while you reach out"
        intro="Send a message about a specific MLS listing or Cottages plan — the RealScout feed below is the same inventory Dr. Jan Duffy uses in consultations."
      />

      <section className="py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="luxury-eyebrow mb-3">Message</p>
              <h2 className="font-display text-display-md text-ink mb-4">
                Tell Dr. Jan Duffy what you need at Heartland
              </h2>
              <p className="text-stone mb-6 leading-relaxed">
                Share plan preferences, timeline, and whether you want new
                construction, nearby resale, or both.
              </p>
              <LeadCaptureForm
                source={LEAD_SOURCE}
                formType="contact"
                defaultTags={["heartland-cottages", "heartlandlasvegas.com"]}
              />
            </div>
            <div>
              <p className="luxury-eyebrow mb-3">Schedule</p>
              <h2
                className="font-display text-display-md text-ink mb-4"
                id="schedule"
              >
                Book a Heartland showing
              </h2>
              <p className="text-stone mb-6 leading-relaxed">
                Prefer a call first? Use the popup buttons for a 15-minute
                strategy call or 30-minute buyer consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <CalendlyButton
                  url={calendlyEvents.marketStrategy.url}
                  text="15-min strategy call"
                  className="btn-luxury-outline"
                />
                <CalendlyButton
                  url={calendlyEvents.buyerConsultation.url}
                  text="Buyer consultation"
                  className="btn-luxury-primary"
                />
              </div>
              <CalendlyWidget url={calendlyEvents.showing.url} />
              <div className="mt-8 text-sm text-stone space-y-2">
                <p>
                  <strong className="text-ink">Office:</strong>{" "}
                  {nap.fullAddress}
                </p>
                <p>
                  <strong className="text-ink">Hours:</strong> {hoursSummary}
                </p>
                <p>
                  <a
                    href={maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-champagne-dark font-semibold hover:text-ink"
                  >
                    Get directions
                  </a>
                </p>
                <p>
                  Builder sales office (models):{" "}
                  {heartlandSite.builderSalesOffice}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
