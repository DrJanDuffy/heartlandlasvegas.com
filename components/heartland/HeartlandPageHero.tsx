import Image from "next/image";
import { gitBackupUrl, type SitePhoto } from "@/lib/media";
import { nap } from "@/lib/contact";

type HeartlandPageHeroProps = {
  title: string;
  subtitle: string;
  photo: SitePhoto;
  eyebrow?: string;
};

export default function HeartlandPageHero({
  title,
  subtitle,
  photo,
  eyebrow = `${nap.shortName} · Heartland Cottages`,
}: HeartlandPageHeroProps) {
  return (
    <section className="relative min-h-[62vh] md:min-h-[70vh] overflow-hidden bg-ink text-bone">
      <Image
        src={gitBackupUrl(photo.src)}
        alt={photo.alt}
        fill
        priority
        className="object-cover animate-slow-zoom motion-reduce:animate-none"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/25"
        aria-hidden="true"
      />
      <div className="relative z-10 flex min-h-[62vh] md:min-h-[70vh] flex-col justify-end px-4 pb-14 pt-28 md:px-10 lg:px-16">
        <div className="max-w-3xl animate-fade-up">
          <p className="luxury-eyebrow mb-4 text-champagne-light">{eyebrow}</p>
          <h1 className="font-display text-display-xl font-medium text-bone mb-5">
            {title}
          </h1>
          <p className="max-w-2xl text-lg md:text-xl font-light text-bone/80 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
