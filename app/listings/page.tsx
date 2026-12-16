import {
  getHeartlandPageSeo,
  heartlandPageMetadata,
} from "@/lib/heartland-page-seo";
import HeartlandPageSeoBundle from "@/components/heartland/HeartlandPageSeoBundle";
import HeartlandPageHero from "@/components/heartland/HeartlandPageHero";
import HeartlandListingsBand from "@/components/heartland/HeartlandListingsBand";
import HeartlandScheduleBand from "@/components/heartland/HeartlandScheduleBand";
import HeartlandContentSection from "@/components/heartland/HeartlandContentSection";
import { photos } from "@/lib/media";

export const metadata = heartlandPageMetadata("/listings");

const pageSeo = getHeartlandPageSeo("/listings");

export default function ListingsPage() {
  return (
    <main id="main-content">
      <HeartlandPageHero
        title={pageSeo.h1}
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

      <HeartlandPageSeoBundle path="/listings" />
    </main>
  );
}
