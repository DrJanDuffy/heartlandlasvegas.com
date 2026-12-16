import Image from "next/image";
import {
  getHeartlandPageSeo,
  heartlandPageMetadata,
} from "@/lib/heartland-page-seo";
import HeartlandPageSeoBundle from "@/components/heartland/HeartlandPageSeoBundle";
import HeartlandPageHero from "@/components/heartland/HeartlandPageHero";
import HeartlandListingsBand from "@/components/heartland/HeartlandListingsBand";
import HeartlandScheduleBand from "@/components/heartland/HeartlandScheduleBand";
import { gitBackupUrl, photos } from "@/lib/media";

export const metadata = heartlandPageMetadata("/new-construction");

const pageSeo = getHeartlandPageSeo("/new-construction");

const sections = [
  {
    heading: "Register on the first visit",
    body: "The guest registry at Heartland Cottages is not a casual sign-in. If you tour without your agent registered, you can limit or lose independent representation on that community.",
    photo: photos.newConstruction,
  },
  {
    heading: "Contract and option review",
    body: "Purchase agreements, change orders, and closing timelines are negotiable within builder rules. Dr. Jan Duffy flags deadlines, deposit structure, and upgrade pricing before you initial each page.",
    photo: photos.consultation,
  },
  {
    heading: "Same community, resale context",
    body: "When you later sell, MLS history and comparable resale in Tule Springs matter. Starting with an agent who tracks both builder and resale data keeps your exit strategy coherent.",
    photo: photos.sellers,
  },
];

export default function NewConstructionPage() {
  return (
    <main id="main-content">
      <HeartlandPageHero
        title={pageSeo.h1}
        subtitle="On-site sales counselors work for D.R. Horton. Dr. Jan Duffy works for you — same Heartland purchase, separate fiduciary lane, and a parallel MLS search when a resale home fits better."
        photo={photos.consultation}
      />

      <HeartlandListingsBand
        heading="Keep a resale search open while you buy new"
        intro="Independent representation means you can evaluate Heartland Cottages against live North Las Vegas listings without starting over with a different agent."
      />

      {sections.map((section, index) => (
        <section
          key={section.heading}
          className={`heartland-section py-16 md:py-20 ${index % 2 === 0 ? "bg-bone" : "bg-bone-warm"}`}
        >
          <div className="container mx-auto px-4">
            <div className="grid gap-10 lg:grid-cols-2 items-center">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
                  <Image
                    src={gitBackupUrl(section.photo.src)}
                    alt={section.photo.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <p className="luxury-eyebrow mb-4">Buyer protection</p>
                <h2 className="font-display text-display-md text-ink mb-4">
                  {section.heading}
                </h2>
                <p className="text-stone text-lg leading-relaxed">
                  {section.body}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="heartland-section py-16 bg-ink text-bone">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-display text-display-md mb-4">
            What does buyer representation cost on a Heartland purchase?
          </h2>
          <p className="text-bone/75 text-lg leading-relaxed">
            Buyer agent compensation typically flows through the transaction per
            MLS and builder cooperation rules — not a separate bill at closing
            in most new-home purchases. Ask for the current compensation
            disclosure for your specific Heartland Cottages contract.
          </p>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Start with a buyer consultation"
        intro="Book a 30-minute buyer consultation to plan registration, or schedule a showing when you are ready to walk the Heartland models."
        inlineEvent="buyerConsultation"
        popupEvent="showing"
      />

      <HeartlandPageSeoBundle path="/new-construction" />
    </main>
  );
}
