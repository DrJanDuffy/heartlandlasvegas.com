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
import HeartlandScheduleBand from "@/components/heartland/HeartlandScheduleBand";
import RealScoutEmbed from "@/components/heartland/RealScoutEmbed";
import { photos } from "@/lib/media";

export const metadata: Metadata = pageMetadata({
  path: "/home-valuation",
  title: `Sell or Value a Home Near Heartland Cottages | Dr. Jan Duffy`,
  description:
    "Request a home valuation near Heartland Cottages with Dr. Jan Duffy — automated estimate plus comp-driven review for Tule Springs and North Las Vegas sellers.",
  keywords: [...heartlandSite.keywords],
});

export default function HomeValuationPage() {
  const title =
    "Sell or check home value near Heartland Cottages with Dr. Jan Duffy";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/home-valuation",
          name: title,
          description: String(metadata.description),
        })}
        id="valuation-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Home Valuation", path: "/home-valuation" },
        ])}
        id="valuation-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle="Thinking about selling a resale home near Tule Springs, or comparing a future Heartland Cottages exit? Start with an estimate, then ask Dr. Jan Duffy for comps tied to the same corridor buyers search today."
        photo={photos.sellers}
      />

      <HeartlandListingsBand
        heading="See what buyers near Heartland are browsing"
        intro="Valuation context improves when you see active listings beside sold comps. Use the office feed, then request a consult for pricing strategy."
      />

      <section className="py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="luxury-eyebrow mb-4">Estimate</p>
          <h2 className="font-display text-display-md text-ink mb-4">
            Start with RealScout home value, then verify with comps
          </h2>
          <p className="text-stone text-lg leading-relaxed mb-8">
            Automated estimates are a starting point only. Dr. Jan Duffy
            prepares listing pricing from MLS comps and property condition — ask
            for current market timing before you list near Heartland Cottages.
          </p>
          <RealScoutEmbed widget="home-value" className="min-h-[420px]" />
          <h3 className="font-display text-2xl text-ink mt-10 mb-3">
            When a valuation supports a Heartland purchase
          </h3>
          <p className="text-stone text-lg leading-relaxed">
            Sellers often fund a Heartland Cottages down payment from a current
            home. A same-agent valuation plus buyer consultation keeps both
            sides of the move on one timeline.
          </p>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Discuss selling or a move into Heartland"
        intro="Book a market strategy call for a quick read, or a buyer consultation if your sale needs to fund a Heartland Cottages purchase."
        inlineEvent="marketStrategy"
        popupEvent="buyerConsultation"
      />
    </main>
  );
}
