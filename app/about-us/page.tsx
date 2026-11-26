import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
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
} from "lucide-react";

export const metadata: Metadata = {
  title: "About TaxSolver - Smart GST Reconciliation Platform & E-E-A-T Advisory",
  description: "Learn how TaxSolver helps Chartered Accountants, corporate finance teams, and SMEs automate GSTR-2B reconciliation, audit ITC discrepancies, and manage CGST compliance.",
  keywords: ["about TaxSolver", "GST reconciliation engine", "CA audit tool history", "GSP tax compliance software", "Abhishek Madoliya"],
  alternates: {
    canonical: "https://taxsolver.in/about-us",
  },
  openGraph: {
    title: "About TaxSolver - Smart GST Reconciliation Platform",
    description: "Learn how TaxSolver helps Chartered Accountants, corporate finance teams, and SMEs automate GSTR-2B reconciliation, audit ITC discrepancies, and manage CGST compliance.",
    type: "website",
    url: "https://taxsolver.in/about-us",
    images: ["/og-image.jpg"],
  }
};

export default function AboutUsPage() {
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About TaxSolver",
    "description": "Learn about TaxSolver's mission, engineering architecture, and leadership team dedicated to automating GST compliance for Indian businesses and CA firms.",
    "url": "https://taxsolver.in/about-us",
    "mainEntity": {
      "@type": "Organization",
      "name": "TaxSolver",
      "url": "https://taxsolver.in",
      "logo": "https://taxsolver.in/logo.png",
      "founder": {
        "@type": "Person",
        "name": "Abhishek Madoliya",
        "jobTitle": "Founder & Lead Software Architect",
        "email": "support@taxsolver.in",
        "knowsAbout": [
          "GST Compliance Systems",
          "GSTR-2B Ingestion Workflows",
          "Input Tax Credit Audit Tooling",
          "FinTech Architecture",
          "Section 50 CGST Act"
        ]
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Badarpur",
        "addressLocality": "New Delhi",
        "postalCode": "110044",
        "addressCountry": "IN"
      },
      "knowsAbout": [
        "GSTR-2B Reconciliation",
        "Rule 88D CGST Compliance",
        "DRC-01C Automated Reply",
        "Input Tax Credit Optimization"
      ]
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://taxsolver.in" },
          { name: "About Us", url: "https://taxsolver.in/about-us" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-card/30 to-background border-b border-border/50 py-20 md:py-28 text-left">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.06),transparent)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-bold uppercase tracking-wider text-primary mb-4">
              <Cpu className="h-3 w-3" />
              Our Core Technology
            </div>
            <h1 className="text-4xl md:text-6xl font-black font-sans tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground">
              Reconciling compliance with autopilot
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              TaxSolver is an enterprise-grade reconciliation and tax auditing utility built for Chartered Accountants, corporate tax teams, and growing businesses in India. We eliminate manual VLOOKUP errors, reduce repetitive reconciliation cycles, and help protect your Input Tax Credit (ITC) from mismatch exposure.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy & Mission Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-black font-sans tracking-tight">
              Solving the complexity of GSTR-2B matching
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              With the introduction of strict CGST rules, claiming Input Tax Credit (ITC) has become a compliance bottleneck. Claiming ITC on missing or incorrect supplier invoices leads to costly demand notices (like DRC-01C), while failing to reconcile registers results in unclaimed cash blockages.
            </p>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              TaxSolver was engineered to bridge this gap. By offering a stateless, zero-database free reconciliation utility alongside a full-featured GSP-connected cloud dashboard, we enable tax teams of any size to perform audits securely and easily.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-border bg-card/30 rounded-xl p-5 shadow-xs">
              <span className="text-2xl md:text-3xl font-black text-primary block">3-Tier</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mt-1">Matching Pipeline</span>
              <p className="text-[10px] text-muted-foreground mt-1 leading-normal">Runs exact key, fuzzy delimiter, and rounding tolerance checks cleanly.</p>
            </div>
            
            <div className="border border-border bg-card/30 rounded-xl p-5 shadow-xs">
              <span className="text-2xl md:text-3xl font-black text-emerald-500 block">Zero DB</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mt-1">Stateless Free Tool</span>
              <p className="text-[10px] text-muted-foreground mt-1 leading-normal">Free tool uploads are matched in volatile memory and immediately discarded.</p>
            </div>

            <div className="border border-border bg-card/30 rounded-xl p-5 shadow-xs">
              <span className="text-2xl md:text-3xl font-black text-primary block">₹0</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mt-1">Free Compliance Suite</span>
              <p className="text-[10px] text-muted-foreground mt-1 leading-normal">Open GSTR-2B matcher, Due Date Calendar, Late Fee, and Invoice Generator.</p>
            </div>

            <div className="border border-border bg-card/30 rounded-xl p-5 shadow-xs">
              <span className="text-2xl md:text-3xl font-black text-indigo-500 block">TLS + AES</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mt-1">Transport &amp; Storage</span>
              <p className="text-[10px] text-muted-foreground mt-1 leading-normal">HTTPS encryption in transit and AES-256 encryption for workspace credentials.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Editorial & Statutory Review Standards Section */}
      <section className="py-20 bg-card/40 border-t border-b border-border text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-bold uppercase tracking-wider text-primary mb-3">
              <Award className="h-3.5 w-3.5" />
              Editorial &amp; Engineering Standards
            </span>
            <h2 className="text-2xl md:text-4xl font-black font-sans tracking-tight mb-4">
              Built for Transparent, Statute-Aligned GST Workflows
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              How TaxSolver builds reconciliation utilities and maintains accuracy across Indian CGST rules.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-border bg-background rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-14 w-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-black text-xl">
                    AM
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Abhishek Madoliya</h3>
                    <p className="text-xs text-primary font-semibold">Founder &amp; Lead Software Architect</p>
                    <p className="text-[11px] text-muted-foreground">GST Reconciliation Engines &amp; GSP Pipelines</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  Abhishek leads product architecture and compliance tooling at TaxSolver, designing normalized ERP purchase register parsers (Tally Prime, Zoho Books, Busy, Marg ERP, SAP), fuzzy invoice matching pipelines, and open statutory GST calculators.
                </p>
              </div>
              <div className="pt-4 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                <a href="mailto:support@taxsolver.in" className="font-mono hover:text-primary transition-colors">support@taxsolver.in</a>
                <span className="font-semibold text-foreground">New Delhi, India</span>
              </div>
            </div>

            <div className="border border-border bg-background rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-14 w-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 font-black text-xl">
                    ST
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Statutory Verification Policy</h3>
                    <p className="text-xs text-emerald-600 font-semibold">CGST Act, Rules &amp; CBIC Notifications</p>
                    <p className="text-[11px] text-muted-foreground">Educational &amp; Compliance Documentation</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  Every statutory date table, Section 47 late-fee bracket, Section 50(3) interest formula, and Rule 88D (Form DRC-01C) guide is cross-referenced against official CBIC notifications and GSTN return schemas. Guides are educational and do not substitute formal CA or legal representation.
                </p>
              </div>
              <div className="pt-4 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                <span>CBIC &amp; GSTN Reference Aligned</span>
                <span className="font-semibold text-foreground">Educational Utility</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Grid */}
      <section className="py-20 bg-muted/20 border-b border-border/50 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-black font-sans tracking-tight mb-4">
              Engineered for absolute accuracy
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              TaxSolver combines multiple algorithmic modules to deliver precise discrepancy detection.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="h-10 w-10 border border-border bg-card rounded-lg flex items-center justify-center text-primary shadow-xs">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">Fuzzy Matching Engine</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Handles spelling differences in supplier names, invoice numbering prefixes, and round-off discrepancies automatically using multi-key scoring models.
              </p>
            </div>

            <div className="space-y-4">
              <div className="h-10 w-10 border border-border bg-card rounded-lg flex items-center justify-center text-primary shadow-xs">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">Stateless Zero-Retention Matcher</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Reconcile your books spreadsheet against GSTR-2B JSON without database persistence. Files are processed in volatile memory over encrypted TLS channels and immediately discarded.
              </p>
            </div>

            <div className="space-y-4">
              <div className="h-10 w-10 border border-border bg-card rounded-lg flex items-center justify-center text-primary shadow-xs">
                <Database className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">Licensed GSP Core</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Integrates directly with government-authorized GST API networks (GSPs) to pull authentic live invoice details for GSTR-2B, GSTR-3B, and GSTR-1.
              </p>
            </div>

            <div className="space-y-4">
              <div className="h-10 w-10 border border-border bg-card rounded-lg flex items-center justify-center text-primary shadow-xs">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">Supplier Filing Grades</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Track supplier filing frequency and grade their reliability, giving you instant insight into which suppliers are lagging behind on tax compliance.
              </p>
            </div>

            <div className="space-y-4">
              <div className="h-10 w-10 border border-border bg-card rounded-lg flex items-center justify-center text-primary shadow-xs">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">Notice Risk Diagnostics</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Evaluate your books mismatch percentage against strict GSTR-3B filing margins to assess notice risks under CGST Rule 88C and Rule 88D.
              </p>
            </div>

            <div className="space-y-4">
              <div className="h-10 w-10 border border-border bg-card rounded-lg flex items-center justify-center text-primary shadow-xs">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold">Compliance-Ready Reports</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Generate itemized reports categorized cleanly into amount mismatches, missing items, and unclaimed values, exportable directly to Excel or PDF.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Safety and Infrastructure Reassurance */}
      <section className="py-20 max-w-5xl mx-auto px-4 text-left">
        <div className="border border-border/80 bg-card/40 backdrop-blur-md rounded-2xl p-8 md:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_300px_at_right_bottom,rgba(16,185,129,0.03),transparent)]"></div>
          
          <div className="relative max-w-2xl">
            <h2 className="text-lg md:text-xl font-bold mb-3">Enterprise-Grade Security Architecture</h2>
            <p className="text-xs text-muted-foreground leading-relaxed mb-6">
              TaxSolver is built using cloud configurations matching banking-level guidelines. We support multi-tenant CA client workspaces, dynamic audit tracking logs, and direct database queries that guarantee your business and supplier data is always secure, isolated, and private.
            </p>
            <div className="flex gap-4">
              <Link
                href="/free-tools/offline-reconciliation"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/95 transition-all"
              >
                Use Offline Recon
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background hover:bg-muted px-5 text-xs font-semibold transition-all"
              >
                Talk to Support
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
