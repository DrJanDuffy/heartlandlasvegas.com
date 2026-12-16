"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { realscout, nap } from "@/lib/contact";
import { gitBackupUrl, photos } from "@/lib/media";

const images = [
  {
    src: gitBackupUrl(photos.homeHero.src),
    alt: photos.homeHero.alt,
  },
  {
    src: gitBackupUrl(photos.luxuryPool.src),
    alt: photos.luxuryPool.alt,
  },
  {
    src: gitBackupUrl(photos.newConstruction.src),
    alt: photos.newConstruction.alt,
  },
];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(intervalId);
  }, [prefersReducedMotion]);

  return (
    <section
      className="relative w-full min-h-[100dvh] overflow-hidden bg-ink"
      aria-label="Home search"
    >
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={image.src}
            className={`absolute inset-0 ${
              prefersReducedMotion ? "" : "transition-opacity duration-1000"
            } ${index === currentImage ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/20"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      <div className="relative z-20 flex flex-col items-start justify-end md:justify-center min-h-[100dvh] px-4 md:px-12 lg:px-16 pt-28 pb-16">
        <p className="luxury-eyebrow mb-5 text-champagne-light animate-fade-in">
          {nap.shortName} · Berkshire Hathaway HomeServices
        </p>
        <h1 className="font-display text-display-xl font-medium text-bone mb-6 max-w-3xl animate-fade-up">
          Heartland Cottages at Tule Springs
        </h1>
        <p className="text-lg md:text-xl text-bone/80 mb-8 max-w-xl font-light leading-relaxed animate-fade-up">
          Independent buyer representation for D.R. Horton new construction and
          North Las Vegas resale search.
        </p>

        <div className="realscout-wrapper mb-4 justify-start !px-0 w-full max-w-xl">
          <div
            dangerouslySetInnerHTML={{
              __html: `<realscout-simple-search agent-encoded-id="${realscout.agentEncodedId}"></realscout-simple-search>`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
