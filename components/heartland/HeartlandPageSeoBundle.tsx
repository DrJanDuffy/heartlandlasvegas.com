import SchemaScript from "@/components/SchemaScript";
import HeartlandAeoGeoSection from "@/components/heartland/HeartlandAeoGeoSection";
import HeartlandInternalLinks from "@/components/heartland/HeartlandInternalLinks";
import { getHeartlandInternalLinks } from "@/lib/heartland-internal-links";
import {
  getHeartlandPageSeo,
  type HeartlandSeoPath,
} from "@/lib/heartland-page-seo";
import {
  generateHeartlandBreadcrumbSchema,
  generateHeartlandFaqSchemaFromItems,
  generateHeartlandWebPageSchema,
} from "@/lib/heartland-schema";

type HeartlandPageSeoBundleProps = {
  path: HeartlandSeoPath;
  /** Additional JSON-LD objects (ItemList, HowTo, Person, etc.). */
  extraSchemas?: Record<string, unknown>[];
  /** Set false on /faq when the full FAQ schema is already on the page. */
  includePageFaqSchema?: boolean;
  showAeoGeo?: boolean;
  showInternalLinks?: boolean;
  /** Hide partner outbound column when the page already shows SisterLinks. */
  showPartnerLinks?: boolean;
};

export default function HeartlandPageSeoBundle({
  path,
  extraSchemas = [],
  includePageFaqSchema = true,
  showAeoGeo = true,
  showInternalLinks = true,
  showPartnerLinks = true,
}: HeartlandPageSeoBundleProps) {
  const seo = getHeartlandPageSeo(path);
  const internal = getHeartlandInternalLinks(path);
  const webpage = generateHeartlandWebPageSchema({
    path: seo.path,
    name: seo.h1,
    description: seo.description,
    relatedPaths: internal.map((item) => item.href),
  });
  const breadcrumb = generateHeartlandBreadcrumbSchema([
    { name: "Home", path: "/" },
    ...(path === "/" ? [] : [{ name: seo.breadcrumbName, path: seo.path }]),
  ]);
  const pageFaq =
    includePageFaqSchema && seo.aeoFaqs.length > 0
      ? generateHeartlandFaqSchemaFromItems(seo.aeoFaqs, seo.path)
      : null;

  return (
    <>
      <SchemaScript schema={webpage} id={`${path}-webpage`} />
      <SchemaScript schema={breadcrumb} id={`${path}-breadcrumb`} />
      {pageFaq ? (
        <SchemaScript schema={pageFaq} id={`${path}-aeo-faq`} />
      ) : null}
      {extraSchemas.map((schema, index) => (
        <SchemaScript
          key={index}
          schema={schema}
          id={`${path}-extra-schema-${index}`}
        />
      ))}
      {showInternalLinks ? (
        <HeartlandInternalLinks
          path={path}
          showPartnerLinks={showPartnerLinks}
        />
      ) : null}
      {showAeoGeo ? <HeartlandAeoGeoSection seo={seo} /> : null}
    </>
  );
}
