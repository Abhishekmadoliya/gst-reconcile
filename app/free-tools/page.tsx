import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";
import { ArrowRight, FileSpreadsheet, Calculator, Calendar, Scale, FileText, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "Free GST Tools for CAs & Tax Teams (2027) | TaxSolver",
  description:
    "Access free Indian GST compliance utilities: GSTR-2B reconciliation matcher, Section 50 ITC interest calculator, GST invoice generator, due date calendar, and late fee estimator.",
  alternates: {
    canonical: "https://www.taxsolver.in/free-tools",
  },
  openGraph: {
    title: "Free GST Tools for CAs & Tax Teams (2027) | TaxSolver",
    description:
      "Free GSTR-2B matching, ITC penalty diagnostics, GST invoice PDF generator, and FY 2026-27 filing calendar.",
    type: "website",
    url: "https://www.taxsolver.in/free-tools",
    images: ["/og-image.jpg"],
  },
};

const tools = [
  {
    title: "Free GSTR-2B Reconciliation Tool",
    description:
      "Match Excel/CSV purchase registers against portal GSTR-2B JSON or Excel with Levenshtein fuzzy matching and zero ledger database retention.",
    href: "/free-tools/offline-reconciliation",
    badge: "Most Popular",
    icon: <FileSpreadsheet className="h-5 w-5 text-primary" />,
  },
  {
    title: "GST ITC Mismatch & Section 50 Calculator",
    description:
      "Check Rule 88D DRC-01C trigger exposure and compute 18% p.a. statutory interest liability on excess ITC.",
    href: "/free-tools/itc-calculator",
    badge: "Rule 88D",
    icon: <Calculator className="h-5 w-5 text-emerald-500" />,
  },
  {
    title: "GST Due Date Calendar (FY 2026–27)",
    description:
      "Filter statutory due dates for GSTR-1, GSTR-3B, QRMP Group A/B, CMP-08, PMT-06, and GSTR-9/9C with CBIC overrides.",
    href: "/gst-due-date-calendar",
    badge: "FY 2026-27",
    icon: <Calendar className="h-5 w-5 text-indigo-500" />,
  },
  {
    title: "GST Late Fee & Interest Calculator",
    description:
      "Estimate Section 47 late fees with turnover caps and Section 50 interest with CGST/SGST/IGST challan split.",
    href: "/gst-late-fee-calculator",
    badge: "Sec 47 & 50",
    icon: <Scale className="h-5 w-5 text-amber-500" />,
  },
  {
    title: "Free GST Invoice Generator",
    description:
      "Create Rule 46 compliant GST tax invoices with auto CGST/SGST/IGST/Cess calculation and instant PDF printing.",
    href: "/invoice-generator",
    badge: "PDF Export",
    icon: <FileText className="h-5 w-5 text-blue-500" />,
  },
  {
    title: "DRC-01C Notice Reply Guide",
    description:
      "Step-by-step Part B response workflow for 7-day Rule 88D notices, acceptable reasons, and DRC-03 calculation.",
    href: "/drc-01c-notice",
    badge: "Compliance Guide",
    icon: <Wrench className="h-5 w-5 text-purple-500" />,
  },
];

export default function FreeToolsHubPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "TaxSolver Free GST Compliance Tools",
    "url": "https://www.taxsolver.in/free-tools",
    "description":
      "Free GST tools for Indian Chartered Accountants and businesses including GSTR-2B reconciliation, late fee calculator, due date calendar, and invoice generator.",
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Free Tools", url: "https://www.taxsolver.in/free-tools" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Free Tools</span>
          </nav>

          <h1 className="text-3xl md:text-5xl font-semibold font-sans tracking-tight mb-4">
            Free GST Compliance Tools for Indian CAs
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Run instant GSTR-2B matching, estimate DRC-01C and Section 47 penalties, track FY 2026–27 filing deadlines, and generate GST tax invoices at ₹0.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-colors flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-muted border border-border/60 flex items-center justify-center">
                    {tool.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                    {tool.badge}
                  </span>
                </div>
                <h2 className="text-base font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                  {tool.title}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-border/60 flex items-center text-xs font-bold text-primary">
                Open Tool <ArrowRight className="h-3.5 w-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        <section className="border-t border-border pt-14 space-y-6 text-left max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground">
            Monthly GST Compliance Workflow Using Free Utilities
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Chartered Accountants and finance controllers typically follow a three-stage monthly compliance routine between the 11th and 20th of each month. Start by checking statutory filing cutoffs in the{" "}
            <Link href="/gst-due-date-calendar" className="text-primary hover:underline font-semibold">
              GST Due Date Calendar
            </Link>{" "}
            to confirm GSTR-1 (11th), QRMP IFF (13th), GSTR-2B generation (14th), and GSTR-3B filing deadlines for Group A and Group B states.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Once GSTR-2B is generated on the 14th, reconcile downloaded JSON or Excel files against your Tally, Zoho Books, Busy, Marg, or SAP purchase register using our stateless{" "}
            <Link href="/free-tools/offline-reconciliation" className="text-primary hover:underline font-semibold">
              GSTR-2B Reconciliation Matcher
            </Link>. If discrepancies exist, run the numbers through the{" "}
            <Link href="/free-tools/itc-calculator" className="text-primary hover:underline font-semibold">
              ITC Mismatch &amp; Section 50 Calculator
            </Link>{" "}
            to evaluate whether the variance triggers a Rule 88D Form DRC-01C intimation (&gt;10% and &gt;₹1,00,000), and use the{" "}
            <Link href="/gst-late-fee-calculator" className="text-primary hover:underline font-semibold">
              Section 47 Late Fee Calculator
            </Link>{" "}
            for any delayed return estimates.
          </p>
          <div className="pt-4">
            <RelatedServicesSection
              compact
              title="Need Expert Filing or Registration Services?"
              subtitle="Go beyond free calculators—get CA-assisted GST registration, return filing, notice replies, ITR filing, company incorporation, and bookkeeping."
              serviceKeys={[
                "gst/registration",
                "gst/return-filing",
                "gst/notice-reply",
                "gst/refund",
                "income-tax/itr-filing",
                "income-tax/tds-return",
                "business-registration/private-limited",
                "accounting/bookkeeping",
              ]}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
