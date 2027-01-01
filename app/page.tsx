import type { Metadata } from "next";
import HeroSection from "@/components/landing/HeroSection";
import IntegrationsBar from "@/components/landing/IntegrationsBar";
import TimelineSection from "@/components/landing/TimelineSection";
import ComplianceStatsSection from "@/components/landing/ComplianceStatsSection";
import RiskCalculator from "@/components/landing/RiskCalculator";
import TargetAudienceSection from "@/components/landing/TargetAudienceSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CompetitorComparisonSection from "@/components/landing/CompetitorComparisonSection";
import SupplierMatrix from "@/components/landing/SupplierMatrix";
import PricingSection from "@/components/landing/PricingSection";
import LatestBlogsSection from "@/components/landing/LatestBlogsSection";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";
import FAQSection from "@/components/landing/FAQSection";
import { buildOgImage, DEFAULT_OG_IMAGE_URL } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "GSTR-2B Reconciliation Software for CA Firms | TaxSolver",
  description:
    "Automated GSTR-2B reconciliation software for Indian CA firms. Match purchase registers against GSTR-2B, detect ITC mismatches, follow up with suppliers, and prepare GSTR-3B schedules.",
  alternates: {
    canonical: "https://www.taxsolver.in",
  },
  openGraph: {
    title: "GSTR-2B Reconciliation Software for CA Firms | TaxSolver",
    description:
      "Automated GSTR-2B reconciliation software for CA firms. Match purchase registers against GSTR-2B, spot ITC mismatches, and prepare GSTR-3B schedules.",
    type: "website",
    url: "https://www.taxsolver.in",
    siteName: "TaxSolver",
    locale: "en_IN",
    images: [buildOgImage("GSTR-2B Reconciliation Software for CA Firms | TaxSolver")],
  },
  twitter: {
    card: "summary_large_image",
    title: "GSTR-2B Reconciliation Software for CA Firms | TaxSolver",
    description:
      "Automated GSTR-2B reconciliation software for Indian CA firms. Match purchase registers against GSTR-2B, detect ITC mismatches, and prepare GSTR-3B schedules.",
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default function Home() {
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TaxSolver",
    alternateName: "TaxSolver.in",
    url: "https://www.taxsolver.in",
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TaxSolver",
    operatingSystem: "Web",
    applicationCategory: "BusinessApplication",
    description:
      "GSTR-2B reconciliation software for CA firms in India to match purchase registers, audit ITC discrepancies, and reduce DRC-01C notice exposure.",
    url: "https://www.taxsolver.in",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: "1199",
      highPrice: "129999",
      offerCount: "4",
      url: "https://www.taxsolver.in/pricing",
    },
    featureList: [
      "Deterministic and fuzzy GSTR-2B vs Purchase Register matching",
      "Levenshtein normalization for invoice number delimiter variations",
      "Automated WhatsApp and Email supplier follow-up drafts",
      "DRC-01C notice risk and Section 50 penalty calculator",
      "Direct GSP Sandbox.co.in and MasterGST API integration",
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TaxSolver",
    url: "https://www.taxsolver.in",
    logo: "https://www.taxsolver.in/logo.png",
    description:
      "India's GST reconciliation and tax compliance platform for Chartered Accountants, corporate finance teams, and SMEs.",
    telephone: "+91-9310069214",
    email: "contact@taxsolver.in",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Badarpur",
      addressLocality: "New Delhi",
      postalCode: "110044",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-9310069214",
        contactType: "customer support",
        email: "contact@taxsolver.in",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: [
      "https://twitter.com/taxsolver_in",
      "https://www.linkedin.com/company/taxsolver",
    ],
    knowsAbout: [
      "GSTR-2B Reconciliation",
      "Input Tax Credit (ITC)",
      "DRC-01C Notice Compliance",
      "CGST Act Rule 88D",
      "Section 50 Interest Calculation",
      "Tally Prime GST Matching",
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200 selection:bg-primary selection:text-primary-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Main content sections */}
      <main className="flex-1">
        {/* Hero Section + Interactive Recon Sandbox Demo */}
        <HeroSection />

        <IntegrationsBar />

        {/* Timeline section comparing VLOOKUP timeline with Autopilot */}
        <TimelineSection />

        {/* <ComplianceStatsSection /> */}

        {/* DRC-01C Penalty and Notice Risk Diagnostic Calculator */}
        <RiskCalculator />

        <TargetAudienceSection />

        <TestimonialsSection />

        <CompetitorComparisonSection />

        {/* Supplier Filing Compliance Matrix and Search Ledger */}
        {/* <SupplierMatrix /> */}

        {/* Pricing Plans and CA Firm ROI Calculations */}
        <PricingSection />

        {/* CA-Assisted Compliance & Registration Services */}
        <RelatedServicesSection
          title="CA-Assisted GST, Tax & Business Registration Services"
          subtitle="Beyond automated GSTR-2B reconciliation, get expert support for GST registration, return filing, DRC-01C notice replies, ITR/TDS filings, company incorporation, and monthly bookkeeping."
          serviceKeys={[
            "gst/registration",
            "gst/return-filing",
            "gst/notice-reply",
            "gst/refund",
            "income-tax/itr-filing",
            "income-tax/tds-return",
            "business-registration/private-limited",
            "accounting/bookkeeping",
          ]}
        />

        {/* Latest Blog Posts */}
        <LatestBlogsSection />

        {/* Frequently Asked Compliance & Technical Questions */}
        <FAQSection />
      </main>
    </div>
  );
}
