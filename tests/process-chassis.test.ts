import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** Heartlandlasvegas.com — slim App Router; no legacy ProcessSteps chassis. */
const pages: { file: string; needles: string[]; banned: string[] }[] = [
  {
    file: "app/buyers/page.tsx",
    needles: ["HeartlandPageHero", "HeartlandListingsBand"],
    banned: [
      ">The Home Buying Process in Las Vegas<",
      "Get Pre-Approved for Financing",
      "match your lifestyle",
      "<ProcessSteps",
    ],
  },
  {
    file: "app/listings/page.tsx",
    needles: ["HeartlandListingsBand", "HeartlandScheduleBand"],
    banned: [
      ">How to Use This Live MLS Search<",
      "Get Pre-Approved for Financing",
      "<ProcessSteps",
    ],
  },
  {
    file: "app/contact/page.tsx",
    needles: ["HeartlandListingsBand", "CalendlyWidget"],
    banned: [
      ">Why Contact Berkshire Hathaway HomeServices?<",
      "Trusted Brand:",
      "<ProcessSteps",
    ],
  },
  {
    file: "app/new-construction/page.tsx",
    needles: ["HeartlandPageHero", "HeartlandListingsBand"],
    banned: ["<ProcessSteps"],
  },
  {
    file: "app/floor-plans/page.tsx",
    needles: ["HeartlandPageHero"],
    banned: ["<ProcessSteps"],
  },
];

describe("process chassis replacements", () => {
  it("uses Heartland layout bands instead of copied process-step interiors", () => {
    for (const page of pages) {
      const filePath = join(process.cwd(), page.file);
      if (!existsSync(filePath)) continue;
      const src = readFileSync(filePath, "utf8");
      for (const needle of page.needles) {
        expect(src).toContain(needle);
      }
      for (const banned of page.banned) {
        expect(src).not.toContain(banned);
      }
    }
  });
});
