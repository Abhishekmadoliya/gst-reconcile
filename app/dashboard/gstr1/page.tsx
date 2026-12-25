"use client";

import { useState, useRef } from "react";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import { formatINR } from "@/lib/utils";
import {
  Upload,
  FileSpreadsheet,
  FileJson,
  Play,
  Loader2,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Download,
} from "lucide-react";

interface OutwardReconSummary {
  totalBooksInvoices: number;
  totalGstr1Invoices: number;
  matchedCount: number;
  amountMismatchCount: number;
  taxHeadMismatchCount: number;
  inBooksNotGstr1Count: number;
  inGstr1NotBooksCount: number;
  possibleMatchCount: number;
  booksTaxableTotal: number;
  booksTaxTotal: number;
  gstr1TaxableTotal: number;
  gstr1TaxTotal: number;
  liabilityDifference: number;
}

interface OutwardReconRow {
  category: string;
  recipientGstin: string;
  recipientName: string;
  invoiceNo: string;
  invoiceDate: string;
  section: string;
  booksTaxable: number;
  booksTax: number;
  gstr1Taxable: number;
  gstr1Tax: number;
  taxDiff: number;
  discrepancyReason?: string;
}

export default function Gstr1OutwardPage() {
  const salesInputRef = useRef<HTMLInputElement>(null);
  const gstr1InputRef = useRef<HTMLInputElement>(null);

  const [salesFile, setSalesFile] = useState<File | null>(null);
  const [gstr1File, setGstr1File] = useState<File | null>(null);
  const [tolerance, setTolerance] = useState("1");
  const [isRunning, setIsRunning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [report, setReport] = useState<{ summary: OutwardReconSummary; results: OutwardReconRow[] } | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const handleRunRecon = async () => {
    setErrorMsg(null);
    if (!salesFile || !gstr1File) {
      setErrorMsg("Please upload both your Sales Register (.xlsx/.csv) and GSTR-1 file (.json/.xlsx/.csv).");
      return;
    }

    setIsRunning(true);
    try {
      const formData = new FormData();
      formData.append("salesRegister", salesFile);
      formData.append("gstr1File", gstr1File);
      formData.append("tolerance", tolerance || "1");

      const res = await api.post(`${API_URL}/api/gstr1/reconcile`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setReport(res.data?.data || null);
      setCategoryFilter("all");
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.error?.message || "Outward GSTR-1 reconciliation failed.");
    } finally {
      setIsRunning(false);
    }
  };

  const handleExportCsv = () => {
    if (!report) return;
    const headers = [
      "Category",
      "Section",
      "Recipient GSTIN",
      "Recipient Name",
      "Invoice No",
      "Date",
      "Books Taxable",
      "Books Tax",
      "GSTR-1 Taxable",
      "GSTR-1 Tax",
      "Tax Diff",
      "Reason",
    ];
    const rows = report.results.map((r) => [
      r.category,
      r.section,
      r.recipientGstin,
      `"${(r.recipientName || "").replace(/"/g, '""')}"`,
      `"${(r.invoiceNo || "").replace(/"/g, '""')}"`,
      r.invoiceDate,
      r.booksTaxable,
      r.booksTax,
      r.gstr1Taxable,
      r.gstr1Tax,
      r.taxDiff,
      `"${(r.discrepancyReason || "").replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `GSTR1_Outward_Recon_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredRows =
    report?.results.filter((r) => categoryFilter === "all" || r.category === categoryFilter) || [];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-foreground">
            Outward Reconciliation — Sales Register vs GSTR-1
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Verify outward B2B, B2CL &amp; CDNR tax liability before GSTR-1 / GSTR-3B filing.
          </p>
        </div>
        {report && (
          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-muted/40 hover:bg-muted/60 border border-border rounded-sm text-[11px] font-bold uppercase tracking-wider cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        )}
      </div>

      {/* Upload Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          onClick={() => salesInputRef.current?.click()}
          className="p-5 bg-card border border-dashed border-border hover:border-primary/50 rounded-sm cursor-pointer transition-colors text-center"
        >
          <FileSpreadsheet className="h-6 w-6 text-primary mx-auto mb-2" />
          <p className="text-xs font-bold text-foreground">
            {salesFile ? salesFile.name : "1. Upload Sales Register (Excel / CSV)"}
          </p>
          <p className="text-[10px] text-muted-foreground mt-1">
            Tally / Zoho / Excel outward register
          </p>
          <input
            ref={salesInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && setSalesFile(e.target.files[0])}
          />
        </div>

        <div
          onClick={() => gstr1InputRef.current?.click()}
          className="p-5 bg-card border border-dashed border-border hover:border-primary/50 rounded-sm cursor-pointer transition-colors text-center"
        >
          <FileJson className="h-6 w-6 text-primary mx-auto mb-2" />
          <p className="text-xs font-bold text-foreground">
            {gstr1File ? gstr1File.name : "2. Upload Portal GSTR-1 (.json / .xlsx / .csv)"}
          </p>
          <p className="text-[10px] text-muted-foreground mt-1">
            GSTN GSTR-1 JSON export or spreadsheet
          </p>
          <input
            ref={gstr1InputRef}
            type="file"
            accept=".json,.xlsx,.xls,.csv"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && setGstr1File(e.target.files[0])}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-xs">
          <label className="text-[10px] font-bold uppercase text-muted-foreground">Tolerance (₹):</label>
          <input
            type="number"
            min={0}
            value={tolerance}
            onChange={(e) => setTolerance(e.target.value)}
            className="w-20 h-8 px-2 bg-card border border-border rounded-sm font-mono text-xs"
          />
        </div>

        <button
          onClick={handleRunRecon}
          disabled={isRunning || !salesFile || !gstr1File}
          className="inline-flex items-center gap-1.5 px-4 h-9 bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer disabled:opacity-50"
        >
          {isRunning ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Matching Outward Supplies…
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" /> Run GSTR-1 Reconciliation
            </>
          )}
        </button>

        {errorMsg && (
          <div className="flex items-center gap-1.5 text-xs text-destructive font-medium">
            <AlertCircle className="h-4 w-4" />
            {errorMsg}
          </div>
        )}
      </div>

      {/* Results Summary */}
      {report && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-3 bg-card border border-border rounded-sm">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Matched</p>
              <p className="text-lg font-bold font-mono text-emerald-500 mt-1">{report.summary.matchedCount}</p>
            </div>
            <div className="p-3 bg-card border border-border rounded-sm">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Amount Mismatch</p>
              <p className="text-lg font-bold font-mono text-amber-500 mt-1">{report.summary.amountMismatchCount}</p>
            </div>
            <div className="p-3 bg-card border border-border rounded-sm">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Head Swap</p>
              <p className="text-lg font-bold font-mono text-amber-500 mt-1">{report.summary.taxHeadMismatchCount}</p>
            </div>
            <div className="p-3 bg-card border border-border rounded-sm">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">In Books Only</p>
              <p className="text-lg font-bold font-mono text-destructive mt-1">{report.summary.inBooksNotGstr1Count}</p>
            </div>
            <div className="p-3 bg-card border border-border rounded-sm">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">In GSTR-1 Only</p>
              <p className="text-lg font-bold font-mono text-blue-500 mt-1">{report.summary.inGstr1NotBooksCount}</p>
            </div>
            <div className="p-3 bg-card border border-border rounded-sm">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Tax Liability Diff</p>
              <p className="text-lg font-bold font-mono text-foreground mt-1">
                {formatINR(report.summary.liabilityDifference)}
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: `All (${report.results.length})` },
              { id: "matched", label: `Matched (${report.summary.matchedCount})` },
              { id: "amount_mismatch", label: `Amount Mismatch (${report.summary.amountMismatchCount})` },
              { id: "tax_head_mismatch", label: `Head Swap (${report.summary.taxHeadMismatchCount})` },
              { id: "in_books_not_gstr1", label: `Books Only (${report.summary.inBooksNotGstr1Count})` },
              { id: "in_gstr1_not_books", label: `GSTR-1 Only (${report.summary.inGstr1NotBooksCount})` },
              { id: "possible_match", label: `Possible (${report.summary.possibleMatchCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-sm border cursor-pointer ${
                  categoryFilter === tab.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="bg-card border border-border rounded-sm overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-muted/40 border-b border-border text-[10px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-2.5 text-left">Status</th>
                  <th className="p-2.5 text-left">Recipient GSTIN</th>
                  <th className="p-2.5 text-left">Invoice No</th>
                  <th className="p-2.5 text-right">Books Tax</th>
                  <th className="p-2.5 text-right">GSTR-1 Tax</th>
                  <th className="p-2.5 text-right">Diff</th>
                  <th className="p-2.5 text-left">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-muted/20">
                    <td className="p-2.5 font-bold uppercase text-[10px]">
                      {row.category === "matched" ? (
                        <span className="inline-flex items-center gap-1 text-emerald-500">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Matched
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-amber-500">
                          <AlertTriangle className="h-3.5 w-3.5" /> {row.category.replace(/_/g, " ")}
                        </span>
                      )}
                    </td>
                    <td className="p-2.5 font-mono">{row.recipientGstin || "—"}</td>
                    <td className="p-2.5 font-mono font-semibold">{row.invoiceNo}</td>
                    <td className="p-2.5 text-right font-mono">{formatINR(row.booksTax)}</td>
                    <td className="p-2.5 text-right font-mono">{formatINR(row.gstr1Tax)}</td>
                    <td className="p-2.5 text-right font-mono font-bold">{formatINR(row.taxDiff)}</td>
                    <td className="p-2.5 text-muted-foreground">{row.discrepancyReason || "Exact match"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
