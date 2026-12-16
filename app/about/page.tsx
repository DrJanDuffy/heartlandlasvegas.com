import Image from "next/image";
import {
  getHeartlandPageSeo,
  heartlandPageMetadata,
} from "@/lib/heartland-page-seo";
import { generateHeartlandPersonSchema } from "@/lib/heartland-schema";
import HeartlandPageSeoBundle from "@/components/heartland/HeartlandPageSeoBundle";
import HeartlandPageHero from "@/components/heartland/HeartlandPageHero";
import HeartlandListingsBand from "@/components/heartland/HeartlandListingsBand";
import HeartlandScheduleBand from "@/components/heartland/HeartlandScheduleBand";
import { nap, maps } from "@/lib/contact";
import { gitBackupUrl, photos } from "@/lib/media";

export const metadata = heartlandPageMetadata("/about");

const pageSeo = getHeartlandPageSeo("/about");

export default function AboutPage() {
  return (
    <main id="main-content">
      <HeartlandPageHero
        title={pageSeo.h1}
        subtitle={`${nap.shortName} is a Nevada REALTOR® (license ${nap.license}) with ${nap.brokerage}. This site exists to help buyers find a home at Heartland Cottages — not as a builder sales portal.`}
        photo={photos.agent}
        eyebrow={`${nap.brokerage} · ${nap.license}`}
      />

      <HeartlandListingsBand
        heading="Search the Heartland corridor with the same agent"
        intro="Dr. Jan Duffy’s RealScout feed covers North Las Vegas and Tule Springs so your Heartland Cottages decision includes live MLS context."
      />

      <section className="heartland-section py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-[280px_1fr] gap-10 items-start">
            <div className="relative aspect-[3/4] overflow-hidden bg-ink-soft">
              <Image
                src={gitBackupUrl(photos.agent.src)}
                alt={photos.agent.alt}
                fill
                className="object-cover"
                sizes="280px"
              />
            </div>
            <div>
              <p className="luxury-eyebrow mb-4">Representation</p>
              <h2 className="font-display text-display-md text-ink mb-4">
                How Dr. Jan Duffy helps you find a Heartland home
              </h2>
              <p className="text-stone text-lg leading-relaxed mb-4">
                New-construction buyers get contract review, registration on the
                builder log, and resale context for the Tule Springs corridor.
                She ranks the 1550, 1700, and 1865 Cottages plans against how
                you actually live — storage, loft use, and commute — not
                brochure adjectives.
              </p>
              <h3 className="font-display text-2xl text-ink mb-3">
                Office & hours
              </h3>
              <p className="text-stone leading-relaxed mb-4">
                Office: {nap.fullAddress}. Hours: Mon–Fri 9am–6pm, Sat 10am–4pm,
                Sun by appointment.
              </p>
              <a
                href={maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-champagne-dark font-semibold hover:text-ink transition-colors"
              >
                Directions to the office →
              </a>
            </div>
          </div>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Meet Dr. Jan Duffy before your first model visit"
        intro="Book a buyer consultation to plan registration, or schedule a showing when you are ready to walk Heartland Cottages."
        inlineEvent="buyerConsultation"
        popupEvent="showing"
      />

      <HeartlandPageSeoBundle
        path="/about"
        extraSchemas={[generateHeartlandPersonSchema()]}
      />
    </main>
  );
}
