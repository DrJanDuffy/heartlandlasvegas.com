import Link from "next/link";
import { BreadcrumbSchema } from "@/components/SchemaScript";

export type Crumb = {
  name: string;
  href?: string;
};

export default function Breadcrumbs({
  items,
  variant = "onLight",
}: {
  items: Crumb[];
  variant?: "onLight" | "onDark";
}) {
  const isDark = variant === "onDark";
  return (
    <>
      <BreadcrumbSchema
        items={items.map((item) => ({
          name: item.name,
          url: item.href || "#",
        }))}
      />
      <nav
        aria-label="Breadcrumb"
        className={`text-xs tracking-wide mb-0 ${isDark ? "text-bone/55" : "text-stone"}`}
      >
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li
                key={`${item.name}-${index}`}
                className="flex items-center gap-1"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={isDark ? "text-bone/35" : "text-stone-light"}
                  >
                    /
                  </span>
                )}
                {isLast || !item.href ? (
                  <span
                    className={isDark ? "text-champagne-light" : "text-ink"}
                    aria-current="page"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={
                      isDark
                        ? "hover:text-champagne-light transition-colors"
                        : "hover:text-champagne-dark transition-colors"
                    }
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
