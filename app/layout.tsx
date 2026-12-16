import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import SkipLink from "@/components/shared/SkipLink";
import SchemaScript from "@/components/SchemaScript";
import MobileStickyCTA from "@/components/layouts/MobileStickyCTA";
import InnerPageChrome from "@/components/layouts/InnerPageChrome";
import CalendlyBadge from "@/components/calendly/CalendlyBadge";
import { absoluteUrl } from "@/lib/seo";
import { photos } from "@/lib/media";
import { nap, realscout, resolveSiteUrl } from "@/lib/contact";
import { calendlyEvents } from "@/lib/calendly-config";
import { heartlandSite } from "@/lib/heartland-site";
import {
  generateHeartlandLocalBusinessSchema,
  generateHeartlandPersonSchema,
  generateHeartlandWebSiteSchema,
} from "@/lib/heartland-schema";
import { Analytics } from "@vercel/analytics/react";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const domain = (await headers()).get("x-domain") || "";
  const pathname = (await headers()).get("x-pathname") || "/";
  const siteUrl = resolveSiteUrl(domain);
  const canonical = absoluteUrl(pathname, domain);
  return {
    metadataBase: new URL(siteUrl),
    title: heartlandSite.title,
    description: heartlandSite.metaDescription,
    keywords: [...heartlandSite.keywords],
    authors: [{ name: nap.shortName }],
    creator: nap.shortName,
    robots: { index: true, follow: true },
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      locale: "en_US",
      siteName: "Heartland Cottages at Tule Springs",
      title: heartlandSite.title,
      description: heartlandSite.metaDescription,
      images: [
        {
          url: absoluteUrl(photos.homeHero.src, domain),
          alt: photos.homeHero.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: heartlandSite.title,
      description: heartlandSite.metaDescription,
      images: [absoluteUrl(photos.homeHero.src, domain)],
    },
  };
}

const siteSchemas = [
  generateHeartlandLocalBusinessSchema(),
  generateHeartlandPersonSchema(),
  generateHeartlandWebSiteSchema(),
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        <link rel="preconnect" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://www.realscout.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link
          rel="stylesheet"
          href="https://assets.calendly.com/assets/external/widget.css"
        />
      </head>
      <body className="font-sans bg-bone text-ink antialiased pb-16 md:pb-0">
        <SkipLink />
        {siteSchemas.map((schema, index) => (
          <SchemaScript
            key={index}
            schema={schema}
            id={`site-schema-${index}`}
          />
        ))}
        <Navbar />
        <InnerPageChrome>{children}</InnerPageChrome>
        <Footer />
        <MobileStickyCTA />
        <CalendlyBadge
          url={calendlyEvents.showing.url}
          text="Schedule a Heartland showing"
          color="#b8956c"
          textColor="#0e0d0c"
          branding={false}
        />
        <Analytics />
        <Script
          src={realscout.scriptSrc}
          type="module"
          strategy="afterInteractive"
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
        <Script
          id="fub-widget-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`,
          }}
        />
      </body>
    </html>
  );
}
