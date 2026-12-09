"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import { formatINR, formatPeriod } from "@/lib/utils";
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from "@tanstack/react-table";
import {
  FileDown,
  Search,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  TrendingUp,
  AlertTriangle,
  ArrowUpDown,
  BookOpen,
  ArrowRightLeft,
  Building2,
  CheckSquare,
} from "lucide-react";

interface ReconcileDetailsViewerProps {
  jobId: string;
  setActiveTab?: (tab: string) => void;
}

interface ReconResultRow {
  id: string;
  category: "MATCHED" | "AMOUNT_MISMATCH" | "HEAD_MISMATCH" | "IN_BOOKS_NOT_2B" | "IN_2B_NOT_BOOKS" | "POSSIBLE_MATCH";
  supplierGstin: string;
  supplierName: string;
  invoiceNo: string;
  purchaseRegister: { igst: number; cgst: number; sgst: number; total: number } | null;
  gstr2b: { igst: number; cgst: number; sgst: number; total: number } | null;
  diff: { igst: number; cgst: number; sgst: number; total: number } | null;
  matchConfidence: number | null;
  itcAvailability?: string;
  reverseCharge?: string;
  imsAction?: string;
  userAction?: string;
  notes?: string;
}

export default function ReconcileDetailsViewer({ jobId }: ReconcileDetailsViewerProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [viewMode, setViewMode] = useState<"ledger" | "vendors">("ledger");
  const [page, setPage] = useState(1);
  const [limit] = useState(15);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [rcmFilterOnly, setRcmFilterOnly] = useState(false);
  const [ineligibleOnly, setIneligibleOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [isExporting, setIsExporting] = useState(false);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);

  // 1. Fetch job details
  const { data: jobRes, isLoading: isJobLoading } = useQuery({
    queryKey: ["jobs", jobId],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/reconcile/${jobId}`);
      return res.data;
    },
  });

  // 2. Fetch matching results
  const { data: resultsRes, isLoading: isResultsLoading } = useQuery({
    queryKey: ["jobs", jobId, "results", { page, limit, selectedCategory, rcmFilterOnly, ineligibleOnly, search, sortBy, order }],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/reconcile/${jobId}/results`, {
        params: {
          page,
          limit,
          category: selectedCategory || undefined,
          reverseCharge: rcmFilterOnly ? "Y" : undefined,
          ineligibleOnly: ineligibleOnly ? "true" : undefined,
          search: search.trim() || undefined,
          sortBy,
          order,
        },
      });
      return res.data;
    },
    enabled: viewMode === "ledger",
  });

  // 3. Fetch vendor summary scoped to this job
  const { data: vendorRes, isLoading: isVendorLoading } = useQuery({
    queryKey: ["analytics", "vendor-summary", { jobId, search }],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/analytics/vendor-summary`, {
        params: {
          jobId,
          search: search.trim() || undefined,
          limit: 50,
        },
      });
      return res.data;
    },
    enabled: viewMode === "vendors",
  });

  // Inline single-row IMS / User resolution mutation
  const actionMutation = useMutation({
    mutationFn: async (payload: { resultId: string; imsAction?: string; userAction?: string }) => {
      const res = await api.patch(`${API_URL}/api/reconcile/${jobId}/results/${payload.resultId}/action`, {
        imsAction: payload.imsAction,
        userAction: payload.userAction,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs", jobId, "results"] });
      queryClient.invalidateQueries({ queryKey: ["gstr3b-draft", jobId] });
    },
  });

  // Bulk action mutation
  const bulkMutation = useMutation({
    mutationFn: async (payload: { imsAction?: string; userAction?: string }) => {
      const res = await api.post(`${API_URL}/api/reconcile/${jobId}/results/bulk-action`, {
        resultIds: selectedRowIds,
        ...payload,
      });
      return res.data;
    },
    onSuccess: () => {
      setSelectedRowIds([]);
      queryClient.invalidateQueries({ queryKey: ["jobs", jobId, "results"] });
      queryClient.invalidateQueries({ queryKey: ["gstr3b-draft", jobId] });
    },
  });

  const job = jobRes?.data;
  const results: ReconResultRow[] = resultsRes?.data || [];
  const pagination = resultsRes?.pagination || { totalPages: 1, total: 0 };
  const vendors = vendorRes?.data || [];

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setOrder("asc");
    }
  };

  const toggleRowSelection = (id: string) => {
    setSelectedRowIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAllVisible = () => {
    if (selectedRowIds.length === results.length && results.length > 0) {
      setSelectedRowIds([]);
    } else {
      setSelectedRowIds(results.map((r) => r.id));
    }
  };

  // Export Excel or CSV report
  const handleExport = async (format: "xlsx" | "csv" = "xlsx") => {
    setIsExporting(true);
    try {
      const res = await api.get(`${API_URL}/api/reconcile/${jobId}/export`, {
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
      link.setAttribute("download", `GST_Audit_Report_${jobId}.${format}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to export report:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const columnHelper = createColumnHelper<ReconResultRow>();
  const columns = [
    columnHelper.display({
      id: "select",
      header: () => (
        <input
          type="checkbox"
          checked={results.length > 0 && selectedRowIds.length === results.length}
          onChange={toggleAllVisible}
          aria-label="Select all rows"
        />
      ),
      cell: (info) => (
        <input
          type="checkbox"
          checked={selectedRowIds.includes(info.row.original.id)}
          onChange={() => toggleRowSelection(info.row.original.id)}
          aria-label="Select row"
        />
      ),
    }),
    columnHelper.accessor("supplierName", {
      header: () => (
        <button onClick={() => handleSort("supplierName")} className="flex items-center gap-1 hover:text-foreground font-bold cursor-pointer">
          Supplier <ArrowUpDown className="h-3 w-3" />
        </button>
      ),
      cell: (info) => (
        <div className="flex flex-col text-left">
          <span className="font-bold text-foreground text-[11px] truncate max-w-[150px]">{info.getValue() || "Supplier"}</span>
          <span className="font-mono text-[8px] text-muted-foreground mt-0.5">{info.row.original.supplierGstin}</span>
        </div>
      ),
    }),
    columnHelper.accessor("invoiceNo", {
      header: () => (
        <button onClick={() => handleSort("invoiceNo")} className="flex items-center gap-1 hover:text-foreground font-bold cursor-pointer">
          Invoice No <ArrowUpDown className="h-3 w-3" />
        </button>
      ),
      cell: (info) => {
        const notes = info.row.original.notes;
        return (
          <div className="flex flex-col">
            <span className="font-mono font-bold text-[11px]">{info.getValue()}</span>
            {notes && (
              <span className="text-[8px] text-indigo-400 truncate max-w-[170px]" title={notes}>
                {notes}
              </span>
            )}
          </div>
        );
      },
    }),
    columnHelper.accessor("purchaseRegister", {
      header: () => <span className="font-extrabold text-right block uppercase text-[8px] tracking-widest text-muted-foreground">Ledger Books</span>,
      cell: (info) => {
        const val = info.getValue();
        return val ? (
          <div className="text-right text-[11px]">
            <span className="font-mono font-bold tracking-tight text-foreground">{formatINR(val.total)}</span>
            {(val.igst !== 0 || val.cgst !== 0) && (
              <span className="block text-[8px] text-muted-foreground mt-0.5 font-mono">
                {val.igst > 0 ? `I:${formatINR(val.igst)}` : `C/S:${formatINR(val.cgst)}`}
              </span>
            )}
          </div>
        ) : (
          <span className="text-muted-foreground block text-right font-mono text-[10px]">—</span>
        );
      },
    }),
    columnHelper.accessor("gstr2b", {
      header: () => <span className="font-extrabold text-right block uppercase text-[8px] tracking-widest text-muted-foreground">Portal 2B</span>,
      cell: (info) => {
        const val = info.getValue();
        return val ? (
          <div className="text-right text-[11px]">
            <span className="font-mono font-bold tracking-tight text-foreground">{formatINR(val.total)}</span>
            {(val.igst !== 0 || val.cgst !== 0) && (
              <span className="block text-[8px] text-muted-foreground mt-0.5 font-mono">
                {val.igst > 0 ? `I:${formatINR(val.igst)}` : `C/S:${formatINR(val.cgst)}`}
              </span>
            )}
          </div>
        ) : (
          <span className="text-muted-foreground block text-right font-mono text-[10px]">—</span>
        );
      },
    }),
    columnHelper.accessor("diff", {
      header: () => <span className="font-extrabold text-right block uppercase text-[8px] tracking-widest text-muted-foreground">Diff</span>,
      cell: (info) => {
        const val = info.getValue();
        if (!val || val.total === 0) return <span className="text-success text-[11px] font-mono font-bold block text-right">₹0.00</span>;
        return (
          <div className="text-right font-mono text-[11px] font-bold text-destructive tracking-tight leading-tight">
            <span>{formatINR(val.total)}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("category", {
      header: "Status & Flags",
      cell: (info) => {
        const cat = info.getValue();
        const config: Record<string, string> = {
          MATCHED: "bg-compliance-success-bg text-compliance-success border-compliance-success/20",
          HEAD_MISMATCH: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
          AMOUNT_MISMATCH: "bg-compliance-warn-bg text-compliance-warn border-compliance-warn/20",
          IN_BOOKS_NOT_2B: "bg-compliance-alert-bg text-compliance-alert border-compliance-alert/20",
          IN_2B_NOT_BOOKS: "bg-compliance-info-bg text-compliance-info border-compliance-info/20",
          POSSIBLE_MATCH: "bg-amber-50 text-amber-800 border-amber-100",
        };
        const row = info.row.original;
        return (
          <div className="flex flex-col gap-0.5 items-start">
            <span className={`inline-flex px-1.5 py-0.5 rounded-sm text-[8px] font-bold uppercase border ${config[cat] || "bg-muted text-muted-foreground"}`}>
              {cat === "HEAD_MISMATCH" ? "Head Mismatch" : cat.replace(/_/g, " ")}
            </span>
            <div className="flex flex-wrap gap-1">
              {row.reverseCharge === "Y" && (
                <span className="inline-flex px-1 rounded text-[7px] font-bold uppercase bg-violet-500/15 text-violet-500 border border-violet-500/25">
                  RCM 4(A)(3)
                </span>
              )}
              {row.itcAvailability === "N" && (
                <span className="inline-flex px-1 rounded text-[7px] font-bold uppercase bg-rose-500/15 text-rose-500 border border-rose-500/20" title="Section 17(5) Blocked Credit">
                  Blocked Sec 17(5)
                </span>
              )}
            </div>
          </div>
        );
      },
    }),
    columnHelper.display({
      id: "actions",
      header: "IMS / CA Action",
      cell: (info) => {
        const row = info.row.original;
        return (
          <div className="flex flex-col gap-1">
            <select
              value={row.imsAction || "none"}
              onChange={(e) => actionMutation.mutate({ resultId: row.id, imsAction: e.target.value })}
              className="h-6 px-1.5 text-[9px] font-bold uppercase border border-border bg-background rounded-xs"
              title="GSTN IMS Action"
            >
              <option value="none">IMS: None</option>
              <option value="accept">IMS: Accept</option>
              <option value="reject">IMS: Reject</option>
              <option value="pending">IMS: Pending</option>
            </select>
            <select
              value={row.userAction || "auto"}
              onChange={(e) => actionMutation.mutate({ resultId: row.id, userAction: e.target.value })}
              className="h-6 px-1.5 text-[9px] font-bold uppercase border border-border bg-background rounded-xs"
              title="CA ITC Resolution"
            >
              <option value="auto">Rule: Auto</option>
              <option value="accept_2b">Claim 2B</option>
              <option value="accept_pr">Claim Books</option>
              <option value="hold">Hold ITC</option>
              <option value="ineligible">Block 17(5)</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        );
      },
    }),
  ];

  const table = useReactTable({
    data: results,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const getRowBgColor = (category: string) => {
    switch (category) {
      case "MATCHED":
        return "border-l-2 border-l-success bg-compliance-success-bg/10 hover:bg-compliance-success-bg/20";
      case "HEAD_MISMATCH":
        return "border-l-2 border-l-indigo-500 bg-indigo-500/5 hover:bg-indigo-500/15";
      case "AMOUNT_MISMATCH":
        return "border-l-2 border-l-warn bg-compliance-warn-bg/10 hover:bg-compliance-warn-bg/20";
      case "IN_BOOKS_NOT_2B":
        return "border-l-2 border-l-alert bg-compliance-alert-bg/10 hover:bg-compliance-alert-bg/20";
      case "IN_2B_NOT_BOOKS":
        return "border-l-2 border-l-info bg-compliance-info-bg/10 hover:bg-compliance-info-bg/20";
      case "POSSIBLE_MATCH":
        return "border-l-2 border-l-amber-500 bg-amber-500/5 hover:bg-amber-500/15";
      default:
        return "";
    }
  };

  const categories = [
    { value: "", label: "All" },
    { value: "MATCHED", label: "Matched" },
    { value: "HEAD_MISMATCH", label: "Head Mismatch" },
    { value: "AMOUNT_MISMATCH", label: "Diffs" },
    { value: "IN_BOOKS_NOT_2B", label: "Books Only" },
    { value: "IN_2B_NOT_BOOKS", label: "2B Only" },
    { value: "POSSIBLE_MATCH", label: "Fuzzy" },
  ];

  if (isJobLoading) {
    return (
      <div className="p-8 text-center bg-card border border-border rounded-sm">
        <Loader2 className="h-5 w-5 animate-spin mx-auto text-muted-foreground mb-1.5" />
        <p className="text-[9px] text-muted-foreground font-semibold">Loading matching rows...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-left">
      {/* Title & Actions row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-card border border-border rounded-sm">
        <div>
          <h2 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5 leading-none">
            <BookOpen className="h-4 w-4 text-primary" /> Audit run: {jobId.slice(0, 8)}
          </h2>
          <p className="text-[9px] text-muted-foreground mt-1.5">
            Audit filing period: <span className="font-semibold text-foreground">{job ? formatPeriod(job.period) : ""}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => router.push("/dashboard/reconcile/new")}
            className="px-2.5 py-1.5 border border-border bg-background hover:bg-accent text-[10px] font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
          >
            Back to history
          </button>
          <button
            onClick={() => handleExport("csv")}
            disabled={isExporting || isResultsLoading}
            className="flex items-center gap-1 border border-border bg-background hover:bg-accent text-foreground text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            CSV <FileDown className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => handleExport("xlsx")}
            disabled={isExporting || isResultsLoading}
            className="flex items-center gap-1 bg-primary hover:bg-primary/95 text-primary-foreground text-[10px] font-bold uppercase tracking-wider py-1.5 px-3.5 rounded-sm shadow transition-colors cursor-pointer disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" /> Exporting
              </>
            ) : (
              <>
                Export Excel <FileDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Metrics breakdown row */}
      {job && job.status === "done" && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-3 bg-card border border-border rounded-sm flex items-center gap-2.5 select-none">
            <div className="h-7 w-7 rounded-sm bg-compliance-success-bg text-compliance-success flex items-center justify-center shrink-0">
              <TrendingUp className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[8px] text-muted-foreground font-extrabold uppercase tracking-wider leading-none">Matched ITC</p>
              <h4 className="text-xs font-bold text-success mt-1">{formatINR(job.summary?.itcMatched)}</h4>
            </div>
          </div>

          <div className="p-3 bg-card border border-border rounded-sm flex items-center gap-2.5 select-none">
            <div className="h-7 w-7 rounded-sm bg-compliance-warn-bg text-compliance-warn flex items-center justify-center shrink-0">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[8px] text-muted-foreground font-extrabold uppercase tracking-wider leading-none">Tax Mismatch</p>
              <h4 className="text-xs font-bold text-warn mt-1">{job.summary?.amountMismatchCount || 0} rows</h4>
            </div>
          </div>

          <div className="p-3 bg-card border border-border rounded-sm flex items-center gap-2.5 select-none">
            <div className="h-7 w-7 rounded-sm bg-compliance-alert-bg text-compliance-alert flex items-center justify-center shrink-0">
              <AlertCircle className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[8px] text-muted-foreground font-extrabold uppercase tracking-wider leading-none">Books Only</p>
              <h4 className="text-xs font-bold text-alert mt-1">{job.summary?.inBooksNot2bCount || 0} rows</h4>
            </div>
          </div>

          <div className="p-3 bg-card border border-border rounded-sm flex items-center gap-2.5 select-none">
            <div className="h-7 w-7 rounded-sm bg-compliance-info-bg text-compliance-info flex items-center justify-center shrink-0">
              <ArrowRightLeft className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[8px] text-muted-foreground font-extrabold uppercase tracking-wider leading-none">RCM / 2B Only</p>
              <h4 className="text-xs font-bold text-info mt-1">
                {job.summary?.rcmCount || 0} RCM · {job.summary?.in2bNotBooksCount || 0} 2B Only
              </h4>
            </div>
          </div>
        </div>
      )}

      {/* View Mode Switcher */}
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <button
          onClick={() => setViewMode("ledger")}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-sm cursor-pointer ${
            viewMode === "ledger" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted/40"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" /> Invoice Ledger
        </button>
        <button
          onClick={() => setViewMode("vendors")}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-sm cursor-pointer ${
            viewMode === "vendors" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted/40"
          }`}
        >
          <Building2 className="h-3.5 w-3.5" /> Vendor-Wise Summary
        </button>
      </div>

      {/* Main View */}
      <div className="p-4 bg-card border border-border rounded-sm space-y-3">
        {/* Filters and local search */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {viewMode === "ledger" ? (
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-0.5 bg-muted/40 p-0.5 rounded-sm border border-border">
                {categories.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => {
                      setSelectedCategory(c.value);
                      setPage(1);
                    }}
                    className={`px-2.5 py-1 rounded-sm text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      selectedCategory === c.value
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-1 text-[10px] font-bold cursor-pointer px-2 py-1 border border-border rounded-sm">
                <input
                  type="checkbox"
                  checked={rcmFilterOnly}
                  onChange={(e) => {
                    setRcmFilterOnly(e.target.checked);
                    setPage(1);
                  }}
                />
                RCM Only
              </label>
              <label className="flex items-center gap-1 text-[10px] font-bold cursor-pointer px-2 py-1 border border-border rounded-sm">
                <input
                  type="checkbox"
                  checked={ineligibleOnly}
                  onChange={(e) => {
                    setIneligibleOnly(e.target.checked);
                    setPage(1);
                  }}
                />
                Sec 17(5)
              </label>
            </div>
          ) : (
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Supplier Compliance Rollup for Job
            </span>
          )}

          <div className="relative w-full md:w-60">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search invoice or supplier..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-8 pr-3 py-1.5 border border-border bg-background text-[11px] rounded-sm focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            />
          </div>
        </div>

        {/* Bulk Actions Bar when rows selected */}
        {viewMode === "ledger" && selectedRowIds.length > 0 && (
          <div className="p-2.5 bg-primary/5 border border-primary/25 rounded-sm flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <CheckSquare className="h-3.5 w-3.5" /> {selectedRowIds.length} invoice(s) selected
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => bulkMutation.mutate({ imsAction: "accept" })}
                className="px-2 py-1 border border-emerald-500/40 text-emerald-600 font-bold uppercase rounded-xs hover:bg-emerald-500/10 cursor-pointer"
              >
                IMS Accept
              </button>
              <button
                onClick={() => bulkMutation.mutate({ imsAction: "reject" })}
                className="px-2 py-1 border border-rose-500/40 text-rose-600 font-bold uppercase rounded-xs hover:bg-rose-500/10 cursor-pointer"
              >
                IMS Reject
              </button>
              <button
                onClick={() => bulkMutation.mutate({ imsAction: "pending" })}
                className="px-2 py-1 border border-amber-500/40 text-amber-600 font-bold uppercase rounded-xs hover:bg-amber-500/10 cursor-pointer"
              >
                IMS Pending
              </button>
              <button
                onClick={() => bulkMutation.mutate({ userAction: "accept_2b" })}
                className="px-2 py-1 border border-border bg-background font-bold uppercase rounded-xs hover:bg-muted cursor-pointer"
              >
                Claim 2B
              </button>
              <button
                onClick={() => bulkMutation.mutate({ userAction: "hold" })}
                className="px-2 py-1 border border-border bg-background font-bold uppercase rounded-xs hover:bg-muted cursor-pointer"
              >
                Hold ITC
              </button>
            </div>
          </div>
        )}

        {/* Ledger vs Vendor Summary View */}
        {viewMode === "vendors" ? (
          isVendorLoading ? (
            <div className="py-10 text-center">
              <Loader2 className="h-5 w-5 animate-spin mx-auto text-muted-foreground" />
            </div>
          ) : vendors.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-border rounded-sm text-xs text-muted-foreground">
              No supplier breakdown available for this job.
            </div>
          ) : (
            <div className="overflow-x-auto border border-border rounded-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-[9px] font-bold uppercase text-muted-foreground">
                    <th className="p-2.5">Supplier</th>
                    <th className="p-2.5 text-right">Invoices</th>
                    <th className="p-2.5 text-right">Matched</th>
                    <th className="p-2.5 text-right">Mismatch</th>
                    <th className="p-2.5 text-right">Books Only</th>
                    <th className="p-2.5 text-right">Books Tax</th>
                    <th className="p-2.5 text-right">2B Tax</th>
                    <th className="p-2.5 text-right">At Risk</th>
                    <th className="p-2.5 text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {vendors.map((v: any) => (
                    <tr key={v.supplierGstin} className="hover:bg-muted/15">
                      <td className="p-2.5">
                        <p className="font-bold text-[11px]">{v.supplierName}</p>
                        <p className="font-mono text-[9px] text-muted-foreground">{v.supplierGstin}</p>
                      </td>
                      <td className="p-2.5 text-right font-mono">{v.totalInvoices}</td>
                      <td className="p-2.5 text-right font-mono text-emerald-500 font-bold">{v.matchedCount}</td>
                      <td className="p-2.5 text-right font-mono text-amber-500">{v.mismatchCount + v.headMismatchCount}</td>
                      <td className="p-2.5 text-right font-mono text-rose-500">{v.missingIn2bCount}</td>
                      <td className="p-2.5 text-right font-mono">{formatINR(v.booksTax)}</td>
                      <td className="p-2.5 text-right font-mono">{formatINR(v.gstr2bTax)}</td>
                      <td className="p-2.5 text-right font-mono font-bold text-rose-500">{formatINR(v.itcAtRisk)}</td>
                      <td className="p-2.5 text-right font-mono font-bold">{v.complianceScore}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : isResultsLoading ? (
          <div className="py-10 text-center">
            <Loader2 className="h-5 w-5 animate-spin mx-auto text-muted-foreground mb-1.5" />
            <p className="text-[9px] text-muted-foreground font-semibold">Running database matching queries...</p>
          </div>
        ) : results.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-border rounded-sm bg-muted/15">
            <AlertCircle className="h-6 w-6 text-muted-foreground/45 mx-auto mb-1.5" />
            <p className="text-[10px] font-bold text-foreground">No invoices match category filters</p>
          </div>
        ) : (
          <div className="border border-border rounded-sm overflow-hidden bg-background">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id} className="bg-muted/40 border-b border-border">
                      {headerGroup.headers.map((header) => (
                        <th key={header.id} className="p-2.5 text-[9px] font-bold text-muted-foreground uppercase tracking-wider select-none">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody className="divide-y divide-border/40">
                  {table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className={`transition-colors ${getRowBgColor(row.original.category)}`}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="p-2.5 text-xs align-middle">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="p-2.5 border-t border-border bg-muted/15 flex items-center justify-between gap-3 text-[10px] font-bold text-muted-foreground select-none">
              <span>
                Showing <span className="text-foreground font-mono">{results.length}</span> of <span className="text-foreground font-mono">{pagination.total}</span> rows
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1 border border-border rounded-sm hover:bg-accent text-foreground disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span>
                  Page <span className="text-foreground font-mono">{page}</span> of <span className="text-foreground font-mono">{pagination.totalPages}</span>
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                  disabled={page === pagination.totalPages}
                  className="p-1 border border-border rounded-sm hover:bg-accent text-foreground disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
