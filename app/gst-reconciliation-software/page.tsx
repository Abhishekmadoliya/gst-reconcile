import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle, ShieldCheck, AlertTriangle, Zap } from "lucide-react";
import CompetitorComparisonSection from "@/components/landing/CompetitorComparisonSection";
import PricingSection from "@/components/landing/PricingSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";

export const metadata: Metadata = {
  title: "Best GST Reconciliation Software for CA Firms (2027) | TaxSolver",
  description:
    "Compare the best GSTR-2B reconciliation software in India. Match 100,000+ invoices, fix fuzzy typos, and eliminate DRC-01C notices faster than legacy tools.",
  alternates: {
    canonical: "https://www.taxsolver.in/gst-reconciliation-software",
  },
  openGraph: {
    title: "Best GST Reconciliation Software for CA Firms (2027) | TaxSolver",
    description:
      "Compare the best GSTR-2B reconciliation software. See why modern CA firms choose TaxSolver over ClearTax, LEDGERS, and Excel VLOOKUPs.",
    type: "website",
    url: "https://www.taxsolver.in/gst-reconciliation-software",
    images: ["/og-image.jpg"],
  },
};

const softwareFaqs = [
  {
    question: "How does TaxSolver handle large GSTR-2B purchase registers?",
    answer:
      "TaxSolver's 3-tier matching engine processes multi-thousand-row purchase registers via structured cloud and memory pipelines without relying on fragile manual Excel VLOOKUP formulas.",
  },
  {
    question: "Which accounting ERPs are supported out of the box?",
    answer:
      "TaxSolver auto-detects raw purchase register exports from Tally Prime, Zoho Books, Busy Accounting, Marg ERP, SAP, and custom Excel or CSV templates.",
  },
  {
    question: "How does TaxSolver connect to the GST portal?",
    answer:
      "We integrate via government-licensed GST Suvidha Providers (Sandbox.co.in and MasterGST) using standard OTP authentication and AES-256-GCM encrypted session handling.",
  },
  {
    question: "Can I try TaxSolver free before purchasing a subscription?",
    answer:
      "Yes. Every new CA firm account receives a 14-day complimentary Practitioner Tier trial (up to 5 client GSTINs and 3,000 monthly invoices) with zero credit card required.",
  },
];

export default function SoftwareLandingPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "TaxSolver GST Reconciliation Software",
    "description":
      "High-performance GSTR-2B reconciliation software designed for CA Firms in India.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "url": "https://www.taxsolver.in/gst-reconciliation-software",
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "lowPrice": "1199",
      "highPrice": "129999",
      "offerCount": "4",
      "url": "https://www.taxsolver.in/pricing",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": softwareFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200 selection:bg-primary selection:text-primary-foreground">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "GST Reconciliation Software", url: "https://www.taxsolver.in/gst-reconciliation-software" },
        ]}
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
        {/* Commercial Hero */}
        <section className="py-16 md:py-20 border-b border-border bg-muted/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-6"
            >
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">GST Reconciliation Software</span>
            </nav>

            <h1 className="text-4xl md:text-6xl font-semibold font-sans tracking-tight mb-6">
              The Best GST Reconciliation Software for CA Firms
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Stop fighting with Excel VLOOKUPs and legacy software that crashes on large files. TaxSolver is built for speed, accuracy, and multi-GSTIN scale.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-bold text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors cursor-pointer"
              >
                Start Free 14-Day Trial
              </Link>
              <Link
                href="/#demo"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-card px-8 text-sm font-bold text-foreground hover:bg-muted transition-colors cursor-pointer gap-2"
              >
                Try Live Sandbox Demo <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground font-medium">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> No Credit Card Required</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> Setup in 2 Minutes</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> Direct GSP Integration</span>
            </div>
          </div>
        </section>

        {/* Competitor Comparison */}
        <CompetitorComparisonSection />

        {/* Differentiators Section */}
        <section className="py-20 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Why switch to TaxSolver?</h2>
                <div className="space-y-6">
                  <div className="border-l-2 border-primary pl-4">
                    <h3 className="font-bold text-lg mb-2">Normalized Purchase Register Ingestion</h3>
                    <p className="text-muted-foreground text-sm">
                      Large Excel workbooks often stall under multi-column VLOOKUP formulas. TaxSolver processes structured purchase sheets server-side and isolates discrepancies systematically.
                    </p>
                  </div>
                  <div className="border-l-2 border-border pl-4 opacity-85 hover:opacity-100 hover:border-primary transition-colors">
                    <h3 className="font-bold text-lg mb-2">Smart Fuzzy Matching</h3>
                    <p className="text-muted-foreground text-sm">
                      Invoice number typos? &quot;INV-001&quot; vs &quot;INV/001&quot;? Our Levenshtein fuzzy matching algorithm catches formatting variations that VLOOKUP misses, recovering more eligible ITC.
                    </p>
                  </div>
                  <div className="border-l-2 border-border pl-4 opacity-85 hover:opacity-100 hover:border-primary transition-colors">
                    <h3 className="font-bold text-lg mb-2">Automated Supplier Follow-ups</h3>
                    <p className="text-muted-foreground text-sm">
                      Stop manually emailing suppliers for missing invoices. TaxSolver groups missing 2B entries by vendor and drafts Section 16(2)(aa) email and WhatsApp notices automatically.
                    </p>
                  </div>
                </div>
              </div>

              {/* Informative Reconciliation Engine Preview Card */}
              <div className="bg-card rounded-2xl border border-border p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    Illustrative 3-Tier Output Sample
                  </span>
                  <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-bold">
                    Sample Buckets
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-emerald-500" />
                        Exact Deterministic Matches
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">GSTIN + Invoice No + Taxable Value + Tax Head</p>
                    </div>
                    <span className="font-mono font-semibold text-emerald-600">11,640</span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-500/5 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">Fuzzy Typo &amp; Delimiter Matches</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">Matched INV/26/089 (Books) ↔ INV-089 (GSTR-2B)</p>
                    </div>
                    <span className="font-mono font-semibold text-amber-600">412</span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-destructive/30 bg-destructive/5 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground flex items-center gap-1.5">
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                        In Books, Not in GSTR-2B (Vendor Chase)
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">Grouped by supplier GSTIN with 1-click notice dispatch</p>
                    </div>
                    <span className="font-mono font-semibold text-destructive">286</span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-primary/30 bg-primary/5 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">In GSTR-2B, Not in Books (Unclaimed ITC)</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">Unrecorded supplier credits ready for purchase voucher check</p>
                    </div>
                    <span className="font-mono font-semibold text-primary">142</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <TestimonialsSection />

        {/* Pricing */}
        <PricingSection />

        {/* Related CA Services */}
        <RelatedServicesSection
          title="Software + CA-Assisted Compliance Services"
          subtitle="Pair TaxSolver's GSTR-2B automation with expert GST registration, monthly filing, notice replies, and bookkeeping."
          serviceKeys={[
            "gst/return-filing",
            "gst/notice-reply",
            "gst/registration",
            "accounting/bookkeeping",
          ]}
          viewAllHref="/services"
          viewAllLabel="Explore all services"
        />

        {/* Software FAQs */}
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 text-left">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {softwareFaqs.map((faq, i) => (
              <div key={i} className="p-5 border border-border bg-card rounded-xl">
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
        </section>
      </main>
    </div>
  );
}
