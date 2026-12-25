import Link from "next/link";
import {
  ShieldCheck,
  Cpu,
  Lock,
  CheckCircle2,
  FileSpreadsheet,
  ArrowRight,
} from "lucide-react";

export default function TestimonialsSection() {
  const architecturalPillars = [
    {
      icon: Cpu,
      title: "Normalized multi-ERP ingestion",
      badge: "Automated parsing",
      description:
        "Reconcile raw Excel and CSV purchase registers from Tally Prime, Zoho Books, Busy, Marg ERP, and SAP against GSTR-2B JSON without manual VLOOKUP formulas or column reformatting.",
      linkText: "Try free offline recon",
      linkHref: "/free-tools/offline-reconciliation",
    },
    {
      icon: Lock,
      title: "Zero cloud ledger retention",
      badge: "Stateless processing",
      description:
        "In the free reconciliation utility, purchase registers and GSTR-2B files travel over TLS, are matched statelessly in memory, and are discarded immediately with zero database storage.",
      linkText: "Read security architecture",
      linkHref: "/about-us",
    },
    {
      icon: ShieldCheck,
      title: "Section 16(2)(aa) and Rule 88D defense",
      badge: "Statutory checks",
      description:
        "Categorizes every mismatch into actionable buckets: Exact Matches, Tolerance Typo Matches, Missing in 2B, and ineligible Section 17(5) items before GSTR-3B filing.",
      linkText: "DRC-01C notice guide",
      linkHref: "/drc-01c-notice",
    },
    {
      icon: FileSpreadsheet,
      title: "Standardized CA audit workpapers",
      badge: "One-click export",
      description:
        "Export structured, multi-tab audit workpapers ready for client review and GST assessment records, complete with mismatch tags, supplier GSTINs, and head-wise tax splits.",
      linkText: "View pricing plans",
      linkHref: "/pricing",
    },
  ];

  return (
    <section className="w-full py-16 lg:py-20 bg-surface-subtle border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            Platform architecture
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium font-sans text-foreground tracking-[-0.02em]">
            Why tax professionals rely on TaxSolver
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
            Engineered for Indian Chartered Accountants, tax consultants, and
            enterprise finance teams who require deterministic accuracy and data
            privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {architecturalPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group bg-card border border-border p-6 sm:p-8 rounded-2xl shadow-[var(--shadow-xs)] hover:border-border-strong transition-colors duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="h-10 w-10 rounded-lg bg-surface-subtle border border-border flex items-center justify-center shrink-0 text-brand">
                      <Icon className="h-5 w-5 stroke-[1.5]" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground bg-surface-subtle border border-border px-2.5 py-1 rounded-md">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-medium text-foreground mb-2.5">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <Link
                    href={pillar.linkHref}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-brand hover:underline underline-offset-4"
                  >
                    <span>{pillar.linkText}</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet callout banner */}
        <div className="rounded-2xl border border-brand-border bg-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[var(--shadow-xs)]">
          <div className="space-y-1.5">
            <h3 className="text-base sm:text-lg font-medium text-foreground flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 stroke-[1.5] text-brand shrink-0" />
              <span>Start with pay-as-you-use credits</span>
            </h3>
            <p className="text-sm text-text-secondary">
              No monthly commitment required. Reconcile client GSTINs on demand
              with transparent per-run credits.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/pricing"
              className="inline-flex h-10 items-center justify-center px-4 text-[13px] font-medium rounded-lg border border-border-strong bg-background hover:bg-muted text-foreground transition-colors duration-150"
            >
              Compare plans
            </Link>
            <Link
              href="/register"
              className="inline-flex h-10 items-center justify-center px-5 text-[13px] font-medium rounded-lg bg-primary hover:opacity-90 text-primary-foreground transition-opacity duration-150"
            >
              Create account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
