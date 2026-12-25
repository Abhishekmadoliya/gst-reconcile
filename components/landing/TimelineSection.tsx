import { CalendarDays, AlertCircle, CheckCircle2 } from "lucide-react";

export default function TimelineSection() {
  const manualSteps = [
    {
      day: "14",
      title: "GSTR-2B released",
      body: "Log in to each client portal account, download JSON files manually, and convert raw JSON into spreadsheets.",
    },
    {
      day: "17",
      title: "Manual VLOOKUP matching",
      body: "Compare supplier GSTIN, invoice numbers, and tax heads in Excel. Typos and delimiter mismatches break formulas.",
    },
    {
      day: "19",
      title: "Late supplier follow-ups",
      body: "Chase missing invoices by phone or email too close to the filing cutoff for vendors to amend returns in time.",
    },
    {
      day: "20",
      title: "Rushed filing and notice risk",
      body: "File GSTR-3B with estimated ITC totals, raising the probability of automated DRC-01C mismatch notices.",
    },
  ];

  const autoSteps = [
    {
      day: "14",
      title: "Auto-fetch and normalize",
      body: "Connect via licensed GSP or upload GSTR-2B JSON with purchase registers for deterministic and fuzzy matching.",
    },
    {
      day: "15",
      title: "Structured supplier queue",
      body: "Group missing-in-2B invoices by supplier GSTIN and send discrepancy schedules early in the cycle.",
    },
    {
      day: "16",
      title: "GSTR-3B draft workpapers",
      body: "Review matched credits, Section 17(5) blocked items, and export Table 4 reconciliation schedules.",
    },
    {
      day: "17",
      title: "Verified filing before the 20th",
      body: "Finalize return submissions ahead of deadline with clear audit trails and lower Rule 88D exposure.",
    },
  ];

  return (
    <section className="py-16 lg:py-20 border-b border-border bg-background transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            Filing cycle workflow
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-foreground tracking-[-0.02em]">
            How your monthly GST cycle compares
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
            The difference between running manual VLOOKUP sheets on Day 19 and
            completing structured audits on Day 14.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Manual Path */}
          <div className="border border-border bg-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[var(--shadow-xs)]">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="h-4 w-4 stroke-[1.5] text-alert shrink-0" />
                  <h3 className="text-sm sm:text-base font-medium text-foreground">
                    Manual Excel process
                  </h3>
                </div>
                <span className="text-xs font-mono text-muted-foreground ts-num">
                  Days 14–20
                </span>
              </div>

              <div className="mt-6 space-y-6 relative border-l border-border pl-6 ml-3">
                {manualSteps.map((step) => (
                  <div key={step.day} className="relative">
                    <span className="absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-md bg-alert-bg border border-alert/25 text-xs font-mono font-medium text-alert ts-num">
                      {step.day}
                    </span>
                    <h4 className="text-sm font-medium text-foreground">
                      {step.title}
                    </h4>
                    <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 p-3.5 rounded-xl bg-surface-subtle border border-border flex items-center gap-2.5 text-xs text-text-secondary">
              <CalendarDays className="h-4 w-4 stroke-[1.5] text-alert shrink-0" />
              <span>Result: repeated last-minute VLOOKUP checks every filing cycle</span>
            </div>
          </div>

          {/* Autopilot Path */}
          <div className="border border-brand-border bg-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[var(--shadow-sm)]">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 stroke-[1.5] text-brand shrink-0" />
                  <h3 className="text-sm sm:text-base font-medium text-foreground">
                    TaxSolver workflow
                  </h3>
                </div>
                <span className="text-xs font-mono text-brand ts-num">
                  Days 14–17
                </span>
              </div>

              <div className="mt-6 space-y-6 relative border-l border-brand-border pl-6 ml-3">
                {autoSteps.map((step) => (
                  <div key={step.day} className="relative">
                    <span className="absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-md bg-brand-soft border border-brand-border text-xs font-mono font-medium text-brand ts-num">
                      {step.day}
                    </span>
                    <h4 className="text-sm font-medium text-foreground">
                      {step.title}
                    </h4>
                    <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 p-3.5 rounded-xl bg-brand-soft border border-brand-border flex items-center gap-2.5 text-xs text-foreground">
              <CheckCircle2 className="h-4 w-4 stroke-[1.5] text-brand shrink-0" />
              <span>Result: structured workpapers ready early with full audit logs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
