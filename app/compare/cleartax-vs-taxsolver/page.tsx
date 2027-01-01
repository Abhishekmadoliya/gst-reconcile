import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, ArrowRight, Zap, ShieldCheck, Lock, HelpCircle, Scale } from "lucide-react";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "ClearTax Alternative: ClearTax vs TaxSolver (2027) | TaxSolver",
  description: "Looking for a fast, affordable ClearTax alternative for GST reconciliation? Compare TaxSolver vs ClearTax on speed, pricing, offline privacy, and CA firm features.",
  keywords: [
    "ClearTax alternative",
    "ClearTax vs TaxSolver",
    "best GST reconciliation software for CAs",
    "ClearTax GST price",
    "MaxITC alternative",
    "offline GSTR-2B reconciliation software"
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/compare/cleartax-vs-taxsolver",
  },
  openGraph: {
    title: "ClearTax Alternative: ClearTax vs TaxSolver Comparison (2027)",
    description: "Compare TaxSolver vs ClearTax on speed, pricing, in-memory offline security, and automated WhatsApp follow-ups.",
    type: "article",
    url: "https://www.taxsolver.in/compare/cleartax-vs-taxsolver",
    images: ["/og-image.jpg"],
  }
};

const comparisonFaqs = [
  {
    question: "What are the key differences between ClearTax and TaxSolver?",
    answer: "TaxSolver focuses specifically on lightweight GSTR-2B reconciliation with three key distinctions: (1) a free stateless online GSTR-2B vs Purchase Register reconciliation utility without account creation, (2) transparent flat annual INR tiers starting at ₹9,999/year with 5 GSTINs, and (3) built-in Levenshtein invoice typo normalization alongside public Section 50 and Section 47 calculators."
  },
  {
    question: "How is TaxSolver's pricing structured?",
    answer: "ClearTax enterprise GST plans are typically packaged as custom quotes or broader multi-product bundles. TaxSolver publishes flat self-serve tiers starting with Practitioner at ₹9,999/year (₹1,199/month billed monthly) for 5 GSTINs, Growth Desk at ₹24,999/year for 25 GSTINs, plus a 14-day free trial."
  },
  {
    question: "Can TaxSolver import raw Excel files from Tally Prime without column mapping?",
    answer: "Yes. TaxSolver includes auto-detection presets for Tally Prime, Zoho Books, Busy Accounting, Marg ERP, and SAP column layouts out of the box."
  },
  {
    question: "Does TaxSolver support supplier follow-up workflows?",
    answer: "Yes. TaxSolver groups Missing-in-2B entries by supplier GSTIN and prepares itemized email and WhatsApp follow-up drafts so vendors can rectify pending GSTR-1 filings."
  }
];

export default function ClearTaxComparePage() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "TaxSolver GST Reconciliation Platform",
    "description": "Fast, privacy-first GST reconciliation software built specifically for CA firms and businesses in India as a high-performance alternative to ClearTax.",
    "brand": {
      "@type": "Brand",
      "name": "TaxSolver"
    },
    "offers": {
      "@type": "Offer",
      "price": "9999",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "url": "https://www.taxsolver.in/compare/cleartax-vs-taxsolver"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": comparisonFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200 selection:bg-primary selection:text-primary-foreground">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Compare", url: "https://www.taxsolver.in/compare" },
          { name: "ClearTax vs TaxSolver", url: "https://www.taxsolver.in/compare/cleartax-vs-taxsolver" },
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

      <main className="flex-1 w-full pt-12 md:pt-16">
        {/* Header Hero */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/compare" className="hover:text-primary transition-colors">Compare</Link>
            <span>/</span>
            <span className="text-foreground">ClearTax vs TaxSolver</span>
          </nav>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-4">
            <Scale className="h-3.5 w-3.5" />
            ClearTax Alternative & Benchmark
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold font-sans tracking-tight mb-6 leading-tight">
            ClearTax vs TaxSolver
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Looking for a lightweight, transparent ClearTax alternative? Compare TaxSolver and ClearTax across flat published INR pricing, stateless zero-retention GSTR-2B testing, and multi-client CA reconciliation workflows.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-xs font-bold text-primary-foreground shadow hover:bg-primary/90 transition-colors gap-2"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/free-tools/offline-reconciliation"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-6 text-xs font-bold text-foreground hover:bg-muted transition-colors"
            >
              Try Free Offline Recon
            </Link>
          </div>
        </section>

        {/* Head to Head Comparison Table */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-20">
          <div className="border border-border rounded-2xl overflow-hidden bg-card shadow-lg text-left">
            <div className="bg-muted/40 p-6 border-b border-border">
              <h2 className="text-xl font-bold">Feature Comparison Matrix</h2>
              <p className="text-xs text-muted-foreground mt-1">Detailed feature breakdown between TaxSolver and ClearTax GST software.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs table-fixed border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/20">
                    <th className="py-4 px-6 font-bold text-foreground uppercase tracking-wider text-[11px] w-1/3 text-left">Capability</th>
                    <th className="py-4 px-6 font-bold text-primary uppercase tracking-wider text-[11px] w-1/3 text-left bg-primary/5 border-x border-border">TaxSolver.in</th>
                    <th className="py-4 px-6 font-bold text-muted-foreground uppercase tracking-wider text-[11px] w-1/3 text-left">ClearTax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Product Scope &amp; Focus</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Focused GSTR-2B &amp; ITC Engine</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground align-middle">
                      <span>Full Enterprise Tax &amp; Compliance Suite</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Stateless Free GSTR-2B Tool (No Sign-Up)</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Open Free Tool (Zero DB Retention)</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-destructive align-middle">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 shrink-0 text-destructive" />
                        <span>Account / Workspace Login Required</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Pricing Transparency</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Published Tiers (₹9,999/yr starting)</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground align-middle">
                      <span>Sales-Assisted &amp; Tiered Enterprise Quotes</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Fuzzy Matching for Typo Invoices</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Levenshtein Distance &amp; Delimiter Normalization</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground align-middle">
                      <span>Configurable fuzzy &amp; tolerance matching</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Supplier Follow-up Drafts</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Email &amp; WhatsApp Schedule Drafts</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground align-middle">
                      <span>Available in Enterprise Plans</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Public DRC-01C &amp; Section 50 Calculators</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Open Free Web Utilities</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground align-middle">
                      <span>Gated inside product plans</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">ERP Support (Tally, Zoho, Busy, Marg, SAP)</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Auto Column Detection</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-emerald-600 align-middle">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Supported</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Why Switch Highlights */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-20 text-left">
          <h2 className="text-2xl sm:text-3xl font-semibold font-sans mb-8">Architectural Differences for CA Firms</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border border-border bg-card rounded-xl">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Focused Reconciliation UI</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Designed specifically around GSTR-2B vs Purchase Register matching, missing vendor chasing, and GSTR-3B Table 4 preparation without unrelated module clutter.
              </p>
            </div>
            <div className="p-6 border border-border bg-card rounded-xl">
              <div className="h-10 w-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Zero-Retention Free Utility</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Need to test or audit a sensitive register without creating a persistent cloud ledger? TaxSolver&apos;s stateless tool discards uploaded sheets immediately after matching.
              </p>
            </div>
            <div className="p-6 border border-border bg-card rounded-xl">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Rule 88D &amp; Table 4 Alignment</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Separates Section 17(5) blocked items, head mismatches, and missing supplier invoices cleanly into GSTR-3B Table 4 workpapers to minimize Rule 88D surprises.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-20 text-left border-t border-border pt-16">
          <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {comparisonFaqs.map((faq, i) => (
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

        {/* Bottom CTA */}
        <section className="py-16 bg-muted/20 border-t border-border text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-3">Ready to upgrade your reconciliation workflow?</h2>
            <p className="text-xs text-muted-foreground mb-6">Switch from ClearTax to TaxSolver in under 2 minutes. No credit card required.</p>
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-8 text-xs font-bold text-primary-foreground shadow hover:bg-primary/90 transition-colors gap-2"
            >
              Get Started for Free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
