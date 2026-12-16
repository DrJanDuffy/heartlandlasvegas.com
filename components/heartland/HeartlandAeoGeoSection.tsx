import type { HeartlandPageSeoEntry } from "@/lib/heartland-page-seo";

type HeartlandAeoGeoSectionProps = {
  seo: HeartlandPageSeoEntry;
};

export default function HeartlandAeoGeoSection({
  seo,
}: HeartlandAeoGeoSectionProps) {
  const showFaqs = seo.aeoFaqs.length > 0;

  return (
    <section
      className="heartland-aeo border-t border-ink/10 bg-bone-warm py-14 md:py-16"
      aria-labelledby="heartland-aeo-geo-heading"
    >
      <div className="container mx-auto px-4 max-w-3xl">
        <p className="luxury-eyebrow mb-3">Local context</p>
        <h2
          id="heartland-aeo-geo-heading"
          className="font-display text-2xl md:text-3xl text-ink mb-4"
        >
          Heartland Cottages · North Las Vegas
        </h2>
        <p className="text-stone text-lg leading-relaxed mb-8">
          {seo.geoSummary}
        </p>

        {showFaqs ? (
          <>
            <h3 className="font-display text-xl text-ink mb-4">
              Quick answers
            </h3>
            <dl className="space-y-6">
              {seo.aeoFaqs.map((item) => (
                <div key={item.question}>
                  <dt className="font-medium text-ink text-lg mb-2">
                    {item.question}
                  </dt>
                  <dd className="text-stone leading-relaxed">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : null}
      </div>
    </section>
  );
}
