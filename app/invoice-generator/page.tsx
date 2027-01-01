import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, CheckCircle2, ArrowRight } from "lucide-react";
import InvoiceGeneratorClient from "./InvoiceGeneratorClient";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";

export const metadata: Metadata = {
  title: "Free GST Invoice Generator Online (PDF) | TaxSolver",
  description:
    "Create GST-compliant tax invoices online for free. Auto-calculates CGST, SGST, IGST, and cess. Download and print PDF invoices instantly with custom branding.",
  alternates: {
    canonical: "https://www.taxsolver.in/invoice-generator",
  },
  openGraph: {
    title: "Free GST Invoice Generator Online (PDF) | TaxSolver",
    description:
      "Generate compliant GST tax invoices with auto CGST, SGST & IGST calculation. Free online tool by TaxSolver.",
    type: "website",
    url: "https://www.taxsolver.in/invoice-generator",
    images: ["/og-image.jpg"],
  },
};

const invoiceFaqs = [
  {
    question: "What details are mandatory on a GST tax invoice under Rule 46?",
    answer:
      "Under Rule 46 of the CGST Rules, 2017, a valid GST tax invoice must include supplier name, address and GSTIN, a consecutive serial invoice number, date of issue, recipient name and GSTIN (for registered B2B buyers), Place of Supply, HSN/SAC code, taxable value, rate and amount of CGST/SGST/IGST/Cess, and signature.",
  },
  {
    question: "When should I charge CGST + SGST vs IGST on a GST invoice?",
    answer:
      "Charge CGST + SGST (split equally, e.g., 9% + 9%) for intra-state supplies where the supplier state and Place of Supply are the same. Charge IGST (e.g., 18%) for inter-state supplies.",
  },
  {
    question: "Is my invoice data stored on TaxSolver servers?",
    answer:
      "No. Drafts saved via the 'Save Invoice' button are stored strictly in your browser's localStorage for convenience and never uploaded to external servers.",
  },
  {
    question: "How can buyers avoid ITC mismatches from invoice numbers?",
    answer:
      "Use clean, consistent invoice numbering without trailing spaces or variable delimiters (like mixing INV-01 and INV/01) so your customers' GSTR-2B reconciliation matches cleanly.",
  },
];

export default function InvoiceGeneratorPage() {
  const applicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "TaxSolver Free GST Invoice Generator",
    "url": "https://www.taxsolver.in/invoice-generator",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR",
    },
    "description":
      "Free web-based GST invoice generator tool to create, calculate taxes, and print PDF tax invoices compliant with Indian GST laws.",
    "featureList": [
      "Auto CGST and SGST tax calculation",
      "IGST and Cess support",
      "Company logo upload and custom color themes",
      "Number-to-words currency formatting in Indian Rupees",
      "Print-ready PDF export",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": invoiceFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Free Tools", url: "https://www.taxsolver.in/free-tools" },
          { name: "GST Invoice Generator", url: "https://www.taxsolver.in/invoice-generator" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(applicationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <InvoiceGeneratorClient />

      {/* Server-rendered Rule 46 Compliance Guide & FAQs */}
      <section className="border-t border-border bg-muted/20 py-16 text-left no-print">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold font-sans tracking-tight mb-3">
              Rule 46 GST Tax Invoice Requirements in India
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Issuing properly formatted B2B GST tax invoices ensures your customers can cleanly reconcile their purchase registers against <strong>Form GSTR-2B</strong> and claim uninterrupted Input Tax Credit under <strong>Section 16(2)(aa)</strong>.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
              <h3 className="text-xs font-bold text-foreground uppercase flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Mandatory Supplier &amp; Buyer GSTIN
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Accurate 15-digit GSTINs and Place of Supply state determine whether IGST or CGST + SGST applies on B2B transactions.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
              <h3 className="text-xs font-bold text-foreground uppercase flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Consistent Serial Numbering
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Keep invoice numbers within 16 characters using alphanumeric hyphens or slashes consistently across books and GSTR-1 uploads.
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h2 className="text-xl font-bold text-foreground">Frequently Asked Questions</h2>
            {invoiceFaqs.map((faq, idx) => (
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

          <div className="p-5 rounded-xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-foreground">Need to match incoming vendor tax invoices against GSTR-2B?</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Try our free GSTR-2B reconciliation matcher or calculate Section 50 ITC interest risk.</p>
            </div>
            <Link
              href="/free-tools/offline-reconciliation"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground shrink-0 gap-1.5"
            >
              Reconcile GSTR-2B <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <RelatedServicesSection
            compact
            title="Setting Up Billing & GST Compliance for Your Business?"
            subtitle="Register your GSTIN, protect your brand name, formalize your business entity, or outsource monthly bookkeeping."
            serviceKeys={[
              "gst/registration",
              "business-registration/proprietorship",
              "licences/trademark",
              "accounting/bookkeeping",
            ]}
          />
        </div>
      </section>
    </>
  );
}
