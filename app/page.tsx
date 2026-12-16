import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { heartlandSite, floorPlans } from "@/lib/heartland-site";
import {
  generateHeartlandBreadcrumbSchema,
  generateHeartlandWebPageSchema,
} from "@/lib/heartland-schema";
import SchemaScript from "@/components/SchemaScript";
import CtaButtons from "@/components/heartland/CtaButtons";
import RealScoutEmbed from "@/components/heartland/RealScoutEmbed";
import HeartlandListingsBand from "@/components/heartland/HeartlandListingsBand";
import HeartlandScheduleBand from "@/components/heartland/HeartlandScheduleBand";
import SisterLinks from "@/components/heartland/SisterLinks";
import { gitBackupUrl, photos } from "@/lib/media";
import { nap } from "@/lib/contact";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: heartlandSite.title,
  description: heartlandSite.metaDescription,
  keywords: [...heartlandSite.keywords],
});

const planPhotos = [
  photos.luxuryPool,
  photos.newConstruction,
  photos.buyers,
] as const;

export default function HomePage() {
  const webpageSchema = generateHeartlandWebPageSchema({
    path: "/",
    name: heartlandSite.h1,
    description: heartlandSite.metaDescription,
  });
  const breadcrumbSchema = generateHeartlandBreadcrumbSchema([
    { name: "Home", path: "/" },
  ]);

  return (
    <main id="main-content">
      <SchemaScript schema={webpageSchema} id="home-webpage-schema" />
      <SchemaScript schema={breadcrumbSchema} id="home-breadcrumb-schema" />

      <section className="relative min-h-[100dvh] overflow-hidden bg-ink text-bone">
        <Image
          src={gitBackupUrl(photos.homeHero.src)}
          alt={photos.homeHero.alt}
          fill
          priority
          className="object-cover animate-slow-zoom motion-reduce:animate-none"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/25"
          aria-hidden="true"
        />
        <div className="relative z-10 flex min-h-[100dvh] flex-col justify-end px-4 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 lg:px-16">
          <div className="max-w-3xl animate-fade-up">
            <p className="luxury-eyebrow mb-5 text-champagne-light">
              {nap.shortName} · {nap.license}
            </p>
            <h1 className="font-display text-display-xl font-medium text-bone mb-6">
              {heartlandSite.h1}
            </h1>
            <p className="max-w-xl text-lg md:text-xl font-light text-bone/80 mb-10 leading-relaxed">
              {heartlandSite.heroSubheadline}
            </p>
            <div className="mb-8 max-w-xl">
              <RealScoutEmbed widget="simple-search" className="w-full" />
            </div>
            <CtaButtons />
          </div>
        </div>
      </section>

      <HeartlandListingsBand
        heading="Search homes near Heartland Cottages now"
        intro="Dr. Jan Duffy’s RealScout office listings for North Las Vegas and Tule Springs — use this MLS feed while you shortlist Heartland Cottages plans."
      />

      <section className="relative bg-bone py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="luxury-rule mx-auto mb-6" aria-hidden="true" />
            <p className="luxury-eyebrow mb-4">Cottages plans</p>
            <h2 className="font-display text-display-lg text-ink mb-5">
              Compare Heartland Cottages 1550, 1700, and 1865
            </h2>
            <p className="text-stone text-lg leading-relaxed">
              Heartland Cottages focuses on two-story Express Series® plans
              from about 1,550 to 1,865 sq. ft. Dr. Jan Duffy walks each layout
              with you so bedroom count, loft use, and garage orientation match
              how you live — not just what the brochure shows.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {floorPlans.map((plan, index) => {
              const photo = planPhotos[index] ?? photos.newConstruction;
              return (
                <article key={plan.slug} className="group flex h-full flex-col">
                  <div className="relative mb-5 aspect-[4/5] overflow-hidden bg-ink-soft">
                    <Image
                      src={gitBackupUrl(photo.src)}
                      alt={photo.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <p className="luxury-eyebrow mb-2">
                    {plan.sqFt.toLocaleString()} sq. ft.
                  </p>
                  <h3 className="font-display text-2xl text-ink mb-2 min-h-[3.5rem]">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-stone mb-4 flex-1">
                    {plan.beds} bed · {plan.baths} bath · approx.{" "}
                    {plan.sqFt.toLocaleString()} sq. ft.
                  </p>
                  <Link
                    href={`/floor-plans#plan-${plan.slug}`}
                    className="inline-flex items-center text-sm font-semibold tracking-wide text-champagne-dark hover:text-ink transition-colors mt-auto"
                  >
                    Plan details
                    <span className="ml-2" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Link href="/model-home-tours" className="btn-luxury-outline">
              Model home tour checklist
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-bone">
        <div className="grid lg:grid-cols-2 min-h-[70vh]">
          <div className="relative min-h-[320px] lg:min-h-full">
            <Image
              src={gitBackupUrl(photos.consultation.src)}
              alt={photos.consultation.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16">
            <p className="luxury-eyebrow mb-4 text-champagne-light">
              Buyer representation
            </p>
            <h2 className="font-display text-display-md text-bone mb-5">
              Why use Dr. Jan Duffy to find a Heartland home?
            </h2>
            <p className="text-bone/75 text-lg leading-relaxed mb-4 max-w-lg">
              Builder sales teams represent D.R. Horton. Dr. Jan Duffy registers
              you on the first visit so contract review, upgrade credits, and
              timeline checkpoints stay on your side of the table.
            </p>
            <p className="text-bone/75 text-lg leading-relaxed mb-8 max-w-lg">
              She also runs a parallel MLS search near Heartland Cottages so you
              can compare new construction against Tule Springs resale before
              you commit.
            </p>
            <div>
              <Link href="/new-construction" className="btn-luxury-primary">
                New-construction buyer process
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HeartlandScheduleBand
        heading="Book your Heartland home-search path"
        intro="Use all three scheduling options: a 15-minute market strategy call, a 30-minute buyer consultation, or an on-site showing with Dr. Jan Duffy."
        inlineEvent="buyerConsultation"
        popupEvent="showing"
      />

      <SisterLinks />
    </main>
  );
}
