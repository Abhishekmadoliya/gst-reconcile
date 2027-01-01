import type { Metadata } from "next";
import PricingClient from "./PricingClient";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { PRICING_FAQS } from "@/lib/pricing-plans";

export const metadata: Metadata = {
  title: "Pricing Plans for CA Firms | TaxSolver",
  description:
    "Transparent GST reconciliation software pricing starting with a 14-day free trial on Practitioner tier. Includes automated supplier chasing, GSP sync, and GSTR-3B draft.",
  alternates: {
    canonical: "https://www.taxsolver.in/pricing",
  },
  openGraph: {
    title: "Pricing Plans for CA Firms | TaxSolver",
    description:
      "Transparent GST reconciliation pricing with 14-day free trial on Practitioner tier. Compare Practitioner, Growth Desk, Corporate Shield, and Enterprise GSP.",
    type: "website",
    url: "https://www.taxsolver.in/pricing",
    images: ["/og-image.jpg"],
  },
};

export default function PricingPage() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "TaxSolver GSTR-2B Reconciliation Software",
    "description":
      "Enterprise-grade GSTR-2B automated reconciliation software for Indian Chartered Accountants and corporate finance teams.",
    "brand": {
      "@type": "Brand",
      "name": "TaxSolver",
    },
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "lowPrice": "9999",
      "highPrice": "129999",
      "offerCount": "4",
      "offers": [
        {
          "@type": "Offer",
          "name": "Practitioner Tier (Annual)",
          "price": "9999",
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
          "url": "https://www.taxsolver.in/pricing",
        },
        {
          "@type": "Offer",
          "name": "Growth Desk Tier (Annual)",
          "price": "24999",
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
          "url": "https://www.taxsolver.in/pricing",
        },
        {
          "@type": "Offer",
          "name": "Corporate Shield Tier (Annual)",
          "price": "59999",
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
          "url": "https://www.taxsolver.in/pricing",
        },
        {
          "@type": "Offer",
          "name": "Enterprise GSP Tier (Annual)",
          "price": "129999",
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
          "url": "https://www.taxsolver.in/pricing",
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": PRICING_FAQS.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a,
      },
    })),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Pricing", url: "https://www.taxsolver.in/pricing" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PricingClient />
    </>
  );
}
