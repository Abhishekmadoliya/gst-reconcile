import type { Metadata } from "next";
import OfflineReconciliationClient from "./OfflineReconciliationClient";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";
import { ShieldCheck, HelpCircle, ShieldAlert, Zap, Lock, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Free GSTR-2B Reconciliation Tool & Purchase Matcher | TaxSolver",
  description:
    "Reconcile GSTR-2B JSON or Excel downloaded from the GST portal against your purchase register spreadsheet. Free, stateless encrypted matching with fuzzy invoice detection.",
  alternates: {
    canonical: "https://www.taxsolver.in/free-tools/offline-reconciliation",
  },
  openGraph: {
    title: "Free GSTR-2B Reconciliation Tool & Purchase Matcher | TaxSolver",
    description:
      "Reconcile GSTR-2B JSON or Excel downloaded from the GST portal against your purchase register spreadsheet. Free, fast, and zero ledger database storage.",
    type: "website",
    url: "https://www.taxsolver.in/free-tools/offline-reconciliation",
    images: ["/og-image.jpg"],
  },
};

const offlineFaqs = [
  {
    question: "Are my GSTINs or purchase register rows stored in a database?",
    answer:
      "No. Uploaded Purchase Register spreadsheets and GSTR-2B JSON/Excel files are reconciled statelessly in volatile memory over encrypted TLS channels and immediately discarded after generating your report.",
  },
  {
    question: "Which file formats are supported for GSTR-2B reconciliation?",
    answer:
      "You can upload official GSTR-2B JSON or Excel downloads from gst.gov.in alongside Excel (.xlsx, .xls) or CSV purchase registers from Tally Prime, Zoho Books, Busy, Marg ERP, or SAP.",
  },
  {
    question: "Does the free matcher handle invoice number formatting typos?",
    answer:
      "Yes. It normalizes delimiters, prefixes, and leading zeros and uses Levenshtein fuzzy matching to flag probable matches such as INV/25/089 vs INV-089.",
  },
];

export default function OfflineReconciliationPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "TaxSolver Free GSTR-2B Reconciliation Tool",
    "url": "https://www.taxsolver.in/free-tools/offline-reconciliation",
    "operatingSystem": "Web Browser",
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR",
    },
    "featureList": [
      "Stateless GSTR-2B JSON and Excel parsing",
      "ERP Purchase Register mapping",
      "Levenshtein distance invoice fuzzy-matching",
      "Automatic Indian Rupees formatting",
      "Styled Excel exports and printable report outputs",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": offlineFaqs.map((faq) => ({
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
          { name: "Free Tools", url: "https://www.taxsolver.in/free-tools" },
          { name: "Offline GSTR-2B Reconciliation", url: "https://www.taxsolver.in/free-tools/offline-reconciliation" },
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

      <main className="flex-1 w-full pt-12 md:pt-16">
        {/* Title and Intro */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/free-tools" className="hover:text-primary transition-colors">Free Tools</Link>
            <span>/</span>
            <span className="text-foreground">GSTR-2B Reconciliation</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Stateless Encrypted Processing • Zero Ledger Database Storage
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold font-sans tracking-tight mb-4">
            Free Offline GSTR-2B Reconciliation Tool
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Reconcile your Purchase Register against portal GSTR-2B JSON or Excel files instantly without GST portal OTPs or GSP credentials. Encrypted in transit, processed statelessly, and never saved to our database.
          </p>
        </div>

        {/* Interactive Client Component Container */}
        <div className="max-w-7xl mx-auto pb-16">
          <OfflineReconciliationClient />

          {/* CTA */}
          <div className="mt-8 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 px-4 sm:px-6">
            <div className="text-sm text-foreground">
              Ready to completely automate your GSTR-2B reconciliation without manual uploads?
            </div>
            <Link
              href="/gst-reconciliation-software"
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Explore TaxSolver Software
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* SEO ARTICLE SECTION */}
        <section className="border-t border-border bg-muted/20 py-16 print:hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-semibold font-sans tracking-tight mb-6">
              Why CAs and Corporate Tax Teams Reconcile Without Portal OTPs
            </h2>

            <div className="prose prose-zinc dark:prose-invert max-w-none text-sm text-muted-foreground leading-relaxed space-y-6">
              <p>
                In the Indian GST regime, claiming <strong>Input Tax Credit (ITC)</strong> is strictly governed by{" "}
                <strong>Section 16(2)(aa) of the CGST Act, 2017</strong>. This mandate stipulates that a taxpayer can only claim ITC if the respective invoice has been uploaded by the supplier in their GSTR-1, thereby reflecting in the recipient&apos;s{" "}
                <strong>GSTR-2B statement</strong>. Claiming ITC on mismatching or un-uploaded invoices results in automatic compliance notices like Form <strong>DRC-01C</strong>, coupled with interest penalties under Section 50 at 18% per annum.
              </p>

              {/* Grid Features */}
              <div className="grid sm:grid-cols-2 gap-6 my-8 not-prose">
                <div className="border border-border bg-card p-4 rounded-xl flex gap-3">
                  <Lock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-foreground uppercase mb-1">Zero Database Retention</h3>
                    <p className="text-[11px]">
                      Your transaction records, supplier GSTINs, and purchase amounts are transmitted over TLS encryption, matched statelessly in volatile memory, and discarded immediately with zero ledger persistence.
                    </p>
                  </div>
                </div>

                <div className="border border-border bg-card p-4 rounded-xl flex gap-3">
                  <Zap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-foreground uppercase mb-1">Zero Portal OTP Dependency</h3>
                    <p className="text-[11px]">
                      Avoid portal failures and OTP timeouts around the 20th filing deadline. Reconcile any downloaded GSTR-2B JSON or Excel file whenever your team is ready.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-foreground mt-8">How Our Fuzzy-Matching Engine Identifies Mismatches</h3>
              <p>
                Legacy reconciliation practices using Excel formulas like <code>VLOOKUP</code> or <code>INDEX/MATCH</code> suffer from high error rates due to variations in invoice numbering systems. For instance, a supplier might record invoice <code>INV/123/25</code>, while the books ledger registers it as <code>INV-123-25</code> or simply <code>123</code>.
              </p>
              <p>
                Our reconciliation engine resolves this by employing <strong>Levenshtein distance algorithms</strong> and composite matching rules:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Invoice Number Normalization:</strong> Strips special characters, forward slashes, hyphens, and leading zeros to run string comparisons on core numbers.</li>
                <li><strong>Fuzzy Supplier Name Resolution:</strong> Matches supplier name profiles (e.g., <em>&quot;M/S Reliance Industries Ltd&quot;</em> vs <em>&quot;Reliance Industries&quot;</em>) if the GSTIN matches but names vary.</li>
                <li><strong>Date Range Tolerances:</strong> Automatically bridges date recording variances (e.g. shipping dates vs recording dates) within configured thresholds.</li>
                <li><strong>Rounding Tolerance:</strong> Adjusts for ₹1 or ₹10 rounding differences commonly occurring in SGST/CGST fraction calculations.</li>
              </ul>

              <h3 className="text-lg font-bold text-foreground mt-8">How to Export GSTR-2B and ERP Spreadsheets</h3>
              <p>To utilize the offline reconciliation matcher, export and upload two standard documents:</p>

              <div className="space-y-4 my-6 not-prose">
                <div className="p-4 border border-border bg-muted/40 rounded-lg">
                  <h4 className="text-xs font-bold text-foreground uppercase flex items-center gap-1.5 mb-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    Document 1: Purchase Register
                  </h4>
                  <p className="text-xs leading-normal">
                    Export your purchase daybook or voucher journal from your ERP. We support exports from{" "}
                    <strong>Tally Prime</strong> (GSTR-2 Annexure or Ledger Voucher), <strong>Zoho Books</strong>,{" "}
                    <strong>Busy</strong>, <strong>SAP ERP</strong>, and custom Microsoft Excel templates. Ensure the columns include{" "}
                    <em>Invoice No, Date, Supplier GSTIN, Taxable Value, and SGST/CGST/IGST tax fields</em>.
                  </p>
                </div>

                <div className="p-4 border border-border bg-muted/40 rounded-lg">
                  <h4 className="text-xs font-bold text-foreground uppercase flex items-center gap-1.5 mb-2">
                    <ShieldAlert className="h-4 w-4 text-primary" />
                    Document 2: GSTR-2B Auto-Drafted Statement
                  </h4>
                  <p className="text-xs leading-normal">
                    Log in to the official <strong>GST Portal (gst.gov.in)</strong>. Go to <em>Services &gt; Returns &gt; Returns Dashboard</em>, select the filing month and financial year, and locate the GSTR-2B tile. Download either the <strong>JSON File</strong> or the <strong>Excel File</strong> and upload it directly. The parser handles multi-sheet workbook segments and credit notes automatically.
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-bold text-foreground mt-8">Filing Accurate GSTR-3B and Maximizing ITC</h3>
              <p>
                Under CGST Rule 36(4) and Section 16(2)(aa), ITC claims are validated strictly against GSTR-2B. By running regular weekly or monthly checks with our matcher, Chartered Accountants and tax consultants can:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Identify suppliers who are collecting tax but neglecting to file their GSTR-1, permitting proactive supplier communication.</li>
                <li>Verify that no duplicate invoices are entered in the purchase ledger, avoiding double ITC claims that invite audit queries.</li>
                <li>Generate clear reports to block payments or hold tax fractions for defaulting vendors until they upload missing vouchers.</li>
              </ul>

              {/* FAQs */}
              <div className="mt-10 pt-8 border-t border-border/80 not-prose space-y-4">
                <h3 className="text-xl font-bold text-foreground">Frequently Asked Questions</h3>
                {offlineFaqs.map((faq, idx) => (
                  <div key={idx} className="p-4 border border-border bg-card rounded-xl">
                    <h4 className="text-xs sm:text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
                      <HelpCircle className="h-4 w-4 text-primary shrink-0" />
                      {faq.question}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed pl-6 border-l border-border">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>

              {/* Related Compliance Services */}
              <div className="mt-8 not-prose">
                <RelatedServicesSection
                  compact
                  title="Prefer Expert GST Filing & Notice Support?"
                  subtitle="Let TaxSolver handle GSTR-1/3B filings, DRC-01C replies, GST refunds, and monthly bookkeeping."
                  serviceKeys={[
                    "gst/return-filing",
                    "gst/notice-reply",
                    "gst/refund",
                    "accounting/bookkeeping",
                  ]}
                  viewAllHref="/services/gst"
                  viewAllLabel="All GST services"
                />
              </div>

              {/* Related Tools & Statutory Guides */}
              <div className="mt-8 pt-6 border-t border-border/80 not-prose">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                  Related Compliance Tools &amp; Statutory Guides
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Link
                    href="/drc-01c-notice"
                    className="p-4 rounded-xl border border-border bg-card/60 hover:border-primary/40 hover:bg-muted/40 transition-colors group"
                  >
                    <p className="text-xs font-bold text-foreground group-hover:text-primary">DRC-01C Notice Guide &rarr;</p>
                    <p className="text-[11px] text-muted-foreground mt-1">Rule 88D 7-day reply procedure &amp; DRC-03</p>
                  </Link>

                  <Link
                    href="/free-tools/itc-calculator"
                    className="p-4 rounded-xl border border-border bg-card/60 hover:border-primary/40 hover:bg-muted/40 transition-colors group"
                  >
                    <p className="text-xs font-bold text-foreground group-hover:text-primary">ITC Interest Calculator &rarr;</p>
                    <p className="text-[11px] text-muted-foreground mt-1">Section 50(3) 18% p.a. exposure matrix</p>
                  </Link>

                  <Link
                    href="/pricing"
                    className="p-4 rounded-xl border border-border bg-card/60 hover:border-primary/40 hover:bg-muted/40 transition-colors group"
                  >
                    <p className="text-xs font-bold text-foreground group-hover:text-primary">Automated GSP Cloud &rarr;</p>
                    <p className="text-[11px] text-muted-foreground mt-1">14-day free trial on Practitioner tier</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
