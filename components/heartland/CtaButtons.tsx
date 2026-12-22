import Link from "next/link";
import { Mail } from "lucide-react";
import { ctaPhone, nap } from "@/lib/contact";
import { calendlyEvents } from "@/lib/calendly-config";
import CalendlyButton from "@/components/calendly/CalendlyButton";

type CtaButtonsProps = {
  variant?: "onDark" | "onLight";
  bookLabel?: string;
};

export default function CtaButtons({
  variant = "onDark",
  bookLabel = "Book a Showing",
}: CtaButtonsProps) {
  const isDark = variant === "onDark";
  const primaryClass = "btn-luxury-primary";
  const secondaryClass = isDark ? "btn-luxury-ghost" : "btn-luxury-outline";
  const napClass = isDark ? "text-bone/60" : "text-stone";

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-start">
        {ctaPhone ? (
          <a href={ctaPhone.href} className={primaryClass}>
            Call {ctaPhone.display}
          </a>
        ) : null}
        <Link href="/contact" className={primaryClass}>
          <Mail className="h-4 w-4 mr-2" aria-hidden="true" />
          Send a Message
        </Link>
        <CalendlyButton
          url={calendlyEvents.showing.url}
          text={bookLabel}
          className={secondaryClass}
        />
      </div>
      <p className={`mt-6 text-left text-xs tracking-wide ${napClass}`}>
        {nap.brokerage} · License {nap.license}
        {ctaPhone ? ` · Call ${ctaPhone.display}` : ""}
      </p>
    </div>
  );
}
