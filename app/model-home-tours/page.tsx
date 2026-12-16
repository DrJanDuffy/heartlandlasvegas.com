import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { heartlandSite } from "@/lib/heartland-site";
import {
  generateHeartlandBreadcrumbSchema,
  generateHeartlandWebPageSchema,
} from "@/lib/heartland-schema";
import SchemaScript from "@/components/SchemaScript";
import HeartlandPageHero from "@/components/heartland/HeartlandPageHero";
import HeartlandListingsBand from "@/components/heartland/HeartlandListingsBand";
import HeartlandScheduleBand from "@/components/heartland/HeartlandScheduleBand";
import { gitBackupUrl, photos } from "@/lib/media";

export const metadata: Metadata = pageMetadata({
  path: "/model-home-tours",
  title: `Heartland Cottages Model Home Tours | Dr. Jan Duffy`,
  description:
    "Tour Heartland Cottages model homes at Tule Springs with Dr. Jan Duffy — registration checklist, plan comparisons, and same-day debrief scheduling.",
  keywords: [
    "Heartland Cottages model home tours",
    ...heartlandSite.keywords,
  ],
});

const tourSteps = [
  {
    title: "Register your agent first",
    body: "Sign the builder guest registry with Dr. Jan Duffy on the first visit so buyer representation stays intact at Heartland Cottages.",
  },
  {
    title: "Walk 1550, 1700, and 1865 back-to-back",
    body: "Note bedroom locations, loft vs. fourth bedroom, pantry depth, and garage orientation — model furniture hides tight spots.",
  },
  {
    title: "Ask for the structural option sheet",
    body: "Elevation, lot width, and structural options change price and timeline; get them in writing before you compare payments.",
  },
  {
    title: "Photograph outlet and window placements",
    body: "If you plan furniture layouts, capture details on site — builder marketing renders are representational only.",
  },
];

export default function ModelHomeToursPage() {
  const title = "Heartland Cottages model home tours with Dr. Jan Duffy";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/model-home-tours",
          name: title,
          description: String(metadata.description),
        })}
        id="tours-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Model Tours", path: "/model-home-tours" },
        ])}
        id="tours-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle={`D.R. Horton lists the Heartland Cottages sales office at ${heartlandSite.builderSalesOffice}. Confirm which plans are modeled and current hours on drhorton.com before you drive — then tour with your own agent.`}
        photo={photos.newConstruction}
      />

      <HeartlandListingsBand
        heading="Compare model homes to live MLS inventory"
        intro="After the model walk, search nearby for-sale homes so your Heartland decision includes resale alternatives in the same corridor."
      />

      <section className="py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <p className="luxury-eyebrow mb-4">Tour checklist</p>
              <h2 className="font-display text-display-md text-ink mb-6">
                What to do on your first Heartland Cottages visit
              </h2>
              <ol className="space-y-6">
                {tourSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-champagne text-ink font-display text-lg">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-ink mb-1">
                        {step.title}
                      </h3>
                      <p className="text-stone leading-relaxed">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
              <Image
                src={gitBackupUrl(photos.buyers.src)}
                alt={photos.buyers.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-bone-warm">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-display text-display-md text-ink mb-4">
            Same-day debrief keeps measurements useful
          </h2>
          <p className="text-stone text-lg leading-relaxed">
            Book follow-up through Calendly while the models are fresh. Dr. Jan
            Duffy ranks plan fits, lot premiums, and nearby MLS comps before the
            details fade.
          </p>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Book a Heartland showing or tour debrief"
        intro="Use the showing calendar for model visits, the buyer consultation for plan ranking, or the 15-minute strategy call if you only need timing clarity."
        inlineEvent="showing"
        popupEvent="buyerConsultation"
      />
    </main>
  );
}
