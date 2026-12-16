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
import HeartlandContentSection from "@/components/heartland/HeartlandContentSection";
import { photos } from "@/lib/media";

export const metadata: Metadata = pageMetadata({
  path: "/listings",
  title: `Homes for Sale Near Heartland Cottages | Dr. Jan Duffy`,
  description:
    "Search MLS homes for sale near Heartland Cottages at Tule Springs with Dr. Jan Duffy — compare resale inventory while you tour D.R. Horton models.",
  keywords: [...heartlandSite.keywords],
});

export default function ListingsPage() {
  const title =
    "Homes for sale near Heartland Cottages — search with Dr. Jan Duffy";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/listings",
          name: title,
          description: String(metadata.description),
        })}
        id="listings-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Homes for Sale", path: "/listings" },
        ])}
        id="listings-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle="Live MLS inventory for North Las Vegas and the Tule Springs area. Builder inventory for new Cottages plans is separate — Dr. Jan Duffy helps you compare both paths to find the right home."
        photo={photos.homeHero}
      />

      <HeartlandListingsBand
        heading="RealScout office listings near Heartland"
        intro="Filter for-sale homes near Heartland Cottages. Save favorites and request a showing through Dr. Jan Duffy when a listing deserves a walk-through."
      />

      <HeartlandContentSection
        eyebrow="How to use this search"
        heading="Pair MLS results with Heartland Cottages plans"
        body={
          <>
            <p>
              Use this feed when a Cottages plan is close but a finished resale
              home fits timing or budget better. Dr. Jan Duffy can pull comps on
              the same street patterns buyers see inside the Heartland models.
            </p>
            <p>
              For active D.R. Horton availability, ask on a buyer consultation —
              builder releases change faster than static web copy.
            </p>
          </>
        }
        photo={photos.newConstruction}
        photoSide="left"
        tone="bone"
      />

      <HeartlandScheduleBand
        heading="Request a showing on a Heartland-area listing"
        intro="Book an on-site showing for MLS homes, or start with a 15-minute strategy call if you only need a read on inventory this week."
        inlineEvent="showing"
        popupEvent="marketStrategy"
      />
    </main>
  );
}
