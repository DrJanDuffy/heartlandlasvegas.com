import Breadcrumbs, { type Crumb } from "@/components/shared/Breadcrumbs";

const SEGMENT_LABELS: Record<string, string> = {
  listings: "Homes for Sale",
  buyers: "Buyer Guide",
  about: "About",
  contact: "Contact",
  faq: "FAQ",
  "home-valuation": "Sell / Home Value",
  "new-construction": "Your Agent & the Builder",
  "security-policy": "Security Policy",
  "floor-plans": "Cottages Floor Plans",
  "model-home-tours": "Model Tours",
  "tule-springs-area-guide": "Tule Springs Area",
  schools: "Schools",
};

function humanize(segment: string): string {
  const mapped = SEGMENT_LABELS[segment];
  if (mapped) return mapped;
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function crumbsFromPath(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);
  const items: Crumb[] = [{ name: "Home", href: "/" }];
  let acc = "";
  for (const segment of segments) {
    acc += `/${segment}`;
    items.push({ name: humanize(segment), href: acc });
  }
  return items;
}

/**
 * Solid ink strip under the fixed nav so breadcrumbs stay readable on
 * hero pages and on light error/404 views.
 */
export default function AutoBreadcrumbs({ pathname }: { pathname: string }) {
  if (!pathname || pathname === "/") return null;
  const items = crumbsFromPath(pathname);
  return (
    <div className="bg-ink border-b border-white/10 pt-20">
      <div className="container mx-auto px-4 py-2">
        <Breadcrumbs items={items} variant="onDark" />
      </div>
    </div>
  );
}
