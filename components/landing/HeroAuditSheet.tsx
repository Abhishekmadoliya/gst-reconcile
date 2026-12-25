import { Check, FileCheck2, ShieldCheck } from "lucide-react";

const SUMMARY_ROWS = [
  {
    bucket: "Exact match",
    basis: "GSTIN + Inv no + Period",
    count: "398",
    itc: "₹17,94,100",
    status: "Cleared",
    tone: "success" as const,
  },
  {
    bucket: "Normalized match",
    basis: "Delimiter & typo tolerant",
    count: "14",
    itc: "₹48,500",
    status: "Review",
    tone: "neutral" as const,
  },
  {
    bucket: "Missing in GSTR-2B",
    basis: "Supplier GSTR-1 pending",
    count: "6",
    itc: "₹82,500",
    status: "Hold ITC",
    tone: "alert" as const,
  },
  {
    bucket: "Value variance",
    basis: "Books higher than 2B",
    count: "3",
    itc: "₹31,750",
    status: "Follow-up",
    tone: "warn" as const,
  },
];

const TONE_CLASS: Record<"success" | "warn" | "alert" | "neutral", string> = {
  success: "text-success bg-success-bg border-success/20",
  warn: "text-warn bg-warn-bg border-warn/25",
  alert: "text-alert bg-alert-bg border-alert/25",
  neutral: "text-text-secondary bg-surface-subtle border-border",
};

export default function HeroAuditSheet() {
  return (
    <div className="relative w-full max-w-[600px] lg:max-w-none mx-auto">
      {/* Subtle archival back sheet for tactile paper depth */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-x-3 -bottom-3 top-3 rounded-2xl border border-border bg-surface-deep/70 -z-0"
      />

      {/* Main Workpaper Sheet */}
      <figure
        aria-label="Illustrative GSTR-2B reconciliation workpaper summary"
        className="relative z-10 rounded-2xl border border-border-strong bg-card shadow-[var(--shadow-lg)] overflow-hidden"
      >
        {/* Top Letterhead Strip */}
        <div className="px-5 sm:px-6 py-4 bg-surface-subtle border-b border-border flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <FileCheck2 className="h-3.5 w-3.5 stroke-[1.5] text-brand shrink-0" />
              <span>Workpaper &middot; GSTR-2B vs Books</span>
            </div>
            <h2 className="text-base sm:text-lg font-medium text-foreground tracking-[-0.015em] leading-tight">
              Monthly ITC reconciliation summary
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-brand-border bg-brand-soft text-xs font-medium text-brand shrink-0">
            <Check className="h-3.5 w-3.5 stroke-[2]" />
            <span>Verified</span>
          </span>
        </div>

        {/* Entity & Period Metadata */}
        <div className="px-5 sm:px-6 py-3.5 border-b border-border grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 text-xs bg-card">
          <div className="min-w-0">
            <p className="text-muted-foreground">Client entity</p>
            <p className="font-medium text-foreground truncate mt-0.5">
              Apex Precision Eng. Pvt Ltd
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-muted-foreground">GSTIN</p>
            <p className="font-mono font-medium text-foreground truncate mt-0.5 ts-num">
              27AABCA4812F1Z5
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 flex sm:flex-col justify-between sm:justify-start sm:items-end">
            <p className="text-muted-foreground">Return period</p>
            <p className="font-mono font-medium text-foreground mt-0.5 ts-num">
              June 2026
            </p>
          </div>
        </div>

        {/* Key Figures Row (Strict 3-column hairline grid, numbers only) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border border-b border-border bg-card">
          <div className="px-5 sm:px-6 py-4">
            <p className="text-xs text-muted-foreground">Eligible ITC (matched)</p>
            <p className="text-xl font-medium text-foreground mt-1 font-mono ts-num tracking-tight">
              ₹18,42,600
            </p>
            <p className="text-xs text-muted-foreground mt-1 ts-num">
              412 invoices cleared
            </p>
          </div>

          <div className="px-5 sm:px-6 py-4">
            <p className="text-xs text-muted-foreground">Held / variance</p>
            <p className="text-xl font-medium text-foreground mt-1 font-mono ts-num tracking-tight">
              ₹1,14,250
            </p>
            <p className="text-xs text-muted-foreground mt-1 ts-num">
              9 invoices pending
            </p>
          </div>

          <div className="px-5 sm:px-6 py-4 bg-brand-soft/45">
            <p className="text-xs text-muted-foreground">DRC-01C status</p>
            <p className="text-xl font-medium text-brand mt-1 tracking-tight">
              Within limit
            </p>
            <p className="text-xs text-muted-foreground mt-1 ts-num">
              5.8% variance (&lt; 10%)
            </p>
          </div>
        </div>

        {/* Reconciliation Breakdown Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[440px] text-left border-collapse">
            <thead className="bg-surface-subtle text-xs text-muted-foreground">
              <tr>
                <th className="px-5 sm:px-6 py-2.5 font-medium border-b border-border">
                  Category
                </th>
                <th className="px-3 py-2.5 font-medium border-b border-border text-right">
                  Inv.
                </th>
                <th className="px-3 py-2.5 font-medium border-b border-border text-right">
                  ITC amount
                </th>
                <th className="px-5 sm:px-6 py-2.5 font-medium border-b border-border text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13px]">
              {SUMMARY_ROWS.map((row) => (
                <tr key={row.bucket} className="bg-card">
                  <td className="px-5 sm:px-6 py-3">
                    <p className="font-medium text-foreground leading-snug">
                      {row.bucket}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {row.basis}
                    </p>
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-muted-foreground ts-num">
                    {row.count}
                  </td>
                  <td className="px-3 py-3 text-right font-mono font-medium text-foreground ts-num whitespace-nowrap">
                    {row.itc}
                  </td>
                  <td className="px-5 sm:px-6 py-3 text-right whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-medium ${TONE_CLASS[row.tone]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Statutory Total / Footer */}
        <div className="px-5 sm:px-6 py-4 bg-surface-deep border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 stroke-[1.5] text-brand shrink-0" />
            <span>Table 4A(5) net eligible ITC &middot; Illustrative workpaper</span>
          </div>
          <div className="text-sm font-mono font-medium text-foreground ts-num">
            ₹18,42,600
          </div>
        </div>
      </figure>

      {/* Quiet caption beneath sheet */}
      <div className="mt-4 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
        <span>Tally Prime + GSTR-2B JSON</span>
        <span>CGST Rule 88D &middot; Sec 16(2)(aa)</span>
      </div>
    </div>
  );
}
