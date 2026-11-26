"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const GA_MEASUREMENT_ID = "G-ZFP6DZ95DZ";
const ADSENSE_CLIENT_ID = "ca-pub-7108058714581778";

const ALLOWED_EXACT_ROUTES = new Set([
  "/",
  "/about-us",
  "/blog",
  "/compare",
  "/contact-us",
  "/drc-01c-notice",
  "/free-tools",
  "/gst-due-date-calendar",
  "/gst-late-fee-calculator",
  "/gst-reconciliation-software",
  "/gstr-2b-reconciliation",
  "/integrations",
  "/invoice-generator",
  "/pricing",
  "/privacy-policy",
  "/terms-of-service",
]);

const ALLOWED_PREFIX_ROUTES = [
  "/blog/",
  "/compare/",
  "/free-tools/",
  "/integrations/",
  "/reports/",
];

function isPublicAdEligiblePath(pathname: string | null): boolean {
  if (!pathname) return false;
  if (ALLOWED_EXACT_ROUTES.has(pathname)) return true;
  return ALLOWED_PREFIX_ROUTES.some((prefix) => pathname.startsWith(prefix));
}

function applyConsentPreferences() {
  if (typeof window === "undefined") return;
  const consent = localStorage.getItem("cookie-consent");
  const isDeclined = consent === "declined";

  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] =
    isDeclined;

  const adsbygoogle = ((window as unknown as { adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number } }).adsbygoogle ||=
    []) as unknown[] & { requestNonPersonalizedAds?: number };
  adsbygoogle.requestNonPersonalizedAds = isDeclined ? 1 : 0;
}

export default function AdSenseScript() {
  const pathname = usePathname();
  const shouldLoadAdSense = isPublicAdEligiblePath(pathname);

  useEffect(() => {
    applyConsentPreferences();
    window.addEventListener("taxsolver-consent-updated", applyConsentPreferences);
    return () => {
      window.removeEventListener("taxsolver-consent-updated", applyConsentPreferences);
    };
  }, []);

  if (!shouldLoadAdSense) {
    return null;
  }

  return (
    <Script
      id="adsense-script"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      crossOrigin="anonymous"
    />
  );
}
