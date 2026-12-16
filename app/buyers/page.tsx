import type { Metadata } from "next";
import Link from "next/link";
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
  path: "/buyers",
  title: `Heartland Cottages Buyer Guide | Dr. Jan Duffy`,
  description:
    "Step-by-step buyer guide for finding a home at D.R. Horton Heartland Cottages — financing, inspections, closing, and MLS backup search with Dr. Jan Duffy.",
  keywords: [...heartlandSite.keywords],
});

const steps = [
  {
    title: "Clarify plan and lot",
    body: "Pick among the 1550, 1700, and 1865 Cottages plans, then ask which lots accept that elevation. Lot width drives side-yard and window placement.",
  },
  {
    title: "Register representation",
    body: "Tour with Dr. Jan Duffy registered on the builder guest log the first time you enter Heartland Cottages.",
  },
  {
    title: "Financing and builder incentives",
    body: "Compare lender incentives with outside loan estimates. Your loan officer and agent should review the same contract dates.",
  },
  {
    title: "Structural and design choices",
    body: "Lock structural options before design studio appointments. Change orders after slab pour get expensive fast.",
  },
  {
    title: "Inspections and walk-throughs",
    body: "New construction still warrants third-party inspections at pre-drywall and final walk-through phases.",
  },
  {
    title: "Closing and warranty",
    body: "Review builder warranty booklet at closing. Set calendar reminders for first-year service requests.",
  },
];

export default function BuyersPage() {
  const title = "Heartland Cottages buyer guide with Dr. Jan Duffy";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/buyers",
          name: title,
          description: String(metadata.description),
        })}
        id="buyers-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Buyer Guide", path: "/buyers" },
        ])}
        id="buyers-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle="A focused checklist for buyers finding a home at D.R. Horton Heartland Cottages — not a generic valley-wide packet. Each step keeps Dr. Jan Duffy on your side of the builder table."
        photo={photos.buyers}
      />

      <HeartlandListingsBand
        heading="MLS backup search while you buy new"
        intro="Keep a live Tule Springs / North Las Vegas search open so Heartland Cottages is compared to real resale inventory, not just marketing renders."
      />

      <section className="py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div>
              <p className="luxury-eyebrow mb-4">Buyer path</p>
              <h2 className="font-display text-display-md text-ink mb-8">
                Six steps to find the right Heartland home
              </h2>
              <ol className="space-y-6">
                {steps.map((step, index) => (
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
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/floor-plans" className="btn-luxury-outline">
                  Floor plans
                </Link>
                <Link href="/new-construction" className="btn-luxury-primary">
                  Agent + builder FAQ
                </Link>
              </div>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden bg-ink-soft">
              <Image
                src={gitBackupUrl(photos.consultation.src)}
                alt={photos.consultation.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Book the next buyer step"
        intro="Start with a buyer consultation to map financing and plan fit, then schedule a Heartland showing when you are ready to walk the models."
        inlineEvent="buyerConsultation"
        popupEvent="showing"
      />
    </main>
  );
}
