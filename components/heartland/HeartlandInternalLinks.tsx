import Link from "next/link";
import {
  getHeartlandInternalLinks,
  heartlandPartnerLinks,
  type InternalLinkItem,
} from "@/lib/heartland-internal-links";
import type { HeartlandSeoPath } from "@/lib/heartland-page-seo";

type HeartlandInternalLinksProps = {
  path: HeartlandSeoPath;
  showPartnerLinks?: boolean;
};

function LinkList({
  items,
  external,
}: {
  items: readonly (InternalLinkItem & { external?: boolean })[];
  external?: boolean;
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.href}>
          {external || item.external ? (
            <a
              href={item.href}
              className="group block rounded-sm border border-ink/10 bg-bone px-4 py-3 hover:border-champagne transition-colors"
              rel="noopener noreferrer"
            >
              <span className="font-medium text-ink group-hover:text-champagne-dark">
                {item.label}
              </span>
              <span className="mt-1 block text-sm text-stone leading-relaxed">
                {item.blurb}
              </span>
            </a>
          ) : (
            <Link
              href={item.href}
              className="group block rounded-sm border border-ink/10 bg-bone px-4 py-3 hover:border-champagne transition-colors"
            >
              <span className="font-medium text-ink group-hover:text-champagne-dark">
                {item.label}
              </span>
              <span className="mt-1 block text-sm text-stone leading-relaxed">
                {item.blurb}
              </span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function HeartlandInternalLinks({
  path,
  showPartnerLinks = true,
}: HeartlandInternalLinksProps) {
  const internal = getHeartlandInternalLinks(path);

  return (
    <section
      className="heartland-section border-t border-ink/10 bg-bone py-14 md:py-16"
      aria-labelledby="heartland-internal-links-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-10">
          <p className="luxury-eyebrow mb-3">Explore next</p>
          <h2
            id="heartland-internal-links-heading"
            className="font-display text-display-md text-ink"
          >
            Related Heartland &amp; Tule Springs pages
          </h2>
          <p className="mt-3 text-stone text-lg leading-relaxed">
            Internal links help buyers (and search engines) move from plans to
            tours, MLS search, and buyer representation — the full path to find
            a home at Heartland Cottages in North Las Vegas.
          </p>
        </div>
        <div
          className={`grid gap-10 max-w-5xl mx-auto ${showPartnerLinks ? "lg:grid-cols-2" : "max-w-3xl"}`}
        >
          <div>
            <h3 className="font-display text-xl text-ink mb-4">On this site</h3>
            <LinkList items={internal} />
          </div>
          {showPartnerLinks ? (
            <div>
              <h3 className="font-display text-xl text-ink mb-4">
                Partner resources
              </h3>
              <p className="text-sm text-stone mb-4 leading-relaxed">
                Outbound links to sister Tule Springs sites and the builder
                community page support GEO context; they are not paid
                placements.
              </p>
              <LinkList items={[...heartlandPartnerLinks]} external />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
