import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";
import { ArrowRight, CheckCircle2, BookOpen, AlertTriangle, Scale, Clock, Sparkles, HelpCircle, FileSpreadsheet } from "lucide-react";

export const metadata: Metadata = {
  title: "What is GSTR-2B Reconciliation? Guide (2026-27) | TaxSolver",
  description:
    "Learn what GSTR-2B is, why reconciliation with purchase registers matters, and how to fix ITC mismatches. The complete guide for CA firms in India.",
  alternates: {
    canonical: "https://www.taxsolver.in/gstr-2b-reconciliation",
  },
  openGraph: {
    title: "What is GSTR-2B Reconciliation? Guide (2026-27) | TaxSolver",
    description:
      "Learn what GSTR-2B is, why reconciliation with purchase registers matters, and how to fix ITC mismatches. The ultimate guide for CA firms in India.",
    type: "article",
    url: "https://www.taxsolver.in/gstr-2b-reconciliation",
    images: ["/og-image.jpg"],
  },
};

const gstr2bFaqs = [
  {
    question: "When is GSTR-2B generated on the GST portal?",
    answer:
      "GSTR-2B is generated automatically as a static ITC statement on the 14th of every month, incorporating supplier GSTR-1 (filed up to the 11th) and QRMP IFF (filed up to the 13th).",
  },
  {
    question: "Can I claim Input Tax Credit on an invoice missing from GSTR-2B?",
    answer:
      "No. Under Section 16(2)(aa) of the CGST Act, ITC cannot be availed unless the invoice has been furnished by the supplier in GSTR-1/IFF and communicated to you in Form GSTR-2B.",
  },
  {
    question: "What happens if GSTR-3B ITC exceeds GSTR-2B?",
    answer:
      "If GSTR-3B Table 4 claims exceed eligible GSTR-2B ITC by more than 10% and ₹1,00,000, GSTN issues an automated Form DRC-01C intimation under Rule 88D requiring a reply or DRC-03 payment within 7 days.",
  },
];

export default function GSTR2BGuidePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "What is GSTR-2B Reconciliation? The Complete Guide (2026–27)",
    "description": "Learn what GSTR-2B is, why reconciliation with purchase registers matters, and how to fix ITC mismatches.",
    "author": {
      "@type": "Organization",
      "name": "TaxSolver",
    },
    "publisher": {
      "@type": "Organization",
      "name": "TaxSolver",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.taxsolver.in/logo.png",
      },
    },
    "datePublished": "2025-01-10",
    "dateModified": "2026-11-26",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": gstr2bFaqs.map((faq) => ({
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
          { name: "GSTR-2B Reconciliation Guide", url: "https://www.taxsolver.in/gstr-2b-reconciliation" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-20 w-full text-left">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground">GSTR-2B Reconciliation Guide</span>
        </nav>

        {/* Hero */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-4">
            <BookOpen className="h-3.5 w-3.5" />
            Compliance Mastery Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold font-sans tracking-tight mb-6 leading-tight text-foreground">
            What is GSTR-2B Reconciliation? The Complete Guide (2026–27)
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            GSTR-2B has fundamentally changed how Input Tax Credit (ITC) is claimed in India. This comprehensive guide covers everything Chartered Accountants and business owners need to know about GSTR-2B, matching it with purchase registers, and avoiding automated DRC-01C notices.
          </p>
        </div>

        {/* Structured Sections */}
        <div className="space-y-12 text-foreground">
          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-3 border-b border-border pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0">1</span>
              Understanding GSTR-2B
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              GSTR-2B is an auto-drafted Input Tax Credit (ITC) statement generated for every registered person based on the information furnished by their suppliers in their respective GSTR-1, GSTR-5, and GSTR-6 returns. Unlike GSTR-2A, which is dynamic and changes whenever a supplier uploads a past invoice, GSTR-2B is a <strong className="text-foreground">static statement</strong>.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              It is generated on the 14th of every month and indicates exactly how much ITC is &quot;Eligible&quot; and &quot;Ineligible&quot; for that specific tax period. The GST department mandates that your ITC claim in GSTR-3B must align with the eligible credit reflected in GSTR-2B under <strong className="text-foreground">Section 16(2)(aa)</strong> of the CGST Act, 2017.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-3 border-b border-border pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0">2</span>
              Why is GSTR-2B Reconciliation Important?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Reconciliation is the process of comparing your internal purchase records (Tally, Zoho, SAP, or Excel) against the government&apos;s GSTR-2B statement. This step is critical because:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 my-4">
              <div className="p-4 rounded-xl border border-border bg-card">
                <h3 className="text-xs font-bold text-foreground mb-1 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" /> Preventing Tax Leakage
                </h3>
                <p className="text-xs text-muted-foreground">Unclaimed vendor invoices mean lost cash flow that cannot be recovered after the annual filing cutoff.</p>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card">
                <h3 className="text-xs font-bold text-foreground mb-1 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" /> Avoiding DRC-01C Notices
                </h3>
                <p className="text-xs text-muted-foreground">Rule 88D automatically generates DRC-01C notices if your GSTR-3B ITC exceeds GSTR-2B by over 10% and ₹1,00,000.</p>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card">
                <h3 className="text-xs font-bold text-foreground mb-1 flex items-center gap-2">
                  <Scale className="h-4 w-4 text-primary shrink-0" /> Supplier Accountability
                </h3>
                <p className="text-xs text-muted-foreground">Pinpoint non-compliant vendors who collect GST but fail to deposit it with the government.</p>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card">
                <h3 className="text-xs font-bold text-foreground mb-1 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-destructive shrink-0" /> Stopping Section 50 Interest
                </h3>
                <p className="text-xs text-muted-foreground">Wrongful utilization of excess ITC accrues an 18% per annum mandatory statutory interest charge.</p>
              </div>
            </div>
          </section>

          {/* Callout Banner */}
          <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> Streamline GSTR-2B Matching Without VLOOKUPs
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Avoid matching invoices manually in Excel. TaxSolver compares purchase registers against GSTR-2B JSON or GSP portal data cleanly.
              </p>
            </div>
            <Link
              href="/free-tools/offline-reconciliation"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-bold text-xs rounded-lg shadow hover:bg-primary/90 transition-colors shrink-0"
            >
              Try Free 2B Matcher <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-3 border-b border-border pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0">3</span>
              Common GSTR-2B vs Purchase Register Mismatches
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              When you match your books against GSTR-2B, invoice line items typically classify into four distinct compliance categories:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
              <div className="border border-emerald-500/30 p-5 rounded-xl bg-emerald-500/5">
                <h3 className="text-xs font-bold text-emerald-600 flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4" /> 1. Matched Invoices
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Invoice numbers, GSTINs, and tax values match exactly in both your purchase register and GSTR-2B. 100% safe to claim in GSTR-3B Table 4(A)(5).
                </p>
              </div>
              <div className="border border-amber-500/30 p-5 rounded-xl bg-amber-500/5">
                <h3 className="text-xs font-bold text-amber-600 flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4" /> 2. Amount / Tax Head Mismatches
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The invoice exists in both records, but taxable value, IGST vs CGST/SGST heads, or rounding differences cause variance.
                </p>
              </div>
              <div className="border border-destructive/30 p-5 rounded-xl bg-destructive/5">
                <h3 className="text-xs font-bold text-destructive flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4" /> 3. In Books, Not in GSTR-2B
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  You possess the purchase invoice, but the supplier failed to file their GSTR-1 return. You cannot claim this ITC until the supplier files.
                </p>
              </div>
              <div className="border border-primary/30 p-5 rounded-xl bg-primary/5">
                <h3 className="text-xs font-bold text-primary flex items-center gap-2 mb-2">
                  <FileSpreadsheet className="h-4 w-4" /> 4. In GSTR-2B, Not in Books
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The supplier filed the invoice on the portal, but it has not been recorded in your accounting books yet (potential unbooked eligible ITC).
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-3 border-b border-border pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0">4</span>
              The Problem with Manual Excel VLOOKUP Matching
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Traditionally, tax teams download raw GSTR-2B Excel sheets and spend days creating complex multi-column VLOOKUPs. This legacy approach fails because:
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground pl-4 list-disc">
              <li><strong>Invoice Formatting Typos:</strong> An accountant entering <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">INV/25/089</code> will fail a strict VLOOKUP against the supplier&apos;s <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">INV-089</code>, even though the ITC is 100% legitimate.</li>
              <li><strong>Cross-Period Invoices:</strong> Invoices from prior tax quarters filed late by suppliers get lost without multi-period historical scanning.</li>
              <li><strong>High Administrative Overhead:</strong> Managing 30+ client GSTINs manually requires repetitive cross-checking across every monthly filing cycle.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-3 border-b border-border pb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0">5</span>
              Automating GSTR-2B Reconciliation with TaxSolver
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              TaxSolver eliminates manual reconciliation by combining direct GSP portal connectivity with intelligent fuzzy-matching algorithms:
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground pl-4 list-disc">
              <li><strong>Instant ERP Ingestion:</strong> Ingests raw purchase registers exported directly from <Link href="/integrations/tally" className="text-primary hover:underline font-semibold">Tally Prime</Link>, <Link href="/integrations/zoho-books" className="text-primary hover:underline font-semibold">Zoho Books</Link>, <Link href="/integrations/busy-accounting" className="text-primary hover:underline font-semibold">Busy</Link>, or SAP.</li>
              <li><strong>Levenshtein Fuzzy Typos Engine:</strong> Automatically reconciles invoices with slashes, hyphens, and leading zero variations.</li>
              <li><strong>1-Click WhatsApp Chaser:</strong> Auto-groups missing 2B entries by supplier and creates pre-filled WhatsApp follow-up messages.</li>
              <li><strong>Audit-Ready Export:</strong> Formats final reconciled figures directly into GSTR-3B Table 4 compliant worksheets.</li>
            </ul>
          </section>

          {/* Related CA Services */}
          <RelatedServicesSection
            compact
            title="Need Managed GST Filing or Reconciliation Support?"
            subtitle="Combine TaxSolver software with CA-assisted GST return filing, notice replies, refund claims, and monthly bookkeeping."
            serviceKeys={[
              "gst/return-filing",
              "gst/notice-reply",
              "gst/refund",
              "accounting/bookkeeping",
            ]}
            viewAllHref="/services/gst"
            viewAllLabel="Explore GST services"
          />

          {/* Section 6: FAQs */}
          <section className="space-y-4 pt-6 border-t border-border">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Frequently Asked Questions on GSTR-2B
            </h2>
            <div className="space-y-4">
              {gstr2bFaqs.map((faq, i) => (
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
        </div>
      </main>
    </div>
  );
}
