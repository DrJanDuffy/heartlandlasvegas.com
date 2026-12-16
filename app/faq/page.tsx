import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { heartlandFaqs, heartlandSite } from "@/lib/heartland-site";
import {
  generateHeartlandBreadcrumbSchema,
  generateHeartlandFaqSchema,
  generateHeartlandWebPageSchema,
} from "@/lib/heartland-schema";
import SchemaScript from "@/components/SchemaScript";
import HeartlandPageHero from "@/components/heartland/HeartlandPageHero";
import HeartlandListingsBand from "@/components/heartland/HeartlandListingsBand";
import HeartlandScheduleBand from "@/components/heartland/HeartlandScheduleBand";
import { photos } from "@/lib/media";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: `Heartland Cottages FAQ | Dr. Jan Duffy`,
  description:
    "FAQ for finding a home at D.R. Horton Heartland Cottages — plans, model tours, schools, buyer representation, and nearby MLS search with Dr. Jan Duffy.",
  keywords: [...heartlandSite.keywords],
});

export default function FaqPage() {
  const title = "Heartland Cottages FAQ — answered by Dr. Jan Duffy’s desk";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandFaqSchema()}
        id="faq-schema"
      />
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/faq",
          name: title,
          description: String(metadata.description),
        })}
        id="faq-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
        id="faq-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle="Direct answers for buyers comparing Cottages plans at Tule Springs, registering representation, and searching nearby MLS homes with Dr. Jan Duffy."
        photo={photos.consultation}
      />

      <HeartlandListingsBand
        heading="Still comparing? Search live inventory"
        intro="Many FAQ answers end with “it depends on the lot and the week’s inventory.” Use the RealScout feed for current homes near Heartland Cottages."
      />

      <section className="py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="luxury-eyebrow mb-4">Answers</p>
          <h2 className="font-display text-display-md text-ink mb-10">
            Common questions about finding a home at Heartland
          </h2>
          <div className="space-y-10">
            {heartlandFaqs.map((item) => (
              <article key={item.question}>
                <h3 className="font-display text-2xl text-ink mb-3">
                  {item.question}
                </h3>
                <p className="text-stone text-lg leading-relaxed">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Didn’t see your Heartland question?"
        intro="Book a 15-minute market strategy call for a quick answer, or a buyer consultation when you are ready to plan tours and registration."
        inlineEvent="marketStrategy"
        popupEvent="buyerConsultation"
        tone="ink"
      />
    </main>
  );
}
