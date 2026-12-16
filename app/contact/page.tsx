import CalendlyWidget from "@/components/calendly/CalendlyWidget";
import CalendlyButton from "@/components/calendly/CalendlyButton";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
import {
  getHeartlandPageSeo,
  heartlandPageMetadata,
} from "@/lib/heartland-page-seo";
import { heartlandSite } from "@/lib/heartland-site";
import HeartlandPageSeoBundle from "@/components/heartland/HeartlandPageSeoBundle";
import HeartlandPageHero from "@/components/heartland/HeartlandPageHero";
import HeartlandListingsBand from "@/components/heartland/HeartlandListingsBand";
import { calendlyEvents } from "@/lib/calendly-config";
import { LEAD_SOURCE, maps, nap, hoursSummary } from "@/lib/contact";
import { photos } from "@/lib/media";

export const metadata = heartlandPageMetadata("/contact");

const pageSeo = getHeartlandPageSeo("/contact");

export default function ContactPage() {
  return (
    <main id="main-content">
      <HeartlandPageHero
        title={pageSeo.h1}
        subtitle="Request Heartland Cottages tour times, ask about the 1550/1700/1865 plans, or start a resale search near Tule Springs. Dr. Jan Duffy answers through the form and Calendly — no public phone queue on this site yet."
        photo={photos.office}
      />

      <HeartlandListingsBand
        heading="Browse Heartland-area homes while you reach out"
        intro="Send a message about a specific MLS listing or Cottages plan — the RealScout feed below is the same inventory Dr. Jan Duffy uses in consultations."
      />

      <section className="heartland-section py-16 md:py-24 bg-bone">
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

      <HeartlandPageSeoBundle path="/contact" />
    </main>
  );
}
