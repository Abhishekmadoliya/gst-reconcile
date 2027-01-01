import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";
import { ArrowRight, LineChart, BookOpen, Briefcase, Layers, Building } from "lucide-react";

export const metadata: Metadata = {
  title: "Accounting ERP Integrations for GSTR-2B | TaxSolver",
  description:
    "Connect Tally Prime, Zoho Books, Busy Accounting, Marg ERP, and SAP purchase registers with TaxSolver for automated GSTR-2B reconciliation.",
  alternates: {
    canonical: "https://www.taxsolver.in/integrations",
  },
  openGraph: {
    title: "Accounting ERP Integrations for GSTR-2B | TaxSolver",
    description:
      "Auto-map raw purchase register exports from Tally Prime, Zoho Books, and Busy Accounting with GSTR-2B.",
    type: "website",
    url: "https://www.taxsolver.in/integrations",
    images: ["/og-image.jpg"],
  },
};

const integrations = [
  {
    title: "Tally Prime & Tally ERP 9",
    description:
      "Auto-parse Tally columnar purchase register and GSTR-2 annexure exports with zero manual header mapping.",
    href: "/integrations/tally",
    icon: <LineChart className="h-5 w-5 text-indigo-500" />,
  },
  {
    title: "Zoho Books",
    description:
      "Reconcile Zoho Books vendor bills and debit note spreadsheets directly against government GSTR-2B returns.",
    href: "/integrations/zoho-books",
    icon: <BookOpen className="h-5 w-5 text-blue-500" />,
  },
  {
    title: "Busy Accounting Software",
    description:
      "Ingest Busy GST purchase registers with multi-rate tax columns and detect IGST vs CGST/SGST head mismatches automatically.",
    href: "/integrations/busy-accounting",
    icon: <Briefcase className="h-5 w-5 text-amber-500" />,
  },
  {
    title: "Marg ERP",
    description:
      "Built for pharma and FMCG distributors to reconcile high-volume Marg purchase bills against GSTR-2B cleanly.",
    href: "/integrations/marg-erp",
    icon: <Layers className="h-5 w-5 text-emerald-500" />,
  },
  {
    title: "SAP ERP & Business One",
    description:
      "Match multi-branch corporate SAP purchase register exports across pan-India GSTINs with 7-year audit retention.",
    href: "/integrations/sap",
    icon: <Building className="h-5 w-5 text-sky-600" />,
  },
];

export default function IntegrationsHubPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Integrations", url: "https://www.taxsolver.in/integrations" },
        ]}
      />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Integrations</span>
          </nav>

          <h1 className="text-3xl md:text-5xl font-semibold font-sans tracking-tight mb-4">
            ERP &amp; Accounting Integrations
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Keep your clients&apos; existing accounting software. TaxSolver normalizes raw purchase register exports from India&apos;s top ERPs in seconds.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {integrations.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-colors flex flex-col justify-between text-left"
            >
              <div>
                <div className="h-11 w-11 rounded-lg bg-muted border border-border/60 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h2 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-border/60 flex items-center text-xs font-bold text-primary">
                View Integration <ArrowRight className="h-3.5 w-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Educational ERP Reconciliation Standards */}
        <section className="border-t border-border pt-14 space-y-8 text-left max-w-4xl mx-auto">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-foreground">
              How Purchase Register Exports Map to Statutory GSTR-2B Schemas
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every Indian accounting system formats purchase vouchers differently—Tally labels vendor names under <em>Particulars</em> and tax columns as <em>Integrated Tax / Central Tax / State Tax</em>, Zoho Books exports <em>Vendor GSTIN</em> and <em>Bill Number</em>, while SAP dumps use <em>Federal Tax ID</em> and <em>Posting Date</em>. Meanwhile, GSTN generates Form GSTR-2B using standardized schema keys (Supplier GSTIN <code>ctin</code>, Invoice No. <code>inum</code>, Date <code>idt</code>, Taxable Value <code>txval</code>, and split IGST/CGST/SGST).
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Manually normalizing multiple clients&apos; spreadsheets every month before the 20th GSTR-3B cutoff introduces column-order errors, missed credit notes (CDNR), and skipped invoice number prefixes. TaxSolver&apos;s ERP presets recognize each software&apos;s native Excel/CSV layout automatically and roll up multi-rate tax rows into unified invoice totals without forcing clients to switch accounting ERPs.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-foreground">Want to test an ERP purchase file before registering?</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Try the stateless GSTR-2B reconciliation tool with built-in Tally, Zoho, Busy, Marg, and SAP presets.
              </p>
            </div>
            <Link
              href="/free-tools/offline-reconciliation"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-xs font-bold text-primary-foreground shrink-0 gap-1.5"
            >
              Open Free 2B Matcher <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <RelatedServicesSection
            compact
            title="Need Managed Bookkeeping & Return Filing for Your ERP?"
            subtitle="Let TaxSolver handle monthly GST returns, bookkeeping, PF/ESI filings, and notice replies."
            serviceKeys={[
              "gst/return-filing",
              "accounting/bookkeeping",
              "gst/notice-reply",
              "accounting/pf-returns",
            ]}
          />
        </section>
      </main>
    </div>
  );
}
