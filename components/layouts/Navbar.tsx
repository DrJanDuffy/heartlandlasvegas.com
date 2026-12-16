"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { nap } from "@/lib/contact";
import { navLinks } from "@/lib/heartland-site";
import CtaButtons from "@/components/heartland/CtaButtons";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const primaryLinks = navLinks.slice(0, 6);
  const moreLinks = navLinks.slice(6);
  const solidNav = !isHome || isScrolled || isMobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,border-color] duration-300 ${
        solidNav
          ? "bg-ink/95 backdrop-blur-md border-b border-white/10 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex flex-col min-w-0 text-bone">
            <span className="font-display text-xl md:text-2xl tracking-wide leading-tight truncate">
              {nap.shortName}
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.22em] text-champagne-light/90 truncate">
              Heartland Cottages · {nap.license}
            </span>
          </Link>

          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="Main"
          >
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-bone/80 hover:text-champagne-light px-2 py-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="relative">
              <button
                type="button"
                className="inline-flex items-center text-sm font-medium text-bone/80 hover:text-champagne-light px-2 py-2"
                aria-expanded={isMoreOpen}
                onClick={() => setIsMoreOpen((open) => !open)}
              >
                More
                <ChevronDown className="ml-1 h-4 w-4" aria-hidden="true" />
              </button>
              {isMoreOpen ? (
                <div className="absolute right-0 mt-1 w-56 border border-white/10 bg-ink-soft py-2 z-50 shadow-2xl">
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-bone/80 hover:bg-white/5 hover:text-champagne-light"
                      onClick={() => setIsMoreOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="hidden lg:block shrink-0">
            <Link
              href="/contact"
              className="btn-luxury-primary !min-h-[40px] !py-2 !px-5 text-xs tracking-[0.12em] uppercase"
            >
              Contact
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-bone"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="lg:hidden border-t border-white/10 bg-ink max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 px-2 text-bone font-medium border-b border-white/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <CtaButtons variant="onDark" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
