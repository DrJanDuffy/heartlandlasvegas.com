import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { floorPlans, heartlandSite } from "@/lib/heartland-site";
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
  path: "/floor-plans",
  title: `Heartland Cottages Floor Plans (1550, 1700, 1865) | Dr. Jan Duffy`,
  description:
    "Compare D.R. Horton Heartland Cottages 1550, 1700, and 1865 plans with Dr. Jan Duffy — layout facts from builder materials, then search nearby MLS homes.",
  keywords: [...heartlandSite.keywords],
});

const planPhotos = [
  photos.buyers,
  photos.newConstruction,
  photos.luxuryPool,
] as const;

export default function FloorPlansPage() {
  const title = "Heartland Cottages floor plans: 1550, 1700, and 1865";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/floor-plans",
          name: title,
          description: String(metadata.description),
        })}
        id="floor-plans-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Floor Plans", path: "/floor-plans" },
        ])}
        id="floor-plans-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle="Dr. Jan Duffy helps you compare the three core two-story Cottages plans so bedroom count, loft use, and garage orientation fit your daily routine — then she pairs each plan with current Heartland-area MLS options."
        photo={photos.buyers}
      />

      <HeartlandListingsBand
        heading="See resale alternatives while you compare plans"
        intro="If a Cottages plan is close but not exact, search live MLS homes near Heartland Cottages with the same agent who will register you at the models."
      />

      <section className="py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="luxury-eyebrow mb-4">Plan comparison</p>
            <h2 className="font-display text-display-md text-ink mb-4">
              How Dr. Jan Duffy walks each Heartland Cottages plan
            </h2>
            <p className="text-stone text-lg leading-relaxed">
              Square footage is approximate. Ask for current pricing, lot
              premiums, and elevation options before you compare payments. Model
              furniture can hide storage limits — measure on site.
            </p>
          </div>

          <div className="space-y-16">
            {floorPlans.map((plan, index) => {
              const photo = planPhotos[index] ?? photos.newConstruction;
              return (
                <article
                  key={plan.slug}
                  id={`plan-${plan.slug}`}
                  className="scroll-mt-28 grid gap-8 lg:grid-cols-2 items-center"
                >
                  <div
                    className={`relative aspect-[4/5] overflow-hidden bg-ink-soft ${index % 2 === 1 ? "lg:order-2" : ""}`}
                  >
                    <Image
                      src={gitBackupUrl(photo.src)}
                      alt={`${plan.name} lifestyle still for Heartland Cottages buyers`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <p className="luxury-eyebrow mb-3">
                      ~{plan.sqFt.toLocaleString()} sq. ft.
                    </p>
                    <h3 className="font-display text-3xl text-ink mb-3">
                      {plan.name}
                    </h3>
                    <p className="text-sm font-medium text-ink/80 mb-4">
                      {plan.beds} bedrooms · {plan.baths} baths · {plan.stories}{" "}
                      story · {plan.garage}-car garage
                    </p>
                    <p className="text-stone text-lg leading-relaxed mb-5">
                      {plan.summary}
                    </p>
                    <a
                      href={plan.drHortonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-champagne-dark font-semibold text-sm hover:text-ink transition-colors"
                    >
                      View on D.R. Horton (opens new tab) →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-12 text-sm text-stone text-center">
            Larger multi-gen plans may also exist in the broader Heartland
            master plan. This page covers the 1550, 1700, and 1865 Cottages
            series only.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/model-home-tours" className="btn-luxury-outline">
              Schedule model tours
            </Link>
            <Link href="/new-construction" className="btn-luxury-primary">
              Builder + buyer agent steps
            </Link>
          </div>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Tour the plans that fit — then decide"
        intro="Book a showing for model walk-throughs, or start with a buyer consultation to rank the 1550, 1700, and 1865 against your budget."
        inlineEvent="showing"
        popupEvent="buyerConsultation"
      />
    </main>
  );
}
