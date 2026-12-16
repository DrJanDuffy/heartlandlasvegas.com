import { describe, expect, it } from "vitest";
import { heartlandInternalLinks } from "@/lib/heartland-internal-links";
import {
  heartlandPageSeo,
  type HeartlandSeoPath,
} from "@/lib/heartland-page-seo";
import { sitemapPaths } from "@/lib/heartland-site";

const allPaths: HeartlandSeoPath[] = [
  "/",
  ...sitemapPaths.filter((p): p is HeartlandSeoPath => p !== "/"),
  "/security-policy",
];

describe("heartland page SEO registry", () => {
  it("defines SEO, AEO, and GEO for every sitemap page", () => {
    for (const path of allPaths) {
      const entry = heartlandPageSeo[path];
      expect(entry, `missing seo for ${path}`).toBeDefined();
      expect(entry.title.length).toBeGreaterThan(10);
      expect(entry.description.length).toBeGreaterThan(50);
      expect(entry.description.length).toBeLessThanOrEqual(320);
      expect(entry.geoSummary).toMatch(
        /North Las Vegas|Las Vegas|Nevada|Tule Springs/i,
      );
      expect(entry.keywords.length).toBeGreaterThan(0);
    }
  });

  it("keeps FAQ AEO items on every buyer-facing page except full FAQ and policy", () => {
    for (const path of allPaths) {
      if (path === "/faq" || path === "/security-policy") continue;
      expect(heartlandPageSeo[path].aeoFaqs.length).toBeGreaterThan(0);
    }
  });

  it("provides hub internal links for every page", () => {
    for (const path of allPaths) {
      const links = heartlandInternalLinks[path];
      expect(links.length).toBeGreaterThanOrEqual(2);
      for (const link of links) {
        expect(link.href.startsWith("/")).toBe(true);
        expect(link.label.length).toBeGreaterThan(8);
      }
    }
  });
});
