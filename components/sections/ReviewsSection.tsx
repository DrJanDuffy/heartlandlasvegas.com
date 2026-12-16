"use client";

import { Star, Quote } from "lucide-react";
import Image from "next/image";
import { googleReviewsUrl as defaultGoogleReviewsUrl } from "@/lib/contact";

export interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  image?: string;
  date?: string;
}

export const defaultReviews: Review[] = [
  {
    id: 1,
    name: "Tom Sanders",
    location: "Las Vegas, NV",
    rating: 5,
    text: "Dr. Duffy made our home buying experience seamless. Her knowledge of the Las Vegas market is unmatched, and she guided us through every step with professionalism and care.",
    image: "/images/testimonials/client-01.jpg",
    date: "2025-11-15",
  },
  {
    id: 2,
    name: "Vitor Palmer",
    location: "Henderson, NV",
    rating: 5,
    text: "We couldn't be happier with our new home! The entire process was smooth, and Dr. Duffy's attention to detail and negotiation skills saved us thousands. Highly recommend!",
    image: "/images/testimonials/client-02.jpg",
    date: "2025-10-22",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    location: "Summerlin, NV",
    rating: 5,
    text: "As first-time homebuyers, we were nervous about the process. Dr. Duffy patiently explained everything and helped us find the perfect home in our budget. Thank you!",
    image: "/images/testimonials/client-03.jpg",
    date: "2025-09-08",
  },
];

interface ReviewsSectionProps {
  reviews?: Review[];
  title?: string;
  subtitle?: string;
  googleReviewsUrl?: string;
  className?: string;
  showHeading?: boolean;
}

export default function ReviewsSection({
  reviews = defaultReviews,
  title = "What Clients Say About Dr. Jan Duffy",
  subtitle = "Verified client feedback from Las Vegas, Henderson, and Summerlin transactions",
  googleReviewsUrl = defaultGoogleReviewsUrl,
  className = "",
  showHeading = true,
}: ReviewsSectionProps) {
  return (
    <section
      className={`py-16 md:py-24 bg-bone ${className}`}
      aria-labelledby={showHeading ? "reviews-heading" : undefined}
      aria-label={showHeading ? undefined : "Google reviews"}
    >
      <div className="container mx-auto px-4">
        {showHeading ? (
          <div className="text-center mb-12">
            <div className="luxury-rule mx-auto mb-6" aria-hidden="true" />
            <h2
              id="reviews-heading"
              className="font-display text-display-lg text-ink mb-4"
            >
              {title}
            </h2>
            <p className="text-lg text-stone max-w-3xl mx-auto">
              {subtitle}
            </p>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="border-t border-champagne/40 pt-6"
            >
              <div className="flex items-center mb-4">
                <div className="relative w-14 h-14 overflow-hidden mr-4 flex-shrink-0">
                  {review.image ? (
                    <Image
                      src={review.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  ) : (
                    <div className="w-full h-full bg-bone-warm flex items-center justify-center">
                      <span className="text-stone text-sm font-display text-xl">
                        {review.name[0]}
                      </span>
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl text-ink truncate">
                    {review.name}
                  </h3>
                  <p className="text-sm text-stone">{review.location}</p>
                </div>
              </div>

              <div
                className="flex items-center mb-4"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating
                        ? "text-champagne fill-champagne"
                        : "text-stone-light"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <div className="relative">
                <Quote
                  className="absolute -top-2 -left-2 h-7 w-7 text-champagne/25"
                  aria-hidden="true"
                />
                <p className="text-ink/80 relative z-10 pl-4 leading-relaxed">
                  {review.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-champagne-dark hover:text-ink font-semibold min-h-[44px] tracking-wide transition-colors"
          >
            View Google Reviews
            <Star
              className="h-4 w-4 fill-champagne text-champagne"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export function getReviewSchemaData(reviews: Review[]) {
  return reviews.map((review) => ({
    author: review.name,
    rating: review.rating,
    text: review.text,
    date: review.date,
  }));
}
