import RealScoutEmbed from "@/components/heartland/RealScoutEmbed";
import MlsDisclaimer from "@/components/shared/MlsDisclaimer";

type HeartlandListingsBandProps = {
  heading?: string;
  intro?: string;
};

export default function HeartlandListingsBand({
  heading = "Homes for sale near Heartland Cottages",
  intro = "Live MLS inventory for North Las Vegas and the Tule Springs corridor — search with Dr. Jan Duffy while you compare Heartland Cottages plans.",
}: HeartlandListingsBandProps) {
  return (
    <section
      className="heartland-section bg-bone-warm border-b border-ink/5 py-12 md:py-16"
      aria-labelledby="heartland-listings-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <div className="luxury-rule mx-auto mb-5" aria-hidden="true" />
          <p className="luxury-eyebrow mb-3">RealScout MLS</p>
          <h2
            id="heartland-listings-heading"
            className="font-display text-display-md text-ink mb-3"
          >
            {heading}
          </h2>
          <p className="text-stone text-base md:text-lg leading-relaxed">
            {intro}
          </p>
        </div>
        <RealScoutEmbed widget="listings" />
        <MlsDisclaimer className="mt-6 text-stone" />
      </div>
    </section>
  );
}
