import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";
import {
  ShieldCheck,
  Cpu,
  Layers,
  Clock,
  Lock,
  Search,
  ArrowRight,
  Database,
  Award,
  FileCheck2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About TaxSolver — GST Reconciliation & DPDP-Aligned Architecture",
  description:
    "Learn how TaxSolver helps Chartered Accountants, corporate finance teams, and SMEs automate GSTR-2B reconciliation with privacy-by-design and DPDP Act, 2023 alignment.",
  keywords: [
    "about TaxSolver",
    "GST reconciliation engine",
    "DPDP compliant GST software",
    "GSP tax compliance software",
    "Abhishek Madoliya",
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/about-us",
  },
  openGraph: {
    title: "About TaxSolver — GST Reconciliation Platform",
    description:
      "Privacy-by-design GSTR-2B reconciliation platform for Indian Chartered Accountants and finance teams.",
    type: "website",
    url: "https://www.taxsolver.in/about-us",
    images: ["/og-image.jpg"],
  },
};

export default function AboutUsPage() {
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About TaxSolver",
    description:
      "Learn about TaxSolver's mission, engineering architecture, DPDP Act alignment, and leadership team.",
    url: "https://www.taxsolver.in/about-us",
    mainEntity: {
      "@type": "Organization",
      name: "TaxSolver",
      url: "https://www.taxsolver.in",
      logo: "https://www.taxsolver.in/logo.png",
      founder: {
        "@type": "Person",
        name: "Abhishek Madoliya",
        jobTitle: "Founder & Lead Software Architect",
        email: "contact@taxsolver.in",
        knowsAbout: [
          "GST Compliance Systems",
          "GSTR-2B Ingestion Workflows",
          "Input Tax Credit Audit Tooling",
          "FinTech Architecture",
          "Section 50 CGST Act",
        ],
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Badarpur",
        addressLocality: "New Delhi",
        postalCode: "110044",
        addressCountry: "IN",
      },
      knowsAbout: [
        "GSTR-2B Reconciliation",
        "Rule 88D CGST Compliance",
        "DRC-01C Automated Reply",
        "Input Tax Credit Optimization",
      ],
    },
  };

  const stats = [
    {
      value: "3-Tier",
      label: "Matching pipeline",
      desc: "Exact key, normalized delimiter, and rounding tolerance checks.",
    },
    {
      value: "Zero DB",
      label: "Stateless free tool",
      desc: "Free tool uploads are matched in memory and discarded immediately.",
    },
    {
      value: "₹0",
      label: "Open GST utilities",
      desc: "Offline matcher, Due Date Calendar, Late Fee, and Invoice Generator.",
    },
    {
      value: "TLS + AES",
      label: "Encryption standard",
      desc: "TLS 1.2+ in transit and AES-256 encryption at rest for tokens.",
    },
  ];

  const capabilities = [
    {
      icon: Search,
      title: "Fuzzy matching engine",
      desc: "Handles invoice numbering prefixes, slash/delimiter variations, and minor round-off differences using deterministic and normalized scoring.",
    },
    {
      icon: Lock,
      title: "Stateless zero-retention matcher",
      desc: "Reconcile purchase registers against GSTR-2B JSON without database persistence. Files are processed in memory and immediately discarded.",
    },
    {
      icon: Database,
      title: "Licensed GSP core",
      desc: "Integrates through government-authorized GST Suvidha Providers (Sandbox.co.in and MasterGST) for OTP-authorized return fetching.",
    },
    {
      icon: Clock,
      title: "Supplier filing discipline",
      desc: "Group missing-in-2B invoices by vendor GSTIN to track recurring late filers and prepare early follow-up reminders.",
    },
    {
      icon: Layers,
      title: "Rule 88D risk diagnostics",
      desc: "Evaluate GSTR-3B vs GSTR-2B variance thresholds before filing to reduce automated DRC-01C notice exposure.",
    },
    {
      icon: ShieldCheck,
      title: "Audit-ready workpapers",
      desc: "Export itemized schedules grouped into exact matches, variances, missing invoices, and unclaimed ITC for review.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-150">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "About Us", url: "https://www.taxsolver.in/about-us" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />

      {/* Hero Section */}
      <section className="border-b border-border bg-surface-subtle ledger-grid-bg py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-brand-border bg-brand-soft text-xs font-medium text-brand mb-5">
              <Cpu className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>About TaxSolver</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium font-sans tracking-[-0.03em] text-foreground leading-[1.08] mb-5">
              Reconciling GST compliance with clarity and privacy by design
            </h1>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
              TaxSolver is a GSTR-2B reconciliation and statutory tax compliance
              platform built for Chartered Accountants, corporate finance teams,
              and growing businesses in India — engineered with transparent data
              handling aligned to the DPDP Act, 2023.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Stats */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="space-y-4">
            <p className="text-xs font-mono text-muted-foreground">
              Our mission
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
              Solving the complexity of GSTR-2B matching
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Under strict CGST rules, claiming Input Tax Credit (ITC) without
              clean reconciliation leads to automated DRC-01C notices, while
              missing supplier filings quietly lock up working capital.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              TaxSolver bridges that gap with a stateless, zero-database free
              reconciliation tool alongside a GSP-connected cloud workspace for
              firms managing multiple client GSTINs.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-border bg-card rounded-2xl p-5 shadow-[var(--shadow-xs)]"
              >
                <span className="text-2xl sm:text-3xl font-medium text-brand block font-mono ts-num">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-foreground block mt-1.5">
                  {stat.label}
                </span>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DPDP Act & Data Governance Section */}
      <section className="py-16 lg:py-20 bg-surface-subtle border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-brand-border bg-brand-soft text-xs font-medium text-brand mb-4">
              <FileCheck2 className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Data Governance &amp; DPDP Act, 2023</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
              Transparent stewardship of financial and personal data
            </h2>
            <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
              TaxSolver is designed around data minimization, clear purpose
              limitation, and user control in alignment with India&apos;s
              Digital Personal Data Protection Act, 2023.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2 shadow-[var(--shadow-xs)]">
              <h3 className="text-sm font-medium text-foreground">
                Purpose limitation &amp; zero selling
              </h3>
              <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed">
                Purchase registers, GSTR-2B JSONs, and supplier contact details
                are processed solely for reconciliation, reporting, and
                user-requested actions — never sold to data brokers.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2 shadow-[var(--shadow-xs)]">
              <h3 className="text-sm font-medium text-foreground">
                Data Principal rights
              </h3>
              <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed">
                Account holders can request access/export, correction, consent
                withdrawal, nomination, or erasure of their data through our
                Grievance Officer at{" "}
                <a
                  href="mailto:contact@taxsolver.in"
                  className="text-brand hover:underline underline-offset-4 font-mono"
                >
                  contact@taxsolver.in
                </a>
                .
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2 shadow-[var(--shadow-xs)]">
              <h3 className="text-sm font-medium text-foreground">
                Safeguards &amp; breach readiness
              </h3>
              <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed">
                Workspaces use TLS 1.2+ in transit, AES-256 encryption at rest,
                multi-tenant isolation, and incident notification procedures
                consistent with DPDP Act Section 8(6).
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1 text-brand hover:underline underline-offset-4"
            >
              <span>Read Privacy Policy &amp; DPDP Notice</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
            </Link>
            <Link
              href="/terms-of-service"
              className="inline-flex items-center gap-1 text-brand hover:underline underline-offset-4"
            >
              <span>Read Terms of Service</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial & Leadership Standards */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
            <Award className="h-3.5 w-3.5 stroke-[1.5] text-brand" />
            <span>Leadership &amp; editorial standards</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Built for transparent, statute-aligned GST workflows
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          <div className="border border-border bg-card rounded-2xl p-6 shadow-[var(--shadow-xs)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-brand-soft border border-brand-border flex items-center justify-center text-brand font-medium text-base shrink-0">
                  AM
                </div>
                <div>
                  <h3 className="text-base font-medium text-foreground">
                    Abhishek Madoliya
                  </h3>
                  <p className="text-xs text-brand font-medium">
                    Founder, Lead Architect &amp; Grievance Officer
                  </p>
                </div>
              </div>
              <p className="text-[13px] text-text-secondary leading-relaxed mb-5">
                Leads product architecture and compliance tooling at TaxSolver,
                including ERP purchase register parsers (Tally Prime, Zoho
                Books, Busy, Marg ERP, SAP), fuzzy invoice matching pipelines,
                and privacy governance.
              </p>
            </div>
            <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <a
                href="mailto:contact@taxsolver.in"
                className="font-mono hover:text-foreground transition-colors"
              >
                contact@taxsolver.in
              </a>
              <span>New Delhi, India</span>
            </div>
          </div>

          <div className="border border-border bg-card rounded-2xl p-6 shadow-[var(--shadow-xs)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-surface-subtle border border-border flex items-center justify-center text-foreground font-medium text-base shrink-0">
                  ST
                </div>
                <div>
                  <h3 className="text-base font-medium text-foreground">
                    Statutory verification policy
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    CGST Act, Rules &amp; CBIC notifications
                  </p>
                </div>
              </div>
              <p className="text-[13px] text-text-secondary leading-relaxed mb-5">
                Every statutory date table, Section 47 late-fee bracket, Section
                50(3) interest formula, and Rule 88D guide is cross-referenced
                against official CBIC notifications and GSTN schemas. Guides are
                educational and do not substitute formal CA or legal advice.
              </p>
            </div>
            <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <span>CBIC &amp; GSTN aligned</span>
              <span>Educational utility</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-16 lg:py-20 bg-surface-subtle border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
              Engineered for dependable accuracy
            </h2>
            <p className="text-sm sm:text-base text-text-secondary mt-2">
              Modular reconciliation tooling built for Indian GST workflows.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="space-y-3">
                  <div className="h-10 w-10 border border-border bg-card rounded-lg flex items-center justify-center text-brand shadow-[var(--shadow-xs)]">
                    <Icon className="h-4 w-4 stroke-[1.5]" />
                  </div>
                  <h3 className="text-base font-medium text-foreground">
                    {cap.title}
                  </h3>
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compliance & Registration Services */}
      <RelatedServicesSection
        title="Full-Stack Tax, Registration & Compliance Services"
        subtitle="Alongside our reconciliation software, TaxSolver supports Indian businesses with GST registration, return filing, income tax, incorporation, and accounting."
        serviceKeys={[
          "gst/registration",
          "gst/return-filing",
          "income-tax/itr-filing",
          "business-registration/private-limited",
        ]}
      />

      {/* Bottom CTA */}
      <section className="py-16 lg:py-20 max-w-5xl mx-auto px-4 sm:px-6 w-full">
        <div className="border border-border-strong bg-card rounded-2xl p-8 md:p-10 shadow-[var(--shadow-sm)]">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-xl sm:text-2xl font-medium text-foreground">
              Try the zero-retention matcher or talk to our team
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Test GSTR-2B reconciliation statelessly in memory without creating
              an account, or reach out with questions about CA firm workspaces
              and DPDP Act compliance.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/free-tools/offline-reconciliation"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <span>Open offline recon</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-border-strong bg-background hover:bg-muted px-5 text-sm font-medium transition-colors"
              >
                Contact support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
