import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, HelpCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import CalenderClient from "@/components/dueDateCalender/calenderClient";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";

export const metadata: Metadata = {
  title: "GST Due Date Calendar FY 2026-27 | Free Tool | TaxSolver",
  description:
    "Interactive GST due date calendar for FY 2026-27 covering GSTR-1, GSTR-3B, CMP-08, GSTR-4, GSTR-7, GSTR-9, GSTR-9C and PMT-06 with CBIC extension overrides.",
  alternates: {
    canonical: "https://www.taxsolver.in/gst-due-date-calendar",
  },
  openGraph: {
    title: "GST Due Date Calendar FY 2026-27 | Free Tool | TaxSolver",
    description:
      "Track all GST return filing deadlines in India by return type, taxpayer category, turnover bracket, and QRMP state group.",
    type: "website",
    url: "https://www.taxsolver.in/gst-due-date-calendar",
    images: ["/og-image.jpg"],
  },
};

const calendarFaqs = [
  {
    question: "What is the monthly due date for GSTR-1 and GSTR-3B in FY 2026-27?",
    answer:
      "For regular taxpayers with turnover above ₹5 Crore (or opting for monthly filing), GSTR-1 is due on the 11th of the following month and GSTR-3B is due on the 20th of the following month.",
  },
  {
    question: "What are the QRMP state Group A and Group B due dates for GSTR-3B?",
    answer:
      "Under the Quarterly Return Monthly Payment (QRMP) scheme (turnover up to ₹5 Crore), Group A states (such as Maharashtra, Karnataka, Gujarat, Tamil Nadu, Telangana, Kerala, MP, Chhattisgarh) file GSTR-3B by the 22nd of the month following the quarter. Group B states (including Delhi, UP, Haryana, Rajasthan, Punjab, West Bengal, Bihar) file by the 24th.",
  },
  {
    question: "When is GSTR-2B generated every month?",
    answer:
      "GSTR-2B is a static auto-drafted Input Tax Credit statement generated on the 14th of every month after the GSTR-1 (11th) and IFF (13th) supplier cutoffs.",
  },
  {
    question: "What is the due date for GSTR-9 and GSTR-9C annual returns?",
    answer:
      "Both Form GSTR-9 (annual return for turnover above ₹2 Crore) and Form GSTR-9C (reconciliation statement for turnover above ₹5 Crore) are due by 31st December following the end of the financial year.",
  },
];

const standardSchedule = [
  { form: "GSTR-1 (Monthly)", applicability: "Turnover > ₹5 Cr or Monthly opt-in", due: "11th of next month" },
  { form: "IFF (QRMP B2B)", applicability: "QRMP taxpayers (Month 1 & 2 of quarter)", due: "13th of next month" },
  { form: "GSTR-1 (QRMP)", applicability: "Turnover ≤ ₹5 Cr (Quarter end)", due: "13th after quarter end" },
  { form: "GSTR-2B Generation", applicability: "Static ITC statement for all regular filers", due: "14th of every month" },
  { form: "GSTR-3B (Monthly)", applicability: "Monthly regular filers", due: "20th of next month" },
  { form: "GSTR-3B (QRMP Group A / B)", applicability: "Quarterly filers by state group", due: "22nd / 24th after quarter" },
  { form: "PMT-06 Challan", applicability: "QRMP monthly tax payment (M1 & M2)", due: "25th of next month" },
  { form: "CMP-08", applicability: "Composition dealers (Quarterly)", due: "18th after quarter end" },
  { form: "GSTR-9 & GSTR-9C", applicability: "Annual return (>₹2 Cr) & Recon (>₹5 Cr)", due: "31st December of next FY" },
];

export default function GstDueDateCalendarPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "GST Due Date Calendar FY 2026-27",
    "description":
      "Interactive GST due date calendar covering GSTR-1, GSTR-3B, CMP-08, GSTR-4, GSTR-7, GSTR-9, GSTR-9C and PMT-06.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "url": "https://www.taxsolver.in/gst-due-date-calendar",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": calendarFaqs.map((faq) => ({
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
          { name: "GST Due Date Calendar", url: "https://www.taxsolver.in/gst-due-date-calendar" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="flex-1 w-full pt-12 md:pt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/free-tools" className="hover:text-primary transition-colors">Free Tools</Link>
            <span>/</span>
            <span className="text-foreground">GST Due Date Calendar</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-3">
            <Calendar className="h-3.5 w-3.5" />
            FY 2026–27 Compliance Calendar
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold font-sans tracking-tight mb-4">
            GST Due Date Calendar (FY 2026–27)
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Track GSTR-1, GSTR-3B, QRMP, CMP-08, PMT-06, and GSTR-9/9C return due dates across India. Filter by return type, taxpayer category, turnover bracket, and state group.
          </p>
        </div>

        <div className="max-w-5xl mx-auto pb-16 px-4 sm:px-6">
          <CalenderClient />
        </div>

        {/* Static Reference Schedule for SEO & Quick Scan */}
        <section className="border-t border-border bg-muted/20 py-16 text-left">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold font-sans tracking-tight mb-3">
                Standard Statutory GST Return Schedule in India
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Missing a GST cutoff triggers automatic daily late fees under Section 47 and 18% per annum interest under Section 50. Keep this baseline statutory schedule handy alongside our interactive filter above.
              </p>
            </div>

            <div className="overflow-x-auto border border-border rounded-xl bg-card">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-muted/60 border-b border-border text-[11px] uppercase font-bold text-foreground">
                  <tr>
                    <th className="py-3 px-4">GST Return / Form</th>
                    <th className="py-3 px-4">Applicability</th>
                    <th className="py-3 px-4">Statutory Due Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted-foreground">
                  {standardSchedule.map((row) => (
                    <tr key={row.form} className="hover:bg-muted/20">
                      <td className="py-3 px-4 font-bold text-foreground whitespace-nowrap">{row.form}</td>
                      <td className="py-3 px-4">{row.applicability}</td>
                      <td className="py-3 px-4 font-semibold text-foreground whitespace-nowrap">{row.due}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-5 rounded-xl border border-primary/20 bg-primary/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Reconcile GSTR-2B between the 14th and 20th without manual VLOOKUPs
                </h3>
                <p className="text-xs text-muted-foreground">
                  Estimate late fee penalties or run an instant GSTR-2B vs purchase register check before filing GSTR-3B.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link
                  href="/gst-late-fee-calculator"
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-3.5 text-xs font-semibold hover:bg-muted transition-colors"
                >
                  Late Fee Calculator
                </Link>
                <Link
                  href="/free-tools/offline-reconciliation"
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground shadow hover:bg-primary/90 transition-colors gap-1.5"
                >
                  Free 2B Matcher <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related Compliance Services */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-8">
          <RelatedServicesSection
            compact
            title="Never Miss a Statutory Filing Deadline"
            subtitle="Outsource recurring GST, TDS, ITR, and PF/ESI return filings to TaxSolver's compliance team."
            serviceKeys={[
              "gst/return-filing",
              "income-tax/tds-return",
              "income-tax/itr-filing",
              "accounting/pf-returns",
            ]}
          />
        </section>

        {/* FAQs */}
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 text-left">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {calendarFaqs.map((faq, i) => (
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
