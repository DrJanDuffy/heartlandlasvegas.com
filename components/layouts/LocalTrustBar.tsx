import { Phone, Navigation, Clock } from "lucide-react";
import Link from "next/link";
import { ctaPhone, nap, hoursSummary, maps } from "@/lib/contact";

export default function LocalTrustBar() {
  return (
    <div className="hidden md:block bg-ink text-bone/80 text-xs border-t border-white/10">
      <div className="container mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="min-w-0 truncate">
          <span className="font-semibold text-bone">{nap.shortName}</span>
          <span className="text-stone-light"> · {nap.brokerage} · </span>
          <span>{nap.fullAddress}</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 shrink-0">
          <span className="inline-flex items-center text-bone/70">
            <Clock className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
            {hoursSummary}
          </span>
          {ctaPhone ? (
            <a
              href={ctaPhone.href}
              className="inline-flex items-center font-semibold text-bone hover:text-champagne-light"
            >
              <Phone className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Call {ctaPhone.display}
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center font-semibold text-bone hover:text-champagne-light"
            >
              Contact form
            </Link>
          )}
          <a
            href={maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center hover:text-champagne-light"
          >
            <Navigation className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
            Directions
          </a>
        </div>
      </div>
    </div>
  );
}
