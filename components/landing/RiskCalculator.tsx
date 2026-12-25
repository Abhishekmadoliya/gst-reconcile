"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldAlert, IndianRupee, Calculator, Info, ArrowRight } from "lucide-react";

export default function RiskCalculator() {
  const [itcVolume, setItcVolume] = useState<number>(2500000);
  const [mismatchRate, setMismatchRate] = useState<number>(8);
  const [daysDelayed, setDaysDelayed] = useState<number>(90);

  const itcAtRisk = (itcVolume * mismatchRate) / 100;
  const interestPenalty = (itcAtRisk * 0.18 * daysDelayed) / 365;

  const getRiskStatus = () => {
    if (mismatchRate >= 10 || itcAtRisk >= 100000) {
      return {
        label: "Critical risk",
        color: "text-alert bg-alert-bg border-alert/25",
        message:
          "GSTN triggers an automated DRC-01C notice for this discrepancy. Reply within 7 days to avoid restrictions on filing or GSTIN action.",
      };
    } else if (mismatchRate >= 5 || itcAtRisk >= 50000) {
      return {
        label: "Elevated risk",
        color: "text-warn bg-warn-bg border-warn/25",
        message:
          "Close to automated notice thresholds. Scrutiny risk rises during annual GSTR-9/9C reviews.",
      };
    } else {
      return {
        label: "Low risk",
        color: "text-success bg-success-bg border-success/25",
        message:
          "Discrepancy sits within typical tolerance limits. Standard monthly monitoring recommended.",
      };
    }
  };

  const riskStatus = getRiskStatus();

  return (
    <section
      id="risk-calculator"
      className="py-16 lg:py-20 border-b border-border bg-surface-subtle transition-colors duration-150"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            Section 50 CGST Act &middot; Rule 88D
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-foreground tracking-[-0.02em]">
            DRC-01C notice risk and penalty calculator
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
            Estimate exposure to Section 50 interest penalties and automated
            GSTN compliance intimations.
          </p>
        </div>

        <div className="border border-border-strong bg-card rounded-2xl shadow-[var(--shadow-md)] overflow-hidden">
          <div className="bg-surface-deep px-5 py-3.5 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <Calculator className="h-4 w-4 stroke-[1.5] text-muted-foreground" />
              <span>Compliance risk diagnostic</span>
            </div>
            <div className="text-xs font-mono text-muted-foreground">
              18% p.a. interest basis
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Inputs */}
            <div className="md:col-span-7 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-border space-y-7">
              <div>
                <div className="flex justify-between items-baseline mb-2.5 gap-2">
                  <label className="text-sm font-medium text-foreground">
                    Monthly ITC volume
                  </label>
                  <span className="text-sm font-mono font-medium text-brand ts-num">
                    ₹{itcVolume.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="10000000"
                  step="100000"
                  value={itcVolume}
                  onChange={(e) => setItcVolume(Number(e.target.value))}
                  className="w-full h-1.5 bg-surface-deep rounded-full appearance-none cursor-pointer accent-brand"
                />
                <div className="flex justify-between text-xs font-mono text-muted-foreground mt-2 ts-num">
                  <span>₹1L</span>
                  <span>₹50L</span>
                  <span>₹1Cr</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-2.5 gap-2">
                  <label className="text-sm font-medium text-foreground">
                    Estimated supplier mismatch rate
                  </label>
                  <span className="text-sm font-mono font-medium text-brand ts-num">
                    {mismatchRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="1"
                  value={mismatchRate}
                  onChange={(e) => setMismatchRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-surface-deep rounded-full appearance-none cursor-pointer accent-brand"
                />
                <div className="flex justify-between text-xs font-mono text-muted-foreground mt-2 ts-num">
                  <span>1% low</span>
                  <span>10% trigger</span>
                  <span>25% severe</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-2.5 gap-2">
                  <label className="text-sm font-medium text-foreground">
                    Average resolution delay
                  </label>
                  <span className="text-sm font-mono font-medium text-brand ts-num">
                    {daysDelayed} days
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="365"
                  step="15"
                  value={daysDelayed}
                  onChange={(e) => setDaysDelayed(Number(e.target.value))}
                  className="w-full h-1.5 bg-surface-deep rounded-full appearance-none cursor-pointer accent-brand"
                />
                <div className="flex justify-between text-xs font-mono text-muted-foreground mt-2 ts-num">
                  <span>15d</span>
                  <span>90d (1 qtr)</span>
                  <span>365d (1 yr)</span>
                </div>
              </div>
            </div>

            {/* Outputs */}
            <div className="md:col-span-5 p-6 sm:p-8 bg-surface-subtle flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="pb-4 border-b border-border">
                  <div className="text-xs text-muted-foreground">
                    Total ITC at risk
                  </div>
                  <div className="text-3xl font-medium text-foreground mt-1.5 flex items-center ts-num tracking-tight">
                    <IndianRupee className="h-5 w-5 stroke-[1.75] text-muted-foreground shrink-0 mr-0.5" />
                    {itcAtRisk.toLocaleString("en-IN", {
                      maximumFractionDigits: 0,
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <span>Section 50 interest penalty (18% p.a.)</span>
                    <span title="Interest under Section 50 of the CGST Act on wrongly availed and utilized ITC is calculated at 18% per annum.">
                      <Info className="h-3.5 w-3.5 stroke-[1.5] text-muted-foreground" />
                    </span>
                  </div>
                  <div className="text-2xl font-medium text-alert mt-1 flex items-center ts-num tracking-tight">
                    <IndianRupee className="h-4 w-4 stroke-[1.75] text-alert/80 shrink-0 mr-0.5" />
                    {interestPenalty.toLocaleString("en-IN", {
                      maximumFractionDigits: 0,
                    })}
                  </div>
                </div>

                <div className={`p-4 rounded-xl border ${riskStatus.color}`}>
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <ShieldAlert className="h-4 w-4 stroke-[1.5] shrink-0" />
                    <span>{riskStatus.label}</span>
                  </div>
                  <p className="text-xs leading-relaxed mt-1.5 opacity-95">
                    {riskStatus.message}
                  </p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed pt-4 border-t border-border">
                GST Portal triggers automated Form DRC-01C intimations under
                Rule 88D when GSTR-3B claims exceed GSTR-2B by more than 10%
                and ₹1,00,000.
              </p>
            </div>
          </div>

          <div className="bg-surface-deep px-5 sm:px-8 py-3.5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <span className="text-muted-foreground">
              Related compliance guides
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href="/drc-01c-notice"
                className="inline-flex items-center gap-1 font-medium text-brand hover:underline underline-offset-4"
              >
                <span>DRC-01C reply guide</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
              </Link>
              <Link
                href="/gst-late-fee-calculator"
                className="inline-flex items-center gap-1 font-medium text-brand hover:underline underline-offset-4"
              >
                <span>Late fee calculator</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
              </Link>
              <Link
                href="/free-tools/offline-reconciliation"
                className="inline-flex items-center gap-1 font-medium text-brand hover:underline underline-offset-4"
              >
                <span>Free offline matcher</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
