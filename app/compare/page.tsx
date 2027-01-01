import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";
import { ArrowRight, Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "Compare GST Reconciliation Software (2027) | TaxSolver",
  description:
    "Compare TaxSolver against ClearTax, ExpressGST, and LEDGERS on GSTR-2B reconciliation speed, fuzzy matching, supplier follow-ups, and CA firm pricing.",
  alternates: {
    canonical: "https://www.taxsolver.in/compare",
  },
  openGraph: {
    title: "Compare GST Reconciliation Software (2027) | TaxSolver",
    description:
      "Side-by-side benchmarks of TaxSolver vs ClearTax, ExpressGST, and LEDGERS.",
    type: "website",
    url: "https://www.taxsolver.in/compare",
    images: ["/og-image.jpg"],
  },
};

const comparisons = [
  {
    title: "ClearTax vs TaxSolver",
    badge: "ClearTax Alternative",
    description:
      "Compare transparent flat INR pricing (starting ₹9,999/yr), stateless free reconciliation, Levenshtein fuzzy typo resolution, and WhatsApp follow-ups against ClearTax.",
    href: "/compare/cleartax-vs-taxsolver",
  },
  {
    title: "ExpressGST vs TaxSolver",
    badge: "ExpressGST Alternative",
    description:
      "Compare cloud browser accessibility with no Windows desktop installation, fuzzy invoice matching, and open free GST calculators against ExpressGST.",
    href: "/compare/expressgst-vs-taxsolver",
  },
  {
    title: "LEDGERS vs TaxSolver",
    badge: "LEDGERS Alternative",
    description:
      "Keep using Tally Prime, Busy, or Zoho Books while adding a dedicated multi-GSTIN GSTR-2B matching workflow and Rule 88D diagnostics.",
    href: "/compare/ledgers-vs-taxsolver",
  },
];

export default function CompareHubPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Compare", url: "https://www.taxsolver.in/compare" },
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
            <span className="text-foreground">Compare</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-4">
            <Scale className="h-3.5 w-3.5" />
            GST Software Benchmarks
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold font-sans tracking-tight mb-4">
            Compare GST Reconciliation Platforms
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Evaluate how TaxSolver compares against legacy Indian GST filing and reconciliation platforms across speed, accuracy, ERP compatibility, and CA firm ROI.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {comparisons.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-colors flex flex-col justify-between text-left"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
                <h2 className="text-lg font-bold text-foreground mt-4 mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-border/60 flex items-center text-xs font-bold text-primary">
                Read Comparison <ArrowRight className="h-3.5 w-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        <section className="border-t border-border pt-14 space-y-6 text-left max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground">
            How CA Practices Should Evaluate GST Reconciliation Software in India
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Since Section 16(2)(aa) and Rule 88D (Form DRC-01C) made strict GSTR-2B vs GSTR-3B alignment mandatory, Chartered Accountants and corporate finance teams look beyond basic return-filing dashboards. Key evaluation criteria include whether a tool handles ERP formatting variations without forcing manual column mapping, catches Levenshtein invoice typos (such as slash vs hyphen mismatches), flags Section 17(5) ineligible ITC cleanly, and avoids switching away from Tally Prime or Busy.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
              <h3 className="font-bold text-foreground">Dedicated Engine vs Full Accounting Suite</h3>
              <p className="text-muted-foreground leading-relaxed">
                Firms whose clients already maintain books in Tally, Zoho Books, Marg, or SAP typically prefer a focused reconciliation layer rather than migrating every client onto a new accounting ledger.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
              <h3 className="font-bold text-foreground">Stateless Testing &amp; Statutory Utilities</h3>
              <p className="text-muted-foreground leading-relaxed">
                Before onboarding multi-client portfolios, practitioners can evaluate formatting behavior using TaxSolver&apos;s{" "}
                <Link href="/free-tools/offline-reconciliation" className="text-primary hover:underline font-semibold">
                  stateless GSTR-2B reconciliation tool
                </Link>{" "}
                or review our{" "}
                <Link href="/reports/gst-reconciliation-benchmark-2026" className="text-primary hover:underline font-semibold">
                  statutory mismatch framework
                </Link>.
              </p>
            </div>
          </div>
          <div className="pt-4">
            <RelatedServicesSection
              compact
              title="Pair Reconciliation Software With Managed Tax Services"
              subtitle="Get guided GST return filing, notice reply drafting, refund claims, and monthly bookkeeping alongside TaxSolver."
              serviceKeys={[
                "gst/return-filing",
                "gst/notice-reply",
                "gst/refund",
                "accounting/bookkeeping",
              ]}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
