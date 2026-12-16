import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import {
  ccsdLocatorUrl,
  drHortonListedSchools,
  heartlandSite,
} from "@/lib/heartland-site";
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
  path: "/schools",
  title: `Schools Near Heartland Cottages | CCSD | Dr. Jan Duffy`,
  description:
    "CCSD campuses D.R. Horton lists for Heartland Cottages at Tule Springs — verify assignment by address with Dr. Jan Duffy while you search homes.",
  keywords: [...heartlandSite.keywords],
});

export default function SchoolsPage() {
  const title =
    "Schools near Heartland Cottages — verify by address with Dr. Jan Duffy";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/schools",
          name: title,
          description: String(metadata.description),
        })}
        id="schools-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Schools", path: "/schools" },
        ])}
        id="schools-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle="School assignment in Clark County follows the street address, not the marketing name of the subdivision. Confirm your Heartland Cottages lot before you write an offer — Dr. Jan Duffy helps you run the locator on the exact address."
        photo={photos.centennial}
      />

      <HeartlandListingsBand
        heading="Homes near Heartland while you check campuses"
        intro="Different lots can map to different campuses as North Las Vegas builds out. Pair the CCSD check with live MLS homes near Heartland Cottages."
      />

      <section className="py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <p className="luxury-eyebrow mb-4">CCSD listing</p>
              <h2 className="font-display text-display-md text-ink mb-4">
                Campuses D.R. Horton lists for Heartland Cottages
              </h2>
              <p className="text-stone text-lg leading-relaxed mb-8">
                These names come from builder materials. Boundaries can change —
                always verify with the CCSD School Information Locator.
              </p>
              <ul className="space-y-4 mb-8">
                {drHortonListedSchools.map((school) => (
                  <li
                    key={school.name}
                    className="border border-ink/10 p-5 bg-white"
                  >
                    <h3 className="font-display text-xl text-ink mb-1">
                      {school.name}
                    </h3>
                    <p className="text-sm text-stone">
                      {school.type} · Grades {school.grades}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="text-ink leading-relaxed">
                Run your exact address through the{" "}
                <a
                  href={ccsdLocatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-champagne-dark font-semibold hover:text-ink"
                >
                  CCSD School Information Locator
                </a>{" "}
                (opens new tab).
              </p>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
              <Image
                src={gitBackupUrl(photos.aliante.src)}
                alt={photos.aliante.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Need help verifying a Heartland lot address?"
        intro="Book a 15-minute strategy call with the address ready, or a buyer consultation when campus assignment affects which plan and lot you choose."
        inlineEvent="marketStrategy"
        popupEvent="buyerConsultation"
      />
    </main>
  );
}
