import Link from "next/link";
import type { ReactNode } from "react";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import IntegrationsBar from "@/components/landing/IntegrationsBar";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  HelpCircle,
  ShieldAlert,
  UploadCloud,
  Zap,
} from "lucide-react";

export interface ErpStep {
  title: string;
  description: string;
}

export interface ErpFieldMappingRow {
  erpHeader: string;
  gstr2bField: string;
  handlingNote: string;
}

export interface ErpPitfall {
  title: string;
  issue: string;
  resolution: string;
}

export interface ErpFaq {
  question: string;
  answer: string;
}

export interface ErpGuideConfig {
  slug: string;
  erpName: string;
  erpShortLabel: string;
  accentClass: string;
  icon: ReactNode;
  h1: string;
  intro: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  exportMenuPath: string;
  exportSteps: string[];
  workflowSteps: [ErpStep, ErpStep, ErpStep];
  mappingRows: ErpFieldMappingRow[];
  pitfalls: ErpPitfall[];
  faqs: ErpFaq[];
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
}

export default function ErpGuideTemplate({ config }: { config: ErpGuideConfig }) {
  const canonicalUrl = `https://www.taxsolver.in/integrations/${config.slug}`;

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Reconcile ${config.erpName} Purchase Register with GSTR-2B`,
    description: config.intro,
    totalTime: "PT3M",
    step: config.workflowSteps.map((step) => ({
      "@type": "HowToStep",
      name: step.title,
      text: step.description,
    })),
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `TaxSolver ${config.erpName} GSTR-2B Reconciliation Connector`,
    operatingSystem: "Web",
    applicationCategory: "BusinessApplication",
    description: config.intro,
    url: canonicalUrl,
    offers: {
      "@type": "Offer",
      price: "9999",
      priceCurrency: "INR",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200 selection:bg-primary selection:text-primary-foreground">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Integrations", url: "https://www.taxsolver.in/integrations" },
          { name: config.erpName, url: canonicalUrl },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="py-16 md:py-20 border-b border-border bg-card">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-6"
            >
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/integrations" className="hover:text-primary transition-colors">
                Integrations
              </Link>
              <span>/</span>
              <span className="text-foreground">{config.erpShortLabel}</span>
            </nav>

            <div className="flex items-center justify-center gap-4 mb-8">
              <span
                className={`flex items-center justify-center h-12 w-12 rounded-lg ${config.accentClass}`}
              >
                {config.icon}
              </span>
              <span className="text-muted-foreground/40 text-xl font-bold">+</span>
              <span className="flex items-center justify-center bg-foreground text-background h-10 w-10 rounded font-sans font-bold text-lg">
                TS
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-semibold font-sans tracking-tight mb-6">
              {config.h1}
            </h1>
            <p className="text-base md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              {config.intro}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-bold text-primary-foreground shadow hover:bg-primary/90 transition-colors gap-2"
              >
                {config.ctaLabel} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={config.secondaryCtaHref || "/free-tools/offline-reconciliation"}
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-background px-8 text-sm font-bold hover:bg-muted transition-colors"
              >
                {config.secondaryCtaLabel || `Test ${config.erpShortLabel} Export Free`}
              </Link>
            </div>
          </div>
        </section>

        {/* 3-Step Workflow */}
        <section className="py-16 bg-background border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold">
                3-Step {config.erpShortLabel} to GSTR-2B Workflow
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="h-14 w-14 bg-muted border border-border rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                  <Download className="h-7 w-7 text-foreground/70" />
                </div>
                <h3 className="font-bold text-lg mb-2">{config.workflowSteps[0].title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {config.workflowSteps[0].description}
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="h-14 w-14 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                  <UploadCloud className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{config.workflowSteps[1].title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {config.workflowSteps[1].description}
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="h-14 w-14 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                  <Zap className="h-7 w-7 text-emerald-500" />
                </div>
                <h3 className="font-bold text-lg mb-2">{config.workflowSteps[2].title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {config.workflowSteps[2].description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Overview & Export Instructions */}
        <section className="py-16 bg-muted/20 border-b border-border text-left">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                {config.overviewTitle}
              </h2>
              {config.overviewParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card space-y-4">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-primary shrink-0" />
                <h3 className="text-base font-bold text-foreground">
                  Step-by-Step Export Settings in {config.erpName}
                </h3>
              </div>
              <p className="text-xs font-mono bg-muted/60 px-3 py-2 rounded-lg border border-border text-foreground/90">
                Navigation Path: {config.exportMenuPath}
              </p>
              <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {config.exportSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Column Mapping Reference Table */}
        <section className="py-16 bg-background border-b border-border text-left">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                {config.erpShortLabel} Column Headers to GSTR-2B Mapping Reference
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                TaxSolver automatically maps standard {config.erpName} column names onto the statutory GSTR-2B JSON keys defined by GSTN, eliminating manual Excel column renaming before GSTR-3B verification.
              </p>
            </div>

            <div className="overflow-x-auto border border-border rounded-xl bg-card">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-muted/60 border-b border-border text-[11px] uppercase font-bold text-foreground">
                  <tr>
                    <th className="py-3 px-4">{config.erpShortLabel} Export Column</th>
                    <th className="py-3 px-4">GSTR-2B Statutory Field</th>
                    <th className="py-3 px-4">Normalization &amp; Match Logic</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted-foreground">
                  {config.mappingRows.map((row) => (
                    <tr key={row.erpHeader} className="hover:bg-muted/20">
                      <td className="py-3 px-4 font-bold text-foreground font-mono">
                        {row.erpHeader}
                      </td>
                      <td className="py-3 px-4 font-medium text-foreground">
                        {row.gstr2bField}
                      </td>
                      <td className="py-3 px-4 leading-relaxed">{row.handlingNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Common Pitfalls & Resolution */}
        <section className="py-16 bg-muted/20 border-b border-border text-left">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                Common {config.erpShortLabel} vs GSTR-2B Mismatches &amp; How to Fix Them
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Under Section 16(2)(aa) and Rule 88D (Form DRC-01C), small accounting entry differences can flag legitimate vendor invoices as missing credits. Address these ERP-specific patterns before finalizing GSTR-3B Table 4.
              </p>
            </div>

            <div className="space-y-4">
              {config.pitfalls.map((pitfall, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-border bg-card space-y-2.5"
                >
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
                    {pitfall.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Why mismatches happen:</strong>{" "}
                    {pitfall.issue}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed flex items-start gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-foreground">How TaxSolver handles it:</strong>{" "}
                      {pitfall.resolution}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 bg-background border-b border-border text-left">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <h2 className="text-2xl font-bold text-center">
              Frequently Asked Questions on {config.erpShortLabel} GST Reconciliation
            </h2>
            <div className="space-y-4">
              {config.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 border border-border bg-card rounded-xl">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-primary shrink-0" />
                    {faq.question}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed pl-6 border-l border-border">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <IntegrationsBar />
      </main>
    </div>
  );
}
