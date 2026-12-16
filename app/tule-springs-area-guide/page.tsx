import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
import SisterLinks from "@/components/heartland/SisterLinks";
import { gitBackupUrl, photos } from "@/lib/media";

export const metadata: Metadata = pageMetadata({
  path: "/tule-springs-area-guide",
  title: `Tule Springs Area Guide | Heartland Cottages | Dr. Jan Duffy`,
  description:
    "Tule Springs area guide for Heartland Cottages buyers — parks, open space, and commute anchors with Dr. Jan Duffy’s home-search support.",
  keywords: [...heartlandSite.keywords],
});

export default function TuleSpringsAreaGuidePage() {
  const title =
    "Tule Springs area guide for Heartland Cottages buyers";
  return (
    <main id="main-content">
      <SchemaScript
        schema={generateHeartlandWebPageSchema({
          path: "/tule-springs-area-guide",
          name: title,
          description: String(metadata.description),
        })}
        id="area-webpage"
      />
      <SchemaScript
        schema={generateHeartlandBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Tule Springs Area", path: "/tule-springs-area-guide" },
        ])}
        id="area-breadcrumb"
      />

      <HeartlandPageHero
        title={title}
        subtitle="Heartland Cottages sits in the Tule Springs corridor of North Las Vegas — desert open space to the north and west, with ties to US-95 and the 215 Beltway. Dr. Jan Duffy helps you match commute and lifestyle notes to the right plan and lot."
        photo={photos.aliante}
      />

      <HeartlandListingsBand
        heading="Homes for sale across the Tule Springs corridor"
        intro="Explore MLS inventory near Heartland Cottages while you learn the parks and commute anchors that shape daily life here."
      />

      <section className="py-16 md:py-24 bg-bone">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
            <div>
              <p className="luxury-eyebrow mb-4">Open space</p>
              <h2 className="font-display text-display-md text-ink mb-4">
                Parks & open space near Heartland Cottages
              </h2>
              <ul className="space-y-4 text-stone text-lg leading-relaxed">
                <li>
                  <h3 className="font-display text-xl text-ink mb-1">
                    Tule Springs Fossil Beds National Monument
                  </h3>
                  Federal open space and trails north of the developed corridor.
                </li>
                <li>
                  <h3 className="font-display text-xl text-ink mb-1">
                    Floyd Lamb Park at Tule Springs
                  </h3>
                  Historic ranch, ponds, and picnic areas off Durango Drive (City
                  of Las Vegas).
                </li>
                <li>
                  <h3 className="font-display text-xl text-ink mb-1">
                    Aliante Nature Discovery Park
                  </h3>
                  Regional park with walking paths and play areas a short drive
                  south on Aliante Parkway.
                </li>
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
              <Image
                src={gitBackupUrl(photos.centennial.src)}
                alt={photos.centennial.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft lg:order-1">
              <Image
                src={gitBackupUrl(photos.market.src)}
                alt={photos.market.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="lg:order-2">
              <p className="luxury-eyebrow mb-4">Access</p>
              <h2 className="font-display text-display-md text-ink mb-4">
                Commute anchors for Heartland buyers
              </h2>
              <ul className="space-y-4 text-stone text-lg leading-relaxed">
                <li>
                  <h3 className="font-display text-xl text-ink mb-1">
                    US-95 south
                  </h3>
                  Toward downtown Las Vegas and the medical district. Times vary
                  by hour — verify the week you move.
                </li>
                <li>
                  <h3 className="font-display text-xl text-ink mb-1">
                    CC 215 Beltway
                  </h3>
                  East toward Henderson or west toward Summerlin connections.
                </li>
                <li>
                  <h3 className="font-display text-xl text-ink mb-1">
                    Nellis AFB &amp; Craig Road corridor
                  </h3>
                  Common employment anchors for north-valley buyers (confirm gate
                  times separately).
                </li>
              </ul>
              <p className="mt-8">
                <Link
                  href="/contact"
                  className="btn-luxury-primary inline-flex"
                >
                  Request a tour plan
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Plan a Heartland tour around your commute"
        intro="Book a showing to walk models after rush hour, or a strategy call to talk lot orientation and drive times before you visit."
        inlineEvent="showing"
        popupEvent="marketStrategy"
      />

      <SisterLinks />
    </main>
  );
}
