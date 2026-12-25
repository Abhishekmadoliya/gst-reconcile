import { Building2, Briefcase, Landmark } from "lucide-react";

export default function TargetAudienceSection() {
  const segments = [
    {
      icon: Building2,
      title: "CA firms",
      painPoint: "Managing 30+ client GSTINs across different ERPs.",
      solution:
        "Multi-client workspace, standardized import from Tally, Zoho, and Busy, and structured supplier discrepancy schedules that replace repetitive VLOOKUPs.",
    },
    {
      icon: Briefcase,
      title: "Corporate finance teams",
      painPoint: "High invoice volume locking up working capital in unclaimed ITC.",
      solution:
        "Fast matching engine built for 10,000+ rows. Identify exactly which vendors are holding back eligible credits each month.",
    },
    {
      icon: Landmark,
      title: "SME business owners",
      painPoint: "Unexpected DRC-01C notices caused by ITC mismatches.",
      solution:
        "Check every return before filing GSTR-3B. Connect directly via GSP, reconcile records early, and maintain clean workpapers.",
    },
  ];

  return (
    <section className="w-full py-16 lg:py-20 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            Built for Indian tax teams
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium font-sans text-foreground tracking-[-0.02em]">
            Built for scale, designed for accuracy
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
            Whether you manage one GSTIN or a hundred client ledgers, TaxSolver
            adapts to your filing workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {segments.map((segment) => {
            const Icon = segment.icon;
            return (
              <div
                key={segment.title}
                className="p-6 sm:p-7 border border-border rounded-2xl bg-card shadow-[var(--shadow-xs)] hover:border-border-strong transition-colors duration-150 flex flex-col"
              >
                <div className="h-10 w-10 rounded-lg bg-surface-subtle border border-border flex items-center justify-center mb-5 text-brand">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-medium text-foreground mb-4">
                  {segment.title}
                </h3>
                <div className="space-y-4 mt-auto">
                  <div className="pb-4 border-b border-border">
                    <p className="text-xs text-muted-foreground mb-1">
                      The challenge
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {segment.painPoint}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">
                      How TaxSolver helps
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {segment.solution}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
