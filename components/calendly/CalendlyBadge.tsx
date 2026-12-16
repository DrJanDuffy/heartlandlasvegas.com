"use client";

import { useEffect } from "react";
import "./types";

interface CalendlyBadgeProps {
  url?: string;
  text?: string;
  color?: string;
  textColor?: string;
  branding?: boolean;
}

/**
 * Desktop-only floating Calendly badge.
 * Hidden below md so it does not cover MobileStickyCTA.
 * Relies on the global Calendly script in root layout.
 */
export default function CalendlyBadge({
  url = "https://calendly.com/drjanduffy/showing",
  text = "Schedule time with me",
  color = "#b8956c",
  textColor = "#0e0d0c",
  branding = false,
}: CalendlyBadgeProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let attempts = 0;
    let timer: number | undefined;
    let mql: MediaQueryList | undefined;

    const initBadge = () => {
      if (cancelled || !window.Calendly) return false;
      if (document.querySelector(".calendly-badge-widget")) return true;
      window.Calendly.initBadgeWidget({
        url,
        text,
        color,
        textColor,
        branding,
      });
      return true;
    };

    const startPolling = () => {
      if (timer) return;
      if (initBadge()) return;
      timer = window.setInterval(() => {
        attempts += 1;
        if (initBadge() || attempts > 50) {
          if (timer) window.clearInterval(timer);
          timer = undefined;
        }
      }, 200);
    };

    const maybeInit = () => {
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      if (!desktop) return;
      startPolling();
    };

    mql = window.matchMedia("(min-width: 768px)");
    maybeInit();
    const onChange = () => maybeInit();
    mql.addEventListener("change", onChange);

    return () => {
      cancelled = true;
      if (timer) window.clearInterval(timer);
      mql?.removeEventListener("change", onChange);
    };
  }, [url, text, color, textColor, branding]);

  return null;
}
