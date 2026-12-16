import Image from "next/image";
import { slugifyHeading } from "@/lib/heartland-page-seo";
import { gitBackupUrl, type SitePhoto } from "@/lib/media";

type HeartlandContentSectionProps = {
  id?: string;
  eyebrow?: string;
  heading: string;
  headingLevel?: "h2" | "h3";
  body: React.ReactNode;
  photo?: SitePhoto;
  photoSide?: "left" | "right" | "top";
  children?: React.ReactNode;
  className?: string;
  tone?: "bone" | "ink" | "warm";
};

export default function HeartlandContentSection({
  id,
  eyebrow,
  heading,
  headingLevel = "h2",
  body,
  photo,
  photoSide = "right",
  children,
  className = "",
  tone = "bone",
}: HeartlandContentSectionProps) {
  const HeadingTag = headingLevel;
  const sectionDomId = id ?? `section-${slugifyHeading(heading)}`;
  const toneClass =
    tone === "ink"
      ? "bg-ink text-bone"
      : tone === "warm"
        ? "bg-bone-warm text-ink"
        : "bg-bone text-ink";
  const mutedClass = tone === "ink" ? "text-bone/75" : "text-stone";
  const headingClass =
    headingLevel === "h2"
      ? "font-display text-display-md mb-4"
      : "font-display text-2xl md:text-3xl mb-3";

  if (!photo) {
    return (
      <section
        id={sectionDomId}
        className={`heartland-section py-14 md:py-20 ${toneClass} ${className}`.trim()}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          {eyebrow ? (
            <p
              className={`luxury-eyebrow mb-4 ${tone === "ink" ? "text-champagne-light" : ""}`}
            >
              {eyebrow}
            </p>
          ) : null}
          <HeadingTag className={headingClass}>{heading}</HeadingTag>
          <div className={`${mutedClass} text-lg leading-relaxed space-y-4`}>
            {body}
          </div>
          {children}
        </div>
      </section>
    );
  }

  if (photoSide === "top") {
    return (
      <section
        id={sectionDomId}
        className={`heartland-section py-14 md:py-20 ${toneClass} ${className}`.trim()}
      >
        <div className="container mx-auto px-4">
          <div className="relative mb-8 aspect-[21/9] overflow-hidden bg-ink-soft">
            <Image
              src={gitBackupUrl(photo.src)}
              alt={photo.alt}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
          <div className="mx-auto max-w-3xl">
            {eyebrow ? (
              <p
                className={`luxury-eyebrow mb-4 ${tone === "ink" ? "text-champagne-light" : ""}`}
              >
                {eyebrow}
              </p>
            ) : null}
            <HeadingTag className={headingClass}>{heading}</HeadingTag>
            <div className={`${mutedClass} text-lg leading-relaxed space-y-4`}>
              {body}
            </div>
            {children}
          </div>
        </div>
      </section>
    );
  }

  const photoFirst = photoSide === "left";

  return (
    <section
      id={sectionDomId}
      className={`heartland-section py-14 md:py-20 ${toneClass} ${className}`.trim()}
    >
      <div className="container mx-auto px-4">
        <div
          className={`grid gap-10 lg:grid-cols-2 lg:gap-14 items-center ${photoFirst ? "" : ""}`}
        >
          <div className={photoFirst ? "lg:order-1" : "lg:order-2"}>
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
              <Image
                src={gitBackupUrl(photo.src)}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className={photoFirst ? "lg:order-2" : "lg:order-1"}>
            {eyebrow ? (
              <p
                className={`luxury-eyebrow mb-4 ${tone === "ink" ? "text-champagne-light" : ""}`}
              >
                {eyebrow}
              </p>
            ) : null}
            <HeadingTag className={headingClass}>{heading}</HeadingTag>
            <div className={`${mutedClass} text-lg leading-relaxed space-y-4`}>
              {body}
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
