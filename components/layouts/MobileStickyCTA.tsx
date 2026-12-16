"use client";

import Link from "next/link";
import { Mail, Calendar } from "lucide-react";
import { calendly, ctaPhone } from "@/lib/contact";

export default function MobileStickyCTA() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-white/10 bg-ink/95 backdrop-blur-md px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="flex gap-2">
        <Link
          href="/contact"
          className="flex-1 inline-flex items-center justify-center min-h-[44px] bg-champagne text-ink font-semibold text-sm tracking-wide hover:bg-champagne-light transition-colors"
        >
          <Mail className="h-4 w-4 mr-2" aria-hidden="true" />
          Message
        </Link>
        <a
          href={calendly.showingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center min-h-[44px] border border-white/30 text-bone font-semibold text-sm tracking-wide hover:bg-white/5 transition-colors"
        >
          <Calendar className="h-4 w-4 mr-2" aria-hidden="true" />
          {ctaPhone ? "Call" : "Calendly"}
        </a>
      </div>
    </div>
  );
}
