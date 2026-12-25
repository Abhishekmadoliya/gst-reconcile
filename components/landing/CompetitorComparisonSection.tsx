import Link from "next/link";
import { Check, Minus, ArrowRight } from "lucide-react";

export default function CompetitorComparisonSection() {
  const features = [
    {
      name: "Live GSTR-2B fetch via licensed GSP",
      taxsolver: true,
      others: true,
      excel: false,
    },
    {
      name: "Direct ERP import (Tally, Zoho, Busy)",
      taxsolver: true,
      others: true,
      excel: false,
    },
    {
      name: "Fuzzy delimiter and typo matching",
      taxsolver: true,
      others: false,
      excel: false,
    },
    {
      name: "Automated supplier follow-up drafts",
      taxsolver: true,
      others: false,
      excel: false,
    },
    {
      name: "Section 50 penalty diagnostics",
      taxsolver: true,
      others: false,
      excel: false,
    },
    {
      name: "Multi-client workspace for CA firms",
      taxsolver: true,
      others: true,
      excel: false,
    },
  ];

  const comparisonGuides = [
    {
      title: "ClearTax vs TaxSolver",
      tag: "Alternative guide",
      description:
        "Compare workflow architecture, published INR pricing, and stateless offline mode.",
      href: "/compare/cleartax-vs-taxsolver",
    },
    {
      title: "ExpressGST vs TaxSolver",
      tag: "Alternative guide",
      description:
        "Cloud-native reconciliation versus legacy Windows desktop setups and manual sync.",
      href: "/compare/expressgst-vs-taxsolver",
    },
    {
      title: "LEDGERS vs TaxSolver",
      tag: "Alternative guide",
      description:
        "Dedicated GSTR-2B reconciliation engine versus heavyweight accounting suites.",
      href: "/compare/ledgers-vs-taxsolver",
    },
  ];

  return (
    <section className="w-full py-16 lg:py-20 border-b border-border bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            Market benchmark
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium font-sans text-foreground tracking-[-0.02em]">
            TaxSolver compared with legacy tools
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
            Why growing CA firms move away from fragmented desktop utilities and
            error-prone Excel VLOOKUP sheets.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border-strong bg-card shadow-[var(--shadow-sm)]">
          <table className="w-full min-w-[540px] text-sm text-left border-collapse">
            <thead className="bg-surface-deep text-xs text-muted-foreground font-medium">
              <tr>
                <th className="px-6 py-3.5 border-b border-border w-2/5 font-medium">
                  Capability
                </th>
                <th className="px-6 py-3.5 border-b border-border w-1/5 text-center text-brand font-medium bg-brand-soft">
                  TaxSolver
                </th>
                <th className="px-6 py-3.5 border-b border-border w-1/5 text-center font-medium">
                  Legacy software
                </th>
                <th className="px-6 py-3.5 border-b border-border w-1/5 text-center font-medium">
                  Excel VLOOKUP
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {features.map((row) => (
                <tr key={row.name} className="hover:bg-surface-subtle transition-colors duration-150">
                  <td className="px-6 py-4 font-medium text-foreground text-[13px]">
                    {row.name}
                  </td>
                  <td className="px-6 py-4 text-center bg-brand-soft/60">
                    {row.taxsolver ? (
                      <Check className="h-4 w-4 stroke-[2] text-brand mx-auto" aria-label="Included" />
                    ) : (
                      <Minus className="h-4 w-4 stroke-[1.5] text-muted-foreground mx-auto" aria-label="Not included" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {row.others ? (
                      <Check className="h-4 w-4 stroke-[1.75] text-muted-foreground mx-auto" aria-label="Included" />
                    ) : (
                      <Minus className="h-4 w-4 stroke-[1.5] text-muted-foreground/60 mx-auto" aria-label="Not included" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {row.excel ? (
                      <Check className="h-4 w-4 stroke-[1.75] text-muted-foreground mx-auto" aria-label="Included" />
                    ) : (
                      <Minus className="h-4 w-4 stroke-[1.5] text-muted-foreground/60 mx-auto" aria-label="Not included" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Comparison Guide Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {comparisonGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="p-5 rounded-xl border border-border bg-card hover:border-border-strong transition-colors duration-150 group flex flex-col justify-between shadow-[var(--shadow-xs)]"
            >
              <div>
                <span className="text-xs font-mono text-muted-foreground">
                  {guide.tag}
                </span>
                <h3 className="text-sm font-medium text-foreground mt-2 group-hover:text-brand transition-colors duration-150">
                  {guide.title}
                </h3>
                <p className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed">
                  {guide.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border flex items-center gap-1 text-xs font-medium text-brand">
                <span>Read comparison</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
