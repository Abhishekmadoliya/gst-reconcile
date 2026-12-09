"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import { useDashboardStore } from "@/store/useDashboardStore";
import { formatINR } from "@/lib/utils";
import {
  BarChart3,
  FileDown,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Building2,
  Clock,
  ShieldAlert,
  Search,
  Send,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

type ReportTab = "overview" | "vendors" | "aging";

export default function ReportsPage() {
  const { selectedGstinId } = useDashboardStore();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<ReportTab>("overview");
  const [isExporting, setIsExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [vendorSearch, setVendorSearch] = useState("");
  const [rule37Only, setRule37Only] = useState(false);

  const { data: itcSummaryRes, isLoading: isSummaryLoading } = useQuery({
    queryKey: ["analytics", "itc-summary", selectedGstinId],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/analytics/itc-summary`, {
        params: { gstinId: selectedGstinId || undefined },
      });
      return res.data;
    },
  });

  const { data: breakdownRes, isLoading: isBreakdownLoading } = useQuery({
    queryKey: ["analytics", "category-breakdown", selectedGstinId],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/analytics/category-breakdown`, {
        params: { gstinId: selectedGstinId || undefined },
      });
      return res.data;
    },
  });

  const { data: vendorRes, isLoading: isVendorsLoading } = useQuery({
    queryKey: ["analytics", "vendor-summary", selectedGstinId, vendorSearch],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/analytics/vendor-summary`, {
        params: {
          gstinId: selectedGstinId || undefined,
          search: vendorSearch.trim() || undefined,
          limit: 50,
        },
      });
      return res.data;
    },
    enabled: activeTab === "vendors",
  });

  const { data: agingRes, isLoading: isAgingLoading } = useQuery({
    queryKey: ["reconcile", "aging-report", selectedGstinId, rule37Only],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/reconcile/aging-report`, {
        params: {
          gstinId: selectedGstinId || undefined,
          status: "pending",
          rule37Only: rule37Only || undefined,
          limit: 50,
        },
      });
      return res.data;
    },
    enabled: activeTab === "aging",
  });

  const rolloverStatusMutation = useMutation({
    mutationFn: async ({ entryId, status }: { entryId: string; status: "resolved" | "reversed" }) => {
      const res = await api.post(`${API_URL}/api/reconcile/aging-report/${entryId}/status`, {
        status,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reconcile", "aging-report"] });
    },
  });

  const itcSummary = itcSummaryRes?.data || [];
  const breakdown = breakdownRes?.data;
  const vendorRows = vendorRes?.data || [];
  const agingReport = agingRes?.data;

  const handleExport = async (format: "xlsx" | "csv" = "xlsx") => {
    try {
      setIsExporting(true);
      setExportNotice(null);

      const historyRes = await api.get(`${API_URL}/api/reconcile/history`, {
        params: {
          page: 1,
          limit: 10,
          gstinId: selectedGstinId || undefined,
        },
      });

      const jobs = historyRes.data?.data || [];
      const completedJob = jobs.find((j: any) => j.status === "done") || jobs[0];

      if (!completedJob) {
        setExportNotice({
          type: "error",
          text: "No completed reconciliation job found to export. Run a reconciliation first.",
        });
        return;
      }

      const res = await api.get(`${API_URL}/api/reconcile/${completedJob.id}/export`, {
        params: { format },
        responseType: "blob",
      });

      const mime =
        format === "csv"
          ? "text/csv;charset=utf-8;"
          : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
      const blob = new Blob([res.data], { type: mime });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `reconciliation-audit-${completedJob.period || "export"}.${format}`;
      document.body.appendChild(link);
      link.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);

      setExportNotice({
        type: "success",
        text: `Exported ${format.toUpperCase()} report for period ${completedJob.period}.`,
      });
    } catch (err: any) {
      setExportNotice({
        type: "error",
        text: err?.response?.data?.error?.message || "Failed to export report. Please try again.",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const COLORS = ["#10b981", "#fbbf24", "#60a5fa", "#f87171", "#a78bfa"];
  const totalInv = breakdown?.totalInvoices || 0;
  const pct = (n: number) => (totalInv > 0 ? Math.round((n / totalInv) * 100) : 0);

  const pieData = breakdown?.hasData
    ? [
        { name: "Matched", value: breakdown.matchedCount, pct: pct(breakdown.matchedCount) },
        { name: "Amount Mismatch", value: breakdown.amountMismatchCount, pct: pct(breakdown.amountMismatchCount) },
        { name: "Missing Books (2B Only)", value: breakdown.in2bNotBooksCount, pct: pct(breakdown.in2bNotBooksCount) },
        { name: "Missing GSTR-2B", value: breakdown.inBooksNot2bCount, pct: pct(breakdown.inBooksNot2bCount) },
        {
          name: "Head / Possible",
          value: (breakdown.headMismatchCount || 0) + (breakdown.possibleMatchCount || 0),
          pct: pct((breakdown.headMismatchCount || 0) + (breakdown.possibleMatchCount || 0)),
        },
      ].filter((d) => d.value > 0)
    : [];

  const barData = itcSummary
    .map((item: any) => ({
      period: item.period,
      Matched: item.itcMatched,
      AtRisk: item.itcAtRisk,
      Unclaimed: item.itcUnclaimed,
    }))
    .reverse();

  return (
    <div className="space-y-6 text-left">
      <div className="p-5 bg-card border border-border rounded-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
            <BarChart3 className="h-4.5 w-4.5 text-primary" /> Analytics, Vendor Rollup &amp; Rule 37 Aging
          </h2>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            Real compliance health scores, supplier-level ITC risk breakdown, and 180-day Rule 37 rollover tracking.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport("csv")}
            disabled={isExporting}
            className="flex items-center gap-1.5 border border-border bg-background hover:bg-muted text-foreground text-[10px] font-bold uppercase tracking-wider py-2 px-3 rounded-sm cursor-pointer transition-colors disabled:opacity-50"
          >
            CSV Export <FileDown className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => handleExport("xlsx")}
            disabled={isExporting}
            className="flex items-center gap-1.5 bg-primary hover:bg-primary/95 text-primary-foreground text-[10px] font-bold uppercase tracking-wider py-2 px-4 rounded-sm shadow cursor-pointer transition-colors disabled:opacity-50"
          >
            {isExporting ? (
              <>
                Exporting... <Loader2 className="h-4 w-4 animate-spin" />
              </>
            ) : (
              <>
                Export Excel <FileDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-1 border-b border-border pb-2">
        {(
          [
            { key: "overview", label: "Overview & Trends", icon: BarChart3 },
            { key: "vendors", label: "Vendor-Wise Summary", icon: Building2 },
            { key: "aging", label: "Rollover & Rule 37 Aging (180d)", icon: Clock },
          ] as const
        ).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
              activeTab === key
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted/40"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {exportNotice && (
        <div
          className={`p-3 border rounded-sm text-xs flex items-center justify-between gap-2 ${
            exportNotice.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
              : "bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400"
          }`}
        >
          <div className="flex items-center gap-2">
            {exportNotice.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span className="font-semibold">{exportNotice.text}</span>
          </div>
          <button
            onClick={() => setExportNotice(null)}
            className="text-[10px] font-bold uppercase underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: Overview & Trends */}
      {activeTab === "overview" && (
        <>
          {isSummaryLoading || isBreakdownLoading ? (
            <div className="p-12 text-center bg-card border border-border rounded-sm">
              <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground mb-2" />
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">
                Computing real audit analytics...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Real Category Breakdown Donut */}
              <div className="p-4 bg-card border border-border rounded-sm">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
                  Audit Mismatch Breakdown
                </h3>
                {!breakdown?.hasData ? (
                  <div className="h-56 flex flex-col items-center justify-center text-center border border-dashed border-border rounded-sm bg-muted/10 px-4">
                    <BarChart3 className="h-6 w-6 text-muted-foreground/40 mb-2" />
                    <p className="text-xs font-bold text-foreground">No completed reconciliations yet</p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      Run a reconciliation to view real compliance scores &amp; category split.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="h-56 w-full text-[10px] font-mono relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {pieData.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(val: any, _name: any, item: any) => [`${val} invoices (${item.payload.pct}%)`, item.payload.name]} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-lg font-bold">{breakdown.healthScore}%</span>
                        <span className="text-[8px] text-muted-foreground font-bold uppercase">Health score</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {pieData.map((d, i) => (
                        <div key={d.name} className="flex items-center gap-1.5 text-[10px]">
                          <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                          <span className="text-muted-foreground truncate">
                            {d.name} ({d.pct}%)
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Real Month-over-Month ITC Trends */}
              <div className="lg:col-span-2 p-4 bg-card border border-border rounded-sm">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
                  ITC Reconciliation Trends
                </h3>
                {barData.length === 0 ? (
                  <div className="h-56 flex flex-col items-center justify-center text-center border border-dashed border-border rounded-sm bg-muted/10 px-4">
                    <p className="text-xs font-bold text-foreground">No period history recorded</p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      Completed monthly reconciliation jobs will plot Matched vs At-Risk vs Unclaimed ITC trends here.
                    </p>
                  </div>
                ) : (
                  <div className="h-56 w-full text-[9px] font-mono">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData}>
                        <CartesianGrid strokeDasharray="2 2" stroke="var(--border)" />
                        <XAxis dataKey="period" stroke="#64748b" />
                        <YAxis stroke="#64748b" tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                        <Tooltip formatter={(val: any) => formatINR(Number(val) || 0)} />
                        <Legend />
                        <Bar dataKey="Matched" fill="#10b981" stackId="a" />
                        <Bar dataKey="AtRisk" fill="#fbbf24" stackId="a" />
                        <Bar dataKey="Unclaimed" fill="#60a5fa" stackId="a" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* TAB 2: Vendor-Wise Summary */}
      {activeTab === "vendors" && (
        <div className="bg-card border border-border rounded-sm p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Supplier Compliance &amp; ITC Risk Rollup
              </h3>
              <p className="text-[10px] text-muted-foreground">
                Ranked by ITC at Risk — spot non-filing vendors before GSTR-3B filing.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search vendor name or GSTIN..."
                value={vendorSearch}
                onChange={(e) => setVendorSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 border border-border bg-background text-xs rounded-sm text-foreground"
              />
            </div>
          </div>

          {isVendorsLoading ? (
            <div className="py-12 text-center">
              <Loader2 className="h-5 w-5 animate-spin mx-auto text-muted-foreground" />
            </div>
          ) : vendorRows.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-border rounded-sm text-xs text-muted-foreground">
              No vendor reconciliation records found.
            </div>
          ) : (
            <div className="overflow-x-auto border border-border rounded-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-muted/30 border-b border-border text-[10px] font-bold uppercase text-muted-foreground">
                    <th className="p-3">Supplier</th>
                    <th className="p-3 text-right">Invoices</th>
                    <th className="p-3 text-right">Matched</th>
                    <th className="p-3 text-right">Mismatch</th>
                    <th className="p-3 text-right">Missing in 2B</th>
                    <th className="p-3 text-right">Books Tax</th>
                    <th className="p-3 text-right">2B Tax</th>
                    <th className="p-3 text-right">ITC at Risk</th>
                    <th className="p-3 text-right">Compliance</th>
                    <th className="p-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {vendorRows.map((v: any) => (
                    <tr key={v.supplierGstin} className="hover:bg-muted/10">
                      <td className="p-3">
                        <p className="font-bold text-foreground truncate max-w-[180px]">{v.supplierName}</p>
                        <p className="text-[10px] font-mono text-muted-foreground">{v.supplierGstin}</p>
                      </td>
                      <td className="p-3 text-right font-mono">{v.totalInvoices}</td>
                      <td className="p-3 text-right font-mono text-emerald-500 font-bold">{v.matchedCount}</td>
                      <td className="p-3 text-right font-mono text-amber-500">{v.mismatchCount + v.headMismatchCount}</td>
                      <td className="p-3 text-right font-mono text-rose-500">{v.missingIn2bCount}</td>
                      <td className="p-3 text-right font-mono">{formatINR(v.booksTax)}</td>
                      <td className="p-3 text-right font-mono">{formatINR(v.gstr2bTax)}</td>
                      <td className="p-3 text-right font-mono font-bold text-rose-500">{formatINR(v.itcAtRisk)}</td>
                      <td className="p-3 text-right font-mono font-bold">
                        <span
                          className={
                            v.complianceScore >= 85
                              ? "text-emerald-500"
                              : v.complianceScore >= 50
                                ? "text-amber-500"
                                : "text-rose-500"
                          }
                        >
                          {v.complianceScore}%
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        {v.itcAtRisk > 0 && (
                          <Link
                            href="/dashboard/follow-ups"
                            className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-bold uppercase border border-primary/30 text-primary hover:bg-primary/10 rounded-sm"
                          >
                            <Send className="h-3 w-3" /> Follow-up
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Rollover & Rule 37 Aging */}
      {activeTab === "aging" && (
        <div className="space-y-4">
          {isAgingLoading ? (
            <div className="p-12 text-center bg-card border border-border rounded-sm">
              <Loader2 className="h-5 w-5 animate-spin mx-auto text-muted-foreground" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <AgingMetricCard label="Pending Rollover" value={`${agingReport?.summary?.pendingCount || 0}`} sub={formatINR(agingReport?.summary?.pendingTaxTotal || 0)} />
                <AgingMetricCard label="Auto-Resolved" value={`${agingReport?.summary?.resolvedCount || 0}`} color="text-emerald-500" sub="Found in later 2B" />
                <AgingMetricCard label="Approaching 180d" value={`${agingReport?.summary?.approaching180Count || 0}`} color="text-amber-500" sub="150–179 days old" />
                <AgingMetricCard label="Rule 37 Exceeded (180+)" value={`${agingReport?.summary?.exceeded180Count || 0}`} color="text-rose-500" sub="ITC reversal required" />
                <AgingMetricCard label="Rule 37 At-Risk ITC" value={formatINR(agingReport?.summary?.rule37AtRiskTax || 0)} color="text-rose-500" sub="150+ days tax" />
              </div>

              <div className="bg-card border border-border rounded-sm p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-rose-500" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Unmatched Purchase Invoices Carried Across Periods
                    </h3>
                  </div>
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rule37Only}
                      onChange={(e) => setRule37Only(e.target.checked)}
                    />
                    <span className="font-semibold text-[11px] uppercase tracking-wider">
                      Rule 37 Alerts Only (150+ days)
                    </span>
                  </label>
                </div>

                {(agingReport?.entries || []).length === 0 ? (
                  <div className="py-10 text-center border border-dashed border-border rounded-sm text-xs text-muted-foreground">
                    No pending carried-forward invoices matching the selected filter.
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-border rounded-sm">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-muted/30 border-b border-border text-[10px] font-bold uppercase text-muted-foreground">
                          <th className="p-3">Supplier</th>
                          <th className="p-3">Invoice</th>
                          <th className="p-3">First Seen</th>
                          <th className="p-3 text-right">Tax Amount</th>
                          <th className="p-3 text-right">Age (Days)</th>
                          <th className="p-3 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {(agingReport?.entries || []).map((entry: any) => (
                          <tr key={entry.id} className="hover:bg-muted/10">
                            <td className="p-3">
                              <p className="font-bold truncate max-w-[160px]">{entry.supplierName || "Supplier"}</p>
                              <p className="text-[10px] font-mono text-muted-foreground">{entry.supplierGstin}</p>
                            </td>
                            <td className="p-3 font-mono">
                              <p className="font-bold">{entry.invoiceNo}</p>
                              <p className="text-[10px] text-muted-foreground">{entry.invoiceDate || "—"}</p>
                            </td>
                            <td className="p-3 font-mono">{entry.firstSeenPeriod}</td>
                            <td className="p-3 text-right font-mono font-bold">{formatINR(entry.taxAmount)}</td>
                            <td className="p-3 text-right font-mono">
                              <span
                                className={`px-2 py-0.5 rounded-sm text-[10px] font-bold ${
                                  entry.agingDays >= 180
                                    ? "bg-rose-500/15 text-rose-500 border border-rose-500/30"
                                    : entry.agingDays >= 150
                                      ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                                      : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {entry.agingDays}d {entry.agingDays >= 180 ? "(Rule 37)" : ""}
                              </span>
                            </td>
                            <td className="p-3 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  onClick={() => rolloverStatusMutation.mutate({ entryId: entry.id, status: "resolved" })}
                                  className="px-2 py-1 text-[10px] font-bold uppercase border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 rounded-sm cursor-pointer"
                                >
                                  Resolve
                                </button>
                                <button
                                  onClick={() => rolloverStatusMutation.mutate({ entryId: entry.id, status: "reversed" })}
                                  className="px-2 py-1 text-[10px] font-bold uppercase border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 rounded-sm cursor-pointer"
                                >
                                  Reverse ITC
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function AgingMetricCard({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  color?: string;
}) {
  return (
    <div className="p-3 bg-card border border-border rounded-sm">
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`text-base font-bold font-mono mt-1 ${color || "text-foreground"}`}>{value}</p>
      {sub && <p className="text-[10px] text-muted-foreground font-mono mt-0.5">{sub}</p>}
    </div>
  );
}
