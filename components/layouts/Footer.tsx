import Link from "next/link";
import {
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Navigation,
} from "lucide-react";
import {
  nap,
  businessHours,
  maps,
  socialProfiles,
  SITE_URL,
  ctaPhone,
} from "@/lib/contact";
import { navLinks } from "@/lib/heartland-site";
import MlsDisclaimer from "@/components/shared/MlsDisclaimer";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-bone">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <h2 className="font-display text-2xl mb-3 tracking-wide">
              {nap.shortName}
            </h2>
            <div className="luxury-rule mb-5" aria-hidden="true" />
            <p className="text-bone/65 mb-4 text-sm leading-relaxed">
              Independent buyer guidance for D.R. Horton Heartland Cottages at
              Tule Springs and North Las Vegas resale search. License{" "}
              {nap.license}.
            </p>
            <address className="not-italic text-bone/65 text-sm mb-4 leading-relaxed">
              {nap.street}
              <br />
              {nap.city}, {nap.state} {nap.zip}
            </address>
            <p className="text-stone-light text-xs tracking-wide">
              {nap.brokerage}
            </p>
          </div>

          <div>
            <h3 className="luxury-eyebrow mb-5 text-champagne-light">
              Site map
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-bone/70 hover:text-champagne-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="luxury-eyebrow mb-5 text-champagne-light">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-bone/70">
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center hover:text-champagne-light transition-colors"
                >
                  <Mail className="h-4 w-4 mr-2 shrink-0" aria-hidden="true" />
                  Contact form
                </Link>
              </li>
              <li>
                <a
                  href={maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center hover:text-champagne-light transition-colors"
                >
                  <Navigation
                    className="h-4 w-4 mr-2 shrink-0"
                    aria-hidden="true"
                  />
                  Directions to office
                </a>
              </li>
              <li className="flex items-start">
                <MapPin
                  className="h-4 w-4 mr-2 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{nap.fullAddress}</span>
              </li>
              {ctaPhone ? (
                <li>
                  <a
                    href={`tel:${ctaPhone.tel}`}
                    className="hover:text-champagne-light transition-colors"
                  >
                    {ctaPhone.display}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h3 className="luxury-eyebrow mb-5 text-champagne-light">Hours</h3>
            <ul className="space-y-2 text-sm text-bone/70 mb-6">
              {businessHours.map((row) => (
                <li key={row.day} className="flex justify-between gap-4">
                  <span>{row.day}</span>
                  <span className="text-stone-light">{row.label}</span>
                </li>
              ))}
            </ul>
            <div className="flex space-x-2">
              <a
                href={socialProfiles.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bone/50 hover:text-champagne-light p-2 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={socialProfiles.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bone/50 hover:text-champagne-light p-2 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={socialProfiles.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bone/50 hover:text-champagne-light p-2 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={socialProfiles.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bone/50 hover:text-champagne-light p-2 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <MlsDisclaimer className="mt-12 text-bone/45 border-t border-white/10 pt-8" />

        <div className="mt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs text-bone/40 tracking-wide">
          <p>
            © {currentYear} {nap.shortName}. {nap.brokerage}. All rights
            reserved.
          </p>
          <p>
            <Link
              href="/security-policy"
              className="hover:text-champagne-light transition-colors"
            >
              Privacy & security
            </Link>
            {" · "}
            <a
              href={`${SITE_URL}/llms.txt`}
              className="hover:text-champagne-light transition-colors"
            >
              llms.txt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
