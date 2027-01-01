import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, ArrowRight, Scale, Zap, ShieldCheck, MessageSquare, HelpCircle } from "lucide-react";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "LEDGERS Alternative: LEDGERS vs TaxSolver (2027) | TaxSolver",
  description:
    "Comparing LEDGERS (IndiaFilings) vs TaxSolver for GSTR-2B reconciliation? See why CA firms choose TaxSolver for faster matching, fuzzy typo engines, and automated chasing.",
  alternates: {
    canonical: "https://www.taxsolver.in/compare/ledgers-vs-taxsolver",
  },
  openGraph: {
    title: "LEDGERS Alternative: LEDGERS vs TaxSolver (2027)",
    description:
      "Compare LEDGERS and TaxSolver on GSTR-2B matching speed, vendor follow-ups, and multi-client CA workflow.",
    type: "article",
    url: "https://www.taxsolver.in/compare/ledgers-vs-taxsolver",
    images: ["/og-image.jpg"],
  },
};

const comparisonFaqs = [
  {
    question: "How is TaxSolver different from LEDGERS by IndiaFilings?",
    answer:
      "LEDGERS is built as a general accounting and billing suite, whereas TaxSolver is purpose-built for high-speed GSTR-2B reconciliation, fuzzy invoice typo resolution, Rule 88D notice prevention, and multi-GSTIN CA workflows.",
  },
  {
    question: "Can I keep using Tally Prime or Zoho Books with TaxSolver?",
    answer:
      "Yes. TaxSolver does not ask you to replace your accounting software. Export your raw purchase register from Tally Prime, Zoho Books, Busy, or SAP and reconcile directly against GSTR-2B.",
  },
  {
    question: "Does TaxSolver offer a free GSTR-2B reconciliation utility?",
    answer:
      "Yes. You can test GSTR-2B vs purchase register matching via our free reconciliation utility or evaluate full GSP cloud automation free for 14 days.",
  },
];

export default function LedgersComparePage() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "TaxSolver vs LEDGERS",
    "description":
      "Dedicated GSTR-2B reconciliation autopilot built for Chartered Accountants as an alternative to LEDGERS.",
    "brand": {
      "@type": "Brand",
      "name": "TaxSolver",
    },
    "offers": {
      "@type": "Offer",
      "price": "9999",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "url": "https://www.taxsolver.in/compare/ledgers-vs-taxsolver",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": comparisonFaqs.map((faq) => ({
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
          { name: "Compare", url: "https://www.taxsolver.in/compare" },
          { name: "LEDGERS vs TaxSolver", url: "https://www.taxsolver.in/compare/ledgers-vs-taxsolver" },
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
        <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/compare" className="hover:text-primary transition-colors">Compare</Link>
            <span>/</span>
            <span className="text-foreground">LEDGERS vs TaxSolver</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-4">
            <Scale className="h-3.5 w-3.5" />
            LEDGERS Alternative &amp; Benchmark
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold font-sans tracking-tight mb-6 leading-tight">
            LEDGERS vs TaxSolver
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Need a focused, high-speed reconciliation autopilot rather than replacing your firm&apos;s Tally or Zoho Books stack? See how TaxSolver compares with LEDGERS for CA reconciliation workflows.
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
              Try Free Reconciliation Tool
            </Link>
          </div>
        </section>

        {/* Feature Matrix */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-20">
          <div className="border border-border rounded-2xl overflow-hidden bg-card shadow-lg text-left">
            <div className="bg-muted/40 p-6 border-b border-border">
              <h2 className="text-xl font-bold">LEDGERS vs TaxSolver Capability Breakdown</h2>
              <p className="text-xs text-muted-foreground mt-1">Head-to-head comparison for multi-client ITC audits and GSTR-2B compliance.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs table-fixed border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/20">
                    <th className="py-4 px-6 font-bold text-foreground uppercase tracking-wider text-[11px] w-1/3 text-left">Feature</th>
                    <th className="py-4 px-6 font-bold text-primary uppercase tracking-wider text-[11px] w-1/3 text-left bg-primary/5 border-x border-border">TaxSolver.in</th>
                    <th className="py-4 px-6 font-bold text-muted-foreground uppercase tracking-wider text-[11px] w-1/3 text-left">LEDGERS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Specialization</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Dedicated GSTR-2B Autopilot</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground align-middle">
                      <span>General Accounting Suite</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Fuzzy Typo Matching</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Yes (Handles INV-01 vs INV/01)</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-destructive align-middle">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 shrink-0 text-destructive" />
                        <span>Strict exact matching only</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Works Alongside Tally / Busy / SAP</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Auto ERP Column Detection</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground align-middle">
                      <span>Designed around native LEDGERS books</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">DRC-01C Risk &amp; Section 50 Calculator</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Built-in Rule 88D Diagnostic</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-destructive align-middle">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 shrink-0 text-destructive" />
                        <span>Not included</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Supplier WhatsApp &amp; Email Follow-ups</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>1-Click Section 16(2)(aa) Notices</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground align-middle">
                      <span>Basic reminders</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold align-middle">Free GSTR-2B Tool (Zero DB Storage)</td>
                    <td className="py-4 px-6 bg-primary/5 font-bold text-emerald-600 align-middle border-x border-border">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>Free Stateless Utility</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-destructive align-middle">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 shrink-0 text-destructive" />
                        <span>No</span>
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
          <h2 className="text-2xl sm:text-3xl font-semibold font-sans mb-8">Why CA Firms Prefer TaxSolver Over All-in-One Suites</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border border-border bg-card rounded-xl">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Keep Your Existing ERP</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Clients already run Tally Prime, Busy, or Zoho Books. TaxSolver ingests raw exports without forcing a software migration.
              </p>
            </div>
            <div className="p-6 border border-border bg-card rounded-xl">
              <div className="h-10 w-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Supplier Reliability Scoring</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Automatically grade vendors by filing timeliness and dispatch itemized GSTR-1 discrepancy notices before the 20th deadline.
              </p>
            </div>
            <div className="p-6 border border-border bg-card rounded-xl">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Rule 88D &amp; 17(5) Protection</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Isolate blocked credits and reconcile GSTR-3B Table 4 cleanly to prevent automated DRC-01C intimations.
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
            <h2 className="text-3xl font-bold mb-3">Ready for faster GSTR-2B reconciliation?</h2>
            <p className="text-xs text-muted-foreground mb-6">
              Evaluate TaxSolver Practitioner Tier free for 14 days — no credit card required.
            </p>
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
