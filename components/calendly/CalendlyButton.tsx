"use client";

import Script from "next/script";
import "./types";

interface CalendlyButtonProps {
  url?: string;
  text?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function CalendlyButton({
  url = "https://calendly.com/drjanduffy/showing",
  text = "Schedule time with me",
  className = "btn-luxury-primary",
  children,
}: CalendlyButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (!window.Calendly) {
      return;
    }
    e.preventDefault();
    window.Calendly.initPopupWidget({ url });
  };

  return (
    <>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
      <a href={url} onClick={handleClick} className={className}>
        {children || text}
      </a>
    </>
  );
}
