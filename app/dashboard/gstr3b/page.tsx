"use client";

import { useState, useEffect, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import { useDashboardStore } from "@/store/useDashboardStore";
import { formatINR } from "@/lib/utils";
import {
  FileText,
  AlertTriangle,
  Loader2,
  CheckCircle2,
  Send,
  Building,
  Save,
  Edit2,
  FileJson,
  Clock,
  ShieldAlert,
} from "lucide-react";

interface TaxRow {
  igst: number;
  cgst: number;
  sgst: number;
  cess: number;
  total: number;
}

interface AuditEntry {
  timestamp: string;
  userName?: string;
  action: string;
  changes: Record<string, { before?: any; after?: any }>;
  notes?: string;
}

interface Gstr3bDraft {
  job?: {
    jobId: string;
    period: string;
    gstin: string;
    clientName: string;
    completedAt: string | null;
  };
  period?: string;
  gstin?: string;
  clientName?: string;
  table4A3: TaxRow;
  table4A5: TaxRow;
  table4A: TaxRow;
  table4B1: TaxRow;
  table4D: TaxRow;
  itcNet: TaxRow;
  table31d?: {
    taxableValue: number;
    igst: number;
    cgst: number;
    sgst: number;
    cess: number;
  };
  imsSummary?: {
    acceptedCount: number;
    rejectedCount: number;
    pendingCount: number;
    rejectedItc: number;
    pendingItc: number;
  };
  totalInvoices: number;
  categoryBreakdown: Record<string, number>;
  savedAt?: string | null;
  changeLog?: AuditEntry[];
}

type EditableRowKey = "table4A3" | "table4A5" | "table4B1" | "table4D";
type TaxField = "igst" | "cgst" | "sgst" | "cess";

const ROW_LABELS: Record<EditableRowKey, { label: string; hint: string }> = {
  table4A3: {
    label: "4(A)(3) Inward Supplies (Reverse Charge / RCM)",
    hint: "Auto-isolated from RCM invoices (verify cash payment in Table 3.1(d))",
  },
  table4A5: {
    label: "4(A)(5) All Other Eligible ITC",
    hint: "Regular B2B / CDNR eligible credits (excludes IMS Rejected & Held rows)",
  },
  table4B1: {
    label: "4(B)(1) ITC Reversed — Sec 17(5) / Rule 42/43",
    hint: "Ineligible credits flagged in GSTR-2B or marked blocked by auditor",
  },
  table4D: {
    label: "4(D) Not Available — Missing in GSTR-2B",
    hint: "In Purchase Register only (disclosed separately; not deducted twice from Net ITC)",
  },
};

const TAX_FIELDS: TaxField[] = ["igst", "cgst", "sgst", "cess"];

function roundTwo(n: number): number {
  return Math.round(n * 100) / 100;
}

function computeTotal(row: Omit<TaxRow, "total">): number {
  return roundTwo(row.igst + row.cgst + row.sgst + row.cess);
}

function initRow(row?: any): TaxRow {
  const igst = Number(row?.igst) || 0;
  const cgst = Number(row?.cgst) || 0;
  const sgst = Number(row?.sgst) || 0;
  const cess = Number(row?.cess) || 0;
  return { igst, cgst, sgst, cess, total: computeTotal({ igst, cgst, sgst, cess }) };
}

export default function Gstr3bPage() {
  const { selectedGstinId } = useDashboardStore();
  const queryClient = useQueryClient();
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [filingMsg, setFilingMsg] = useState<string | null>(null);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [auditNote, setAuditNote] = useState("");
  const [filed4A3Total, setFiled4A3Total] = useState({ igst: "", cgst: "", sgst: "", cess: "" });
  const [filed4A5Total, setFiled4A5Total] = useState({ igst: "", cgst: "", sgst: "", cess: "" });
  const [compareResult, setCompareResult] = useState<any>(null);
  const [compareError, setCompareError] = useState<string | null>(null);
  const [isComparing, setIsComparing] = useState(false);

  const [formRows, setFormRows] = useState<Record<EditableRowKey, TaxRow>>({
    table4A3: initRow(),
    table4A5: initRow(),
    table4B1: initRow(),
    table4D: initRow(),
  });

  const { data: gstinsRes } = useQuery({
    queryKey: ["gstins"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/gstins`);
      return res.data;
    },
  });

  const gstins = gstinsRes?.data || [];

  const { data: historyRes, isLoading: historyLoading } = useQuery({
    queryKey: ["reconcile-history", selectedGstinId],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/reconcile/history`, {
        params: { gstinId: selectedGstinId, limit: 15 },
      });
      return res.data;
    },
    enabled: !!selectedGstinId,
  });

  const jobs = (historyRes?.data || []) as Array<{
    id: string;
    period: string;
    status: string;
    createdAt: string;
  }>;
  const completedJobs = jobs.filter((j) => j.status === "done");

  const {
    data: draftRes,
    isLoading: draftLoading,
    isError: draftError,
  } = useQuery({
    queryKey: ["gstr3b-draft", selectedJobId],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/gstr3b/${selectedJobId}/draft`);
      return res.data;
    },
    enabled: !!selectedJobId,
  });

  const draft: Gstr3bDraft | null = draftRes?.data?.draft || draftRes?.data || null;

  useEffect(() => {
    if (draft) {
      setFormRows({
        table4A3: initRow(draft.table4A3),
        table4A5: initRow(draft.table4A5 ?? draft.table4A),
        table4B1: initRow(draft.table4B1),
        table4D: initRow(draft.table4D),
      });
      setFilingMsg(null);
      setSaveMsg(null);
    }
  }, [draft]);

  const handleFieldChange = useCallback(
    (rowKey: EditableRowKey, field: TaxField, value: string) => {
      const numVal = parseFloat(value) || 0;
      setFormRows((prev) => {
        const updatedRow = { ...prev[rowKey], [field]: numVal };
        updatedRow.total = computeTotal(updatedRow);
        return { ...prev, [rowKey]: updatedRow };
      });
      setSaveMsg(null);
    },
    []
  );

  // Derived Table 4(A) total = 4(A)(3) + 4(A)(5)
  const table4ATotal: TaxRow = {
    igst: roundTwo(formRows.table4A3.igst + formRows.table4A5.igst),
    cgst: roundTwo(formRows.table4A3.cgst + formRows.table4A5.cgst),
    sgst: roundTwo(formRows.table4A3.sgst + formRows.table4A5.sgst),
    cess: roundTwo(formRows.table4A3.cess + formRows.table4A5.cess),
    total: 0,
  };
  table4ATotal.total = computeTotal(table4ATotal);

  // Statutory Net ITC = Table 4(A) - Table 4(B)(1)
  const netRow: TaxRow = {
    igst: roundTwo(table4ATotal.igst - formRows.table4B1.igst),
    cgst: roundTwo(table4ATotal.cgst - formRows.table4B1.cgst),
    sgst: roundTwo(table4ATotal.sgst - formRows.table4B1.sgst),
    cess: roundTwo(table4ATotal.cess - formRows.table4B1.cess),
    total: 0,
  };
  netRow.total = computeTotal(netRow);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const res = await api.post(`${API_URL}/api/gstr3b/${selectedJobId}/save`, {
        table4A3: formRows.table4A3,
        table4A5: formRows.table4A5,
        table4A: table4ATotal,
        table4B1: formRows.table4B1,
        table4D: formRows.table4D,
        notes: auditNote.trim() || undefined,
      });
      return res.data;
    },
    onSuccess: () => {
      setSaveMsg("Draft & audit log saved to database.");
      setAuditNote("");
      queryClient.invalidateQueries({ queryKey: ["gstr3b-draft", selectedJobId] });
    },
    onError: () => {
      setSaveMsg("Failed to save draft. Try again.");
    },
  });

  const fileMutation = useMutation({
    mutationFn: async () => {
      const res = await api.post(`${API_URL}/api/gstr3b/${selectedJobId}/file`, {
        table4A3: formRows.table4A3,
        table4A5: formRows.table4A5,
        table4B1: formRows.table4B1,
        table4D: formRows.table4D,
      });
      return res.data;
    },
    onSuccess: (data) => {
      setFilingMsg(
        data?.message || data?.data?.message || "GSTR-3B submitted."
      );
    },
    onError: () => {
      setFilingMsg("Filing failed. Please try again.");
    },
  });

  const handleDownloadJson = async () => {
    if (!selectedJobId) return;
    try {
      const res = await api.get(`${API_URL}/api/gstr3b/${selectedJobId}/export-json`, {
        responseType: "blob",
      });
      const blob = new Blob([res.data], { type: "application/json" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `GSTR3B_${draftPeriod || "export"}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch {
      setSaveMsg("Failed to download GSTR-3B JSON.");
    }
  };

  const currentGstin = gstins.find((g: { id: string }) => g.id === selectedGstinId);
  const draftPeriod = draft?.job?.period || draft?.period || "—";
  const draftClientName = draft?.job?.clientName || draft?.clientName || currentGstin?.tradeName || "—";
  const breakdown = draft?.categoryBreakdown || {};

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="p-5 bg-card border border-border rounded-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="h-4.5 w-4.5 text-primary" /> GSTR-3B Tax Filing Assistant
          </h2>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            Statutory Table 4(A)(3) RCM &amp; Table 4(A)(5) Regular ITC computation with IMS impact &amp; persistent audit log.
          </p>
        </div>
        {draft && (
          <button
            onClick={handleDownloadJson}
            className="flex items-center gap-1.5 px-3 py-2 border border-border bg-background hover:bg-muted text-foreground text-[10px] font-bold uppercase tracking-wider rounded-sm cursor-pointer transition-colors"
          >
            <FileJson className="h-3.5 w-3.5 text-primary" /> Export GSTN JSON
          </button>
        )}
      </div>

      {/* Period & GSTIN info + job selector */}
      <div className="p-4 bg-card border border-border rounded-sm">
        <div className="flex flex-wrap items-end gap-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <Building className="h-3 w-3" /> GSTIN
            </label>
            <p className="text-xs font-mono font-bold text-foreground">
              {currentGstin?.gstin || selectedGstinId || "—"}
            </p>
            {currentGstin?.tradeName && (
              <p className="text-[10px] text-muted-foreground">{currentGstin.tradeName}</p>
            )}
          </div>
          <div className="space-y-1 flex-1 min-w-[220px]">
            <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <Edit2 className="h-3 w-3" /> Select Completed Job
            </label>
            <select
              value={selectedJobId || ""}
              onChange={(e) => setSelectedJobId(e.target.value || null)}
              className="w-full h-9 px-3 text-xs font-mono bg-card border border-border rounded-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">
                {historyLoading
                  ? "Loading jobs..."
                  : completedJobs.length === 0
                    ? "No completed jobs"
                    : "— Select a job —"}
              </option>
              {completedJobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.period} — {job.id.slice(0, 8)}… ({new Date(job.createdAt).toLocaleDateString("en-IN")})
                </option>
              ))}
            </select>
          </div>
          {draft && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Period</label>
              <p className="text-xs font-mono font-bold text-foreground">{draftPeriod}</p>
            </div>
          )}
        </div>
      </div>

      {!selectedJobId && (
        <div className="p-12 text-center bg-card border border-border rounded-sm">
          <FileText className="h-8 w-8 mx-auto text-muted-foreground/40 mb-2" />
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">
            Select a completed reconciliation job to generate GSTR-3B draft
          </p>
        </div>
      )}

      {selectedJobId && draftLoading && (
        <div className="p-12 text-center bg-card border border-border rounded-sm">
          <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground mb-2" />
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Computing GSTR-3B draft...</p>
        </div>
      )}

      {selectedJobId && draftError && (
        <div className="p-6 text-center bg-card border border-border rounded-sm">
          <AlertTriangle className="h-6 w-6 mx-auto text-yellow-500 mb-2" />
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">
            Failed to load draft. Check that the job has completed processing.
          </p>
        </div>
      )}

      {draft && !draftLoading && (
        <>
          <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-sm flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-yellow-500 shrink-0" />
            <p className="text-[11px] font-bold text-yellow-600 dark:text-yellow-400 uppercase tracking-wider">
              Verify Table 4(A)(3) RCM liability in Table 3.1(d) &amp; IMS rejections before filing on GST portal.
            </p>
          </div>

          {filingMsg && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-sm text-xs text-emerald-600 dark:text-emerald-400 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <p className="font-bold uppercase">{filingMsg}</p>
              </div>
              <button onClick={() => setFilingMsg(null)} className="text-[10px] font-bold uppercase underline cursor-pointer">
                Dismiss
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {/* Table 4 Grid */}
              <div className="bg-card border border-border rounded-sm overflow-hidden">
                <div className="p-4 border-b border-border bg-muted/20 flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Table 4: Eligible ITC Breakdown
                  </h3>
                  {draft.savedAt && (
                    <span className="text-[10px] font-mono text-muted-foreground">
                      Last saved: {new Date(draft.savedAt).toLocaleString("en-IN")}
                    </span>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-border bg-muted/10">
                        <th className="p-3 text-[10px] uppercase font-bold text-muted-foreground">Description</th>
                        {["IGST", "CGST", "SGST", "Cess", "Total"].map((col) => (
                          <th key={col} className="p-3 text-right font-mono text-[10px] uppercase font-bold text-muted-foreground">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {(["table4A3", "table4A5"] as EditableRowKey[]).map((rowKey) => (
                        <tr key={rowKey} className="hover:bg-muted/10">
                          <td className="p-3">
                            <p className="font-semibold text-foreground">{ROW_LABELS[rowKey].label}</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{ROW_LABELS[rowKey].hint}</p>
                          </td>
                          {TAX_FIELDS.map((field) => (
                            <td key={field} className="p-3 text-right">
                              <input
                                type="number"
                                step="0.01"
                                value={formRows[rowKey][field]}
                                onChange={(e) => handleFieldChange(rowKey, field, e.target.value)}
                                className="w-24 h-7 px-2 text-right text-xs font-mono bg-muted/20 border border-border rounded-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                              />
                            </td>
                          ))}
                          <td className="p-3 text-right font-mono font-bold text-foreground">
                            {formatINR(formRows[rowKey].total)}
                          </td>
                        </tr>
                      ))}

                      {/* Computed 4(A) Subtotal */}
                      <tr className="bg-muted/20 font-bold">
                        <td className="p-3 text-foreground">4(A) Total ITC Available (4(A)(3) + 4(A)(5))</td>
                        {TAX_FIELDS.map((field) => (
                          <td key={field} className="p-3 text-right font-mono text-foreground">
                            {formatINR(table4ATotal[field])}
                          </td>
                        ))}
                        <td className="p-3 text-right font-mono text-foreground">{formatINR(table4ATotal.total)}</td>
                      </tr>

                      {(["table4B1", "table4D"] as EditableRowKey[]).map((rowKey) => (
                        <tr key={rowKey} className="hover:bg-muted/10">
                          <td className="p-3">
                            <p className="font-semibold text-foreground">{ROW_LABELS[rowKey].label}</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{ROW_LABELS[rowKey].hint}</p>
                          </td>
                          {TAX_FIELDS.map((field) => (
                            <td key={field} className="p-3 text-right">
                              <input
                                type="number"
                                step="0.01"
                                value={formRows[rowKey][field]}
                                onChange={(e) => handleFieldChange(rowKey, field, e.target.value)}
                                className="w-24 h-7 px-2 text-right text-xs font-mono bg-muted/20 border border-border rounded-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                              />
                            </td>
                          ))}
                          <td className="p-3 text-right font-mono font-bold text-foreground">
                            {formatINR(formRows[rowKey].total)}
                          </td>
                        </tr>
                      ))}

                      {/* Net ITC row */}
                      <tr className="bg-primary/5 border-t-2 border-primary/20">
                        <td className="p-3 font-bold text-foreground">4(C) Net ITC Available [4(A) − 4(B)(1)]</td>
                        {TAX_FIELDS.map((field) => (
                          <td key={field} className="p-3 text-right font-mono font-bold text-foreground">
                            {formatINR(netRow[field])}
                          </td>
                        ))}
                        <td className="p-3 text-right font-mono font-bold text-primary text-sm">
                          {formatINR(netRow.total)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table 3.1(d) & IMS Impact Banner */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-card border border-border rounded-sm space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                    <ShieldAlert className="h-3.5 w-3.5" /> Table 3.1(d) RCM Liability (Payable in Cash)
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div>
                      <span className="text-[10px] text-muted-foreground block">Taxable Value</span>
                      <span className="font-bold">{formatINR(draft.table31d?.taxableValue || 0)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block">RCM Tax Payable</span>
                      <span className="font-bold text-amber-500">{formatINR(formRows.table4A3.total)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-card border border-border rounded-sm space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                    IMS Action Impact on GSTR-3B
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                    <div>
                      <span className="text-[10px] text-muted-foreground block">Accepted</span>
                      <span className="font-bold text-emerald-500">{draft.imsSummary?.acceptedCount || 0}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block">Rejected</span>
                      <span className="font-bold text-rose-500">
                        {draft.imsSummary?.rejectedCount || 0} ({formatINR(draft.imsSummary?.rejectedItc || 0)})
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block">Held/Pending</span>
                      <span className="font-bold text-amber-500">
                        {draft.imsSummary?.pendingCount || 0} ({formatINR(draft.imsSummary?.pendingItc || 0)})
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <SummaryCard label="Total Invoices" value={(draft.totalInvoices ?? 0).toLocaleString()} />
                <SummaryCard label="Matched" value={(breakdown.MATCHED ?? breakdown.matched ?? 0).toLocaleString()} color="text-emerald-500" />
                <SummaryCard label="Amount Mismatch" value={(breakdown.AMOUNT_MISMATCH ?? breakdown.mismatch ?? 0).toLocaleString()} color="text-yellow-500" />
                <SummaryCard label="Missing 2B" value={(breakdown.IN_BOOKS_NOT_2B ?? breakdown.missing2b ?? 0).toLocaleString()} color="text-red-400" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <SummaryCard label="Head Mismatch" value={(breakdown.HEAD_MISMATCH ?? breakdown.headMismatch ?? 0).toLocaleString()} color="text-orange-400" />
                <SummaryCard label="Missing Books" value={(breakdown.IN_2B_NOT_BOOKS ?? breakdown.missing_books ?? 0).toLocaleString()} color="text-blue-400" />
                <SummaryCard label="Possible Match" value={(breakdown.POSSIBLE_MATCH ?? breakdown.possible ?? 0).toLocaleString()} color="text-cyan-400" />
              </div>

              {/* Audit Change Log */}
              {draft.changeLog && draft.changeLog.length > 0 && (
                <div className="p-4 bg-card border border-border rounded-sm space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> Auditor Change Trail
                  </h4>
                  <div className="divide-y divide-border/50 max-h-40 overflow-y-auto text-[11px]">
                    {draft.changeLog.map((entry, idx) => (
                      <div key={idx} className="py-2 flex items-center justify-between gap-4">
                        <div>
                          <span className="font-bold text-foreground">{entry.userName || "Auditor"}</span>{" "}
                          <span className="text-muted-foreground">({entry.action})</span>
                          {entry.notes && <span className="block text-[10px] text-indigo-400">{entry.notes}</span>}
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground shrink-0">
                          {new Date(entry.timestamp).toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Side panel */}
            <div className="space-y-4">
              <div className="p-4 bg-card border border-border rounded-sm space-y-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground pb-2 border-b border-border">
                    Filing Actions
                  </h3>
                  <p className="text-[10px] text-muted-foreground mt-1.5 leading-normal">
                    Save manual Table 4 overrides with an audit trail before exporting GSTN JSON or filing.
                  </p>
                </div>

                <div className="p-3 rounded-sm bg-muted/30 border border-border space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-medium">Period</span>
                    <span className="font-bold font-mono">{draftPeriod}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-medium">Client</span>
                    <span className="font-bold truncate max-w-[140px]">{draftClientName}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-medium">RCM 4(A)(3)</span>
                    <span className="font-bold font-mono text-amber-500">{formatINR(formRows.table4A3.total)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-medium">Net ITC 4(C)</span>
                    <span className="font-bold font-mono text-primary">{formatINR(netRow.total)}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Override / Audit Note
                  </label>
                  <input
                    type="text"
                    value={auditNote}
                    onChange={(e) => setAuditNote(e.target.value)}
                    placeholder="Reason for manual adjustment..."
                    className="w-full px-2.5 py-1.5 text-xs bg-background border border-border rounded-sm text-foreground"
                  />
                </div>

                {saveMsg && (
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">{saveMsg}</p>
                )}

                <button
                  onClick={() => saveMutation.mutate()}
                  disabled={saveMutation.isPending}
                  className="w-full flex items-center justify-center gap-1.5 h-9 bg-muted/40 hover:bg-muted/60 border border-border text-foreground text-[10px] font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer disabled:opacity-50"
                >
                  {saveMutation.isPending ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving…
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" /> Save Draft Override
                    </>
                  )}
                </button>

                <button
                  onClick={() => fileMutation.mutate()}
                  disabled={fileMutation.isPending || !!filingMsg}
                  className="w-full flex items-center justify-center gap-1.5 h-10 bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer disabled:opacity-50"
                >
                  {fileMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Filing Return…
                    </>
                  ) : (
                    <>
                      File GSTR-3B <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* GSTR-2B vs GSTR-3B Auto-Mismatch Checker */}
          <div className="mt-6 bg-card border border-border rounded-sm p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4 text-primary" />
                  GSTR-2B vs GSTR-3B Auto-Mismatch Check (DRC-01C Risk Guard)
                </h2>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Compare eligible GSTR-2B ITC against your filed/entered GSTR-3B Table 4 figures or upload GSTR-3B JSON.
                </p>
              </div>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-muted/40 hover:bg-muted/60 border border-border rounded-sm text-[10px] font-bold uppercase tracking-wider cursor-pointer">
                <FileJson className="h-3.5 w-3.5 text-primary" />
                Upload GSTR-3B JSON
                <input
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file || !selectedJobId) return;
                    setIsComparing(true);
                    setCompareError(null);
                    try {
                      const text = await file.text();
                      const gstnJson = JSON.parse(text);
                      const res = await api.post(`${API_URL}/api/gstr3b/${selectedJobId}/compare`, { gstnJson });
                      setCompareResult(res.data?.data?.comparison);
                    } catch (err: any) {
                      setCompareError(err?.response?.data?.error?.message || err?.message || "Failed to compare GSTR-3B JSON");
                    } finally {
                      setIsComparing(false);
                    }
                  }}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-muted/20 border border-border rounded-sm space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Filed Table 4(A)(3) — RCM ITC (₹)
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {(["igst", "cgst", "sgst", "cess"] as const).map((k) => (
                    <div key={k}>
                      <label className="text-[9px] uppercase font-bold text-muted-foreground block mb-1">{k}</label>
                      <input
                        type="number"
                        placeholder={String(draft?.table4A3?.[k] ?? 0)}
                        value={filed4A3Total[k]}
                        onChange={(e) => setFiled4A3Total((p) => ({ ...p, [k]: e.target.value }))}
                        className="w-full h-7 px-2 bg-background border border-border rounded-sm font-mono text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-muted/20 border border-border rounded-sm space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Filed Table 4(A)(5) — All Other ITC (₹)
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {(["igst", "cgst", "sgst", "cess"] as const).map((k) => (
                    <div key={k}>
                      <label className="text-[9px] uppercase font-bold text-muted-foreground block mb-1">{k}</label>
                      <input
                        type="number"
                        placeholder={String(draft?.table4A5?.[k] ?? 0)}
                        value={filed4A5Total[k]}
                        onChange={(e) => setFiled4A5Total((p) => ({ ...p, [k]: e.target.value }))}
                        className="w-full h-7 px-2 bg-background border border-border rounded-sm font-mono text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={isComparing || !selectedJobId}
                onClick={async () => {
                  if (!selectedJobId) return;
                  setIsComparing(true);
                  setCompareError(null);
                  try {
                    const toNums = (obj: Record<string, string>, fallback: any) => ({
                      igst: obj.igst !== "" ? Number(obj.igst) : Number(fallback?.igst || 0),
                      cgst: obj.cgst !== "" ? Number(obj.cgst) : Number(fallback?.cgst || 0),
                      sgst: obj.sgst !== "" ? Number(obj.sgst) : Number(fallback?.sgst || 0),
                      cess: obj.cess !== "" ? Number(obj.cess) : Number(fallback?.cess || 0),
                    });
                    const res = await api.post(`${API_URL}/api/gstr3b/${selectedJobId}/compare`, {
                      table4A3: toNums(filed4A3Total, draft?.table4A3),
                      table4A5: toNums(filed4A5Total, draft?.table4A5),
                    });
                    setCompareResult(res.data?.data?.comparison);
                  } catch (err: any) {
                    setCompareError(err?.response?.data?.error?.message || "Comparison failed");
                  } finally {
                    setIsComparing(false);
                  }
                }}
                className="px-4 h-8 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider rounded-sm cursor-pointer disabled:opacity-50"
              >
                {isComparing ? "Comparing…" : "Run 2B vs 3B Mismatch Check"}
              </button>
              {compareError && <span className="text-xs text-destructive font-medium">{compareError}</span>}
            </div>

            {compareResult && (
              <div className="p-3 border border-border rounded-sm bg-muted/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Status:{" "}
                    <span
                      className={
                        compareResult.riskLevel === "HIGH"
                          ? "text-destructive"
                          : compareResult.riskLevel === "MEDIUM"
                          ? "text-amber-500"
                          : "text-emerald-500"
                      }
                    >
                      {compareResult.status} ({compareResult.riskLevel} RISK)
                    </span>
                  </span>
                  <span className="font-mono text-xs font-bold">
                    Net ITC Diff: {formatINR(compareResult.diff?.netItc?.total || 0)}
                  </span>
                </div>
                {compareResult.alerts?.length > 0 ? (
                  <ul className="space-y-1 text-xs">
                    {compareResult.alerts.map((a: any, idx: number) => (
                      <li
                        key={idx}
                        className={`p-2 rounded-sm border ${
                          a.severity === "critical"
                            ? "bg-destructive/10 border-destructive/30 text-destructive"
                            : a.severity === "warning"
                            ? "bg-amber-500/10 border-amber-500/30 text-amber-600"
                            : "bg-primary/10 border-primary/20 text-foreground"
                        }`}
                      >
                        {a.message}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-emerald-600 font-medium">
                    No discrepancies found — GSTR-3B matches GSTR-2B eligible ITC within ₹1 tolerance.
                  </p>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function SummaryCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="p-3 bg-card border border-border rounded-sm">
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`text-lg font-bold font-mono mt-1 ${color || "text-foreground"}`}>{value}</p>
    </div>
  );
}
