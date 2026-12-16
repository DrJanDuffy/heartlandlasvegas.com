import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/contact";
import { sitemapPaths } from "@/lib/heartland-site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...sitemapPaths, "/security-policy"];
  const lastModified = new Date();

  const priorityFor = (path: string): number => {
    if (path === "/") return 1;
    if (path === "/listings" || path === "/floor-plans") return 0.9;
    if (path === "/contact" || path === "/faq") return 0.85;
    if (path === "/security-policy") return 0.4;
    return 0.8;
  };

  return paths.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency:
      path === "/listings"
        ? ("daily" as const)
        : path === "/security-policy"
          ? ("yearly" as const)
          : ("weekly" as const),
    priority: priorityFor(path),
  }));
}
