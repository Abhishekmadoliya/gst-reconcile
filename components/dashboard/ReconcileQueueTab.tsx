"use client";

import { useState, useRef, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useDashboardStore } from "@/store/useDashboardStore";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import { formatPeriod } from "@/lib/utils";
import {
  Upload,
  AlertCircle,
  Loader2,
  CheckCircle2,
  X,
  Play,
  ArrowRight,
  History,
  FileSpreadsheet,
  Sliders,
  Layers,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
} from "lucide-react";
import { ERP_PRESETS, getErpPresetById } from "@/lib/erp-presets";
import DirectPaymentModal from "@/components/dashboard/DirectPaymentModal";

interface ReconcileQueueTabProps {
  setActiveTab?: (tab: string) => void;
  setSelectedJobId?: (id: string | null) => void;
  selectedGstinId?: string | null;
}

interface ActiveJobPoll {
  jobId: string;
  gstin: string;
  period: string;
  status: "pending" | "processing" | "done" | "failed";
  error: string | null;
  summary: any | null;
}

interface MatchingOptionsForm {
  amountTolerance: number;
  amountTolerancePercent: number;
  taxableTolerance: number;
  fuzzyThreshold: number;
  dateToleranceDays: number;
  enablePanMatching: boolean;
  enableConsolidatedMatching: boolean;
}

interface BatchEntry {
  id: string;
  gstinId: string;
  file: File | null;
}

export default function ReconcileQueueTab({ setSelectedJobId, selectedGstinId }: ReconcileQueueTabProps) {
  const router = useRouter();
  const store = useDashboardStore();

  const activeGstinId = selectedGstinId !== undefined && selectedGstinId !== null ? selectedGstinId : store.selectedGstinId;
  const activeSetJobId = setSelectedJobId || store.setSelectedJobId;
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const gstr2bInputRef = useRef<HTMLInputElement>(null);

  // Mode: Single vs Multi-GSTIN Batch
  const [queueMode, setQueueMode] = useState<"single" | "batch">("single");

  // Form states
  const [selectedMonth, setSelectedMonth] = useState("04");
  const [selectedYear, setSelectedYear] = useState("2026");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [gstr2bFile, setGstr2bFile] = useState<File | null>(null);
  const [selectedErpPreset, setSelectedErpPreset] = useState("auto");
  const [customColumnMapping, setCustomColumnMapping] = useState<Record<string, string> | null>(null);

  // Matching Options drawer
  const [showAdvancedOpts, setShowAdvancedOpts] = useState(false);
  const [matchingOpts, setMatchingOpts] = useState<MatchingOptionsForm>({
    amountTolerance: 1,
    amountTolerancePercent: 0,
    taxableTolerance: 5,
    fuzzyThreshold: 0.3,
    dateToleranceDays: 0,
    enablePanMatching: true,
    enableConsolidatedMatching: true,
  });
  const [settingsSeeded, setSettingsSeeded] = useState(false);

  // Batch entries
  const [batchEntries, setBatchEntries] = useState<BatchEntry[]>([
    { id: "row-1", gstinId: "", file: null },
  ]);
  const [batchPollJobs, setBatchPollJobs] = useState<ActiveJobPoll[]>([]);

  // App states
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activePollJob, setActivePollJob] = useState<ActiveJobPoll | null>(null);
  const [showCreditModal, setShowCreditModal] = useState(false);

  // 1. Fetch GSTIN list
  const { data: gstinsRes } = useQuery({
    queryKey: ["gstins"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/gstins`);
      return res.data;
    },
  });

  // 2. Fetch firm-level persisted tolerances & ERP preset defaults
  const { data: reconSettingsRes } = useQuery({
    queryKey: ["settings", "reconciliation"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/settings/reconciliation`);
      return res.data?.data;
    },
  });

  // 2b. Fetch cached GSTR-2B periods for active GSTIN
  const { data: cachedPeriodsRes } = useQuery({
    queryKey: ["reconcile", "cached-periods", activeGstinId],
    enabled: Boolean(activeGstinId),
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/reconcile/cached-periods?gstinId=${activeGstinId}`);
      return res.data?.data?.periods || [];
    },
  });
  const cachedPeriods: Array<{ period: string; invoiceCount: number }> = cachedPeriodsRes || [];
  const currentPeriodCode = `${selectedMonth}${selectedYear}`;
  const currentCachedPeriod = cachedPeriods.find((p) => p.period === currentPeriodCode);

  // 2c. Fetch Pay-As-You-Use credit wallet status
  const { data: creditWalletRes } = useQuery({
    queryKey: ["payments", "credit-wallet"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/payments/credit-wallet`);
      return res.data?.data;
    },
  });
  const isPaygPlan = creditWalletRes?.plan === "payg";
  const reconCredits = creditWalletRes?.reconCredits ?? 0;
  const creditCostPerRecon = creditWalletRes?.creditCostPerRecon ?? 20;
  const hasInsufficientCredits = isPaygPlan && reconCredits < creditCostPerRecon;

  useEffect(() => {
    if (reconSettingsRes && !settingsSeeded) {
      setMatchingOpts({
        amountTolerance: Number(reconSettingsRes.amountTolerance ?? 1),
        amountTolerancePercent: Number(reconSettingsRes.amountTolerancePercent ?? 0),
        taxableTolerance: Number(reconSettingsRes.taxableTolerance ?? 5),
        fuzzyThreshold: Number(reconSettingsRes.fuzzyThreshold ?? 0.3),
        dateToleranceDays: Number(reconSettingsRes.dateToleranceDays ?? 0),
        enablePanMatching: Boolean(reconSettingsRes.enablePanMatching ?? true),
        enableConsolidatedMatching: Boolean(reconSettingsRes.enableConsolidatedMatching ?? true),
      });
      if (reconSettingsRes.defaultErpPreset) {
        setSelectedErpPreset(reconSettingsRes.defaultErpPreset);
      }
      if (reconSettingsRes.customColumnMapping) {
        setCustomColumnMapping(reconSettingsRes.customColumnMapping);
      }
      setSettingsSeeded(true);
    }
  }, [reconSettingsRes, settingsSeeded]);

  // 3. Fetch past jobs list
  const { data: pastJobsRes, isLoading: isHistoryLoading } = useQuery({
    queryKey: ["jobs", "history", { gstinId: activeGstinId, limit: 10 }],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/reconcile/history`, {
        params: {
          page: 1,
          limit: 10,
          gstinId: activeGstinId || undefined,
        },
      });
      return res.data;
    },
    enabled: !!activeGstinId,
  });

  const gstins = gstinsRes?.data || [];
  const activeClient = gstins.find((g: any) => g.id === activeGstinId);
  const pastJobs = pastJobsRes?.data || [];

  // 4. Polling Effect for single active job
  useEffect(() => {
    if (!activePollJob || activePollJob.status === "done" || activePollJob.status === "failed") {
      return;
    }

    const interval = setInterval(async () => {
      try {
        const res = await api.get(`${API_URL}/api/reconcile/${activePollJob.jobId}`);
        const jobData = res.data?.data;

        if (jobData) {
          setActivePollJob((prev) => {
            if (!prev) return null;
            return {
              ...prev,
              status: jobData.status,
              error: jobData.error,
              summary: jobData.summary,
            };
          });

          if (jobData.status === "done" || jobData.status === "failed") {
            queryClient.invalidateQueries({ queryKey: ["jobs", "history"] });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });
          }
        }
      } catch (err) {
        console.error("Error polling job status:", err);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [activePollJob, queryClient]);

  // 5. Polling Effect for Multi-GSTIN batch jobs
  useEffect(() => {
    const pendingJobs = batchPollJobs.filter((j) => j.status === "pending" || j.status === "processing");
    if (pendingJobs.length === 0) return;

    const interval = setInterval(async () => {
      try {
        const idsParam = batchPollJobs.map((j) => j.jobId).join(",");
        const res = await api.get(`${API_URL}/api/reconcile/batch-status`, {
          params: { jobIds: idsParam },
        });
        const jobsList = res.data?.data || [];
        if (Array.isArray(jobsList) && jobsList.length > 0) {
          const byId = new Map(jobsList.map((j: any) => [j.id, j]));
          let anyFinished = false;
          setBatchPollJobs((prev) =>
            prev.map((item) => {
              const updated: any = byId.get(item.jobId);
              if (!updated) return item;
              if (updated.status === "done" || updated.status === "failed") anyFinished = true;
              return {
                ...item,
                status: updated.status,
                error: updated.error || null,
                summary: updated.summary || null,
              };
            }),
          );
          if (anyFinished) {
            queryClient.invalidateQueries({ queryKey: ["jobs", "history"] });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });
          }
        }
      } catch (err) {
        console.error("Error polling batch statuses:", err);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [batchPollJobs, queryClient]);

  const months = [
    { value: "01", label: "01 - January" },
    { value: "02", label: "02 - February" },
    { value: "03", label: "03 - March" },
    { value: "04", label: "04 - April" },
    { value: "05", label: "05 - May" },
    { value: "06", label: "06 - June" },
    { value: "07", label: "07 - July" },
    { value: "08", label: "08 - August" },
    { value: "09", label: "09 - September" },
    { value: "10", label: "10 - October" },
    { value: "11", label: "11 - November" },
    { value: "12", label: "12 - December" },
  ];

  const years = ["2024", "2025", "2026"];

  const validateFile = (file: File): string | null => {
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
      "text/csv",
    ];
    if (
      !validTypes.includes(file.type) &&
      !file.name.endsWith(".xlsx") &&
      !file.name.endsWith(".xls") &&
      !file.name.endsWith(".csv")
    ) {
      return "Unsupported file format. Please upload .xlsx, .xls, or .csv sheets.";
    }
    if (file.size > 10 * 1024 * 1024) {
      return "File size exceeds 10MB limit.";
    }
    return null;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const err = validateFile(file);
      if (err) return setErrorMsg(err);
      setSelectedFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      const err = validateFile(file);
      if (err) return setErrorMsg(err);
      setSelectedFile(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const getEffectiveColumnMapping = (): Record<string, string> | null => {
    if (selectedErpPreset !== "auto") {
      if (
        reconSettingsRes?.defaultErpPreset === selectedErpPreset &&
        customColumnMapping
      ) {
        return customColumnMapping;
      }
      return getErpPresetById(selectedErpPreset).mappings as unknown as Record<string, string>;
    }
    return null;
  };

  const handleReconcileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const period = `${selectedMonth}${selectedYear}`;
    const effMapping = getEffectiveColumnMapping();

    if (queueMode === "batch") {
      const validEntries = batchEntries.filter((b) => b.gstinId && b.file);
      if (validEntries.length === 0) {
        setErrorMsg("Select at least one GSTIN and Purchase Register file for batch execution.");
        return;
      }

      setIsUploading(true);
      try {
        const formData = new FormData();
        formData.append("period", period);
        formData.append("gstinIds", JSON.stringify(validEntries.map((v) => v.gstinId)));
        formData.append("matchingOptions", JSON.stringify(matchingOpts));
        if (effMapping) {
          formData.append("columnMapping", JSON.stringify(effMapping));
        }
        for (const entry of validEntries) {
          formData.append("files", entry.file!);
        }

        const res = await api.post(`${API_URL}/api/reconcile/batch`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        const jobs = res.data?.data?.jobs || [];
        setBatchPollJobs(
          jobs.map((j: any) => {
            const g = gstins.find((item: any) => item.id === j.gstinId);
            return {
              jobId: j.jobId,
              gstin: g?.gstin || j.gstinId,
              period: j.period || period,
              status: j.status || "pending",
              error: null,
              summary: null,
            };
          }),
        );
      } catch (err: any) {
        setErrorMsg(err.response?.data?.error?.message || "Failed to queue batch reconciliation.");
      } finally {
        setIsUploading(false);
      }
      return;
    }

    if (!activeGstinId) {
      setErrorMsg("Please select a GSTIN client from the Left Explorer panel.");
      return;
    }

    if (!selectedFile) {
      setErrorMsg("Please select or drag a purchase register file.");
      return;
    }

    setIsUploading(true);

    const formData = new FormData();
    formData.append("gstinId", activeGstinId);
    formData.append("period", period);
    formData.append("purchaseRegister", selectedFile);
    if (gstr2bFile) {
      formData.append("gstr2b", gstr2bFile);
    }
    formData.append("matchingOptions", JSON.stringify(matchingOpts));
    if (effMapping) {
      formData.append("columnMapping", JSON.stringify(effMapping));
    }

    try {
      const res = await api.post(`${API_URL}/api/reconcile`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const data = res.data?.data;
      const gstinNumber = activeClient?.gstin || "Selected client";

      if (data) {
        setActivePollJob({
          jobId: data.jobId,
          gstin: gstinNumber,
          period,
          status: data.status || "pending",
          error: null,
          summary: null,
        });
        setSelectedFile(null);
        setGstr2bFile(null);
      }
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error?.message || "Failed to start reconciliation job.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-left">
      {/* Upload Controls panel (Span 2) */}
      <div className="lg:col-span-2 space-y-4">
        <div className="p-4 bg-card border border-border rounded-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Run Autopilot Audit
              </h3>
              <p className="text-[9px] text-muted-foreground mt-0.5">
                Reconcile GSTR-2B logs against purchase registers with configurable tolerances.
              </p>
            </div>
            <div className="flex border border-border rounded-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setQueueMode("single")}
                className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider cursor-pointer ${
                  queueMode === "single"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted/40"
                }`}
              >
                Single GSTIN
              </button>
              <button
                type="button"
                onClick={() => setQueueMode("batch")}
                className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer ${
                  queueMode === "batch"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <Layers className="h-3 w-3" /> Multi-GSTIN Batch
              </button>
            </div>
          </div>

          {creditWalletRes && (
            <div
              className={`p-3 border rounded-sm mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] ${
                hasInsufficientCredits
                  ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                  : "border-primary/25 bg-primary/5 text-foreground"
              }`}
            >
              <div>
                <span className="font-bold">
                  Balance Credits: {reconCredits} Credits (₹{reconCredits})
                </span>
                {isPaygPlan && (
                  <span className="ml-2 text-muted-foreground">
                    &bull; Minimum {creditCostPerRecon} credits (₹{creditCostPerRecon}) required per GSTR-2B + Reconciliation
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowCreditModal(true)}
                className="px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider rounded-sm hover:bg-primary/90 cursor-pointer"
              >
                {hasInsufficientCredits ? `Add Credits (Min ₹${creditCostPerRecon})` : "Add credits"}
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 border border-alert/20 bg-alert-bg text-alert text-[10px] flex items-start gap-2 mt-3.5 rounded-sm">
              <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleReconcileSubmit} className="space-y-4 mt-4">
            {/* Context selection info panel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {queueMode === "single" ? (
                <div className="space-y-1">
                  <label className="text-[8px] font-extrabold uppercase tracking-widest text-muted-foreground">
                    Active Client (Scope)
                  </label>
                  <div className="h-9 px-3 border border-border bg-muted/30 text-[11px] rounded-sm flex items-center font-bold text-foreground truncate">
                    {activeClient ? `${activeClient.tradeName || activeClient.legalName} [${activeClient.gstin}]` : "No Client Active"}
                  </div>
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="text-[8px] font-extrabold uppercase tracking-widest text-muted-foreground">
                    Batch Mode Scope
                  </label>
                  <div className="h-9 px-3 border border-border bg-muted/30 text-[11px] rounded-sm flex items-center font-bold text-foreground">
                    {batchEntries.filter((b) => b.gstinId && b.file).length} / {batchEntries.length} GSTINs ready
                  </div>
                </div>
              )}

              {/* Filing period selectors */}
              <div className="space-y-1">
                <label className="text-[8px] font-extrabold uppercase tracking-widest text-muted-foreground">
                  Audit Filing Period
                </label>
                <div className="flex gap-2">
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    disabled={isUploading}
                    className="flex-1 h-9 px-2 border border-border bg-background text-[11px] rounded-sm focus:outline-none focus:ring-1 focus:ring-primary text-foreground font-semibold"
                  >
                    {months.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    disabled={isUploading}
                    className="flex-1 h-9 px-2 border border-border bg-background text-[11px] rounded-sm focus:outline-none focus:ring-1 focus:ring-primary text-foreground font-semibold"
                  >
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* ERP Source Preset Selector */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[8px] font-extrabold uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                  <Sliders className="h-3 w-3 text-primary" /> ERP Source Preset
                </label>
                <span className="text-[9px] text-muted-foreground font-mono">
                  {getErpPresetById(selectedErpPreset).exportFormat}
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {ERP_PRESETS.map((p) => {
                  const isSelected = selectedErpPreset === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedErpPreset(p.id)}
                      className={`px-2 py-1.5 text-[9px] font-bold uppercase rounded-xs border transition-all truncate text-center cursor-pointer ${
                        isSelected
                          ? "border-primary bg-primary/10 text-primary font-extrabold shadow-2xs"
                          : "border-border bg-card text-muted-foreground hover:border-foreground/30"
                      }`}
                      title={p.description}
                    >
                      {p.name.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Matching Tolerances Override Drawer */}
            <div className="border border-border rounded-sm bg-muted/10">
              <button
                type="button"
                onClick={() => setShowAdvancedOpts((v) => !v)}
                className="w-full px-3 py-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Sliders className="h-3 w-3 text-primary" />
                  Job Matching Tolerances &amp; Rules
                  <span className="font-mono text-[9px] text-primary normal-case">
                    (±₹{matchingOpts.amountTolerance}, {matchingOpts.dateToleranceDays}d date, PAN:{matchingOpts.enablePanMatching ? "On" : "Off"})
                  </span>
                </span>
                {showAdvancedOpts ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>

              {showAdvancedOpts && (
                <div className="p-3 border-t border-border space-y-3 text-[11px]">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div>
                      <label className="text-[9px] font-bold uppercase text-muted-foreground block mb-1">
                        Tax Tol (₹)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100000}
                        value={matchingOpts.amountTolerance}
                        onChange={(e) => setMatchingOpts({ ...matchingOpts, amountTolerance: Number(e.target.value) || 0 })}
                        className="w-full h-7 px-2 border border-border bg-background rounded-sm font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold uppercase text-muted-foreground block mb-1">
                        Tax Tol (%)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={25}
                        step={0.1}
                        value={Math.round(matchingOpts.amountTolerancePercent * 1000) / 10}
                        onChange={(e) =>
                          setMatchingOpts({
                            ...matchingOpts,
                            amountTolerancePercent: Math.max(0, Math.min(0.25, (Number(e.target.value) || 0) / 100)),
                          })
                        }
                        className="w-full h-7 px-2 border border-border bg-background rounded-sm font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold uppercase text-muted-foreground block mb-1">
                        Date Tol (Days)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={365}
                        value={matchingOpts.dateToleranceDays}
                        onChange={(e) => setMatchingOpts({ ...matchingOpts, dateToleranceDays: parseInt(e.target.value, 10) || 0 })}
                        className="w-full h-7 px-2 border border-border bg-background rounded-sm font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold uppercase text-muted-foreground block mb-1">
                        Fuzzy Threshold
                      </label>
                      <input
                        type="number"
                        min={0.05}
                        max={0.6}
                        step={0.05}
                        value={matchingOpts.fuzzyThreshold}
                        onChange={(e) => setMatchingOpts({ ...matchingOpts, fuzzyThreshold: Number(e.target.value) || 0.3 })}
                        className="w-full h-7 px-2 border border-border bg-background rounded-sm font-mono text-xs"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-1">
                    <label className="flex items-center gap-1.5 text-[10px] font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={matchingOpts.enablePanMatching}
                        onChange={(e) => setMatchingOpts({ ...matchingOpts, enablePanMatching: e.target.checked })}
                      />
                      PAN Cross-GSTIN Matching
                    </label>
                    <label className="flex items-center gap-1.5 text-[10px] font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={matchingOpts.enableConsolidatedMatching}
                        onChange={(e) => setMatchingOpts({ ...matchingOpts, enableConsolidatedMatching: e.target.checked })}
                      />
                      Consolidated 1-to-Many / Many-to-1
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Single Upload vs Batch Upload */}
            {queueMode === "single" ? (
              <div className="space-y-1">
                <label className="text-[8px] font-extrabold uppercase tracking-widest text-muted-foreground">
                  Purchase Register Ledger Ingestion
                </label>

                {!selectedFile ? (
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className="border border-dashed border-border hover:border-primary/50 rounded-sm p-6 text-center bg-muted/20 hover:bg-muted/30 cursor-pointer transition-all"
                  >
                    <Upload className="h-6 w-6 text-muted-foreground/60 mx-auto mb-2" />
                    <p className="text-[10px] font-bold text-foreground">
                      Drag and drop purchase register Excel or CSV sheet
                    </p>
                    <p className="text-[8px] text-muted-foreground mt-0.5">
                      Expected columns: GSTIN, Invoice Number, Taxable Value, IGST, CGST, SGST (Max 10MB)
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <div className="p-3 border border-border rounded-sm bg-muted/30 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0 text-[11px]">
                      <div className="h-8 w-8 bg-primary/10 rounded-sm flex items-center justify-center text-primary font-bold text-[9px] shrink-0">
                        DOC
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-foreground truncate">{selectedFile.name}</p>
                        <p className="text-[9px] text-muted-foreground">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="p-1 hover:bg-destructive/15 text-muted-foreground hover:text-destructive rounded-sm transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {/* Optional GSTR-2B Upload (or Cached Period indicator) */}
                <div className="pt-2 border-t border-border/60">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[8px] font-extrabold uppercase tracking-widest text-muted-foreground">
                      GSTR-2B Source (Optional Upload if GSP OTP Not Connected)
                    </label>
                    {currentCachedPeriod ? (
                      <span className="text-[9px] font-bold text-compliance-success bg-compliance-success/10 px-2 py-0.5 rounded-xs">
                        Cached 2B Ready ({currentCachedPeriod.invoiceCount} invoices)
                      </span>
                    ) : (
                      <span className="text-[9px] text-muted-foreground">
                        Uses GSP API if omitted
                      </span>
                    )}
                  </div>

                  {!gstr2bFile ? (
                    <div
                      onClick={() => gstr2bInputRef.current?.click()}
                      className="border border-dashed border-border hover:border-primary/40 rounded-sm p-3 text-center bg-muted/10 hover:bg-muted/25 cursor-pointer transition-all flex items-center justify-center gap-2"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
                      <span className="text-[10px] font-semibold text-foreground">
                        Upload Portal GSTR-2B (.xlsx or .json) — optional
                      </span>
                      <input
                        ref={gstr2bInputRef}
                        type="file"
                        accept=".xlsx,.xls,.csv,.json"
                        onChange={(e) => {
                          if (e.target.files?.[0]) setGstr2bFile(e.target.files[0]);
                        }}
                        className="hidden"
                      />
                    </div>
                  ) : (
                    <div className="p-2.5 border border-primary/30 rounded-sm bg-primary/5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0 text-[11px]">
                        <span className="px-1.5 py-0.5 bg-primary/15 text-primary font-bold text-[9px] rounded-xs">2B</span>
                        <span className="font-semibold truncate">{gstr2bFile.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setGstr2bFile(null)}
                        className="p-1 hover:bg-destructive/15 text-muted-foreground hover:text-destructive rounded-sm cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[8px] font-extrabold uppercase tracking-widest text-muted-foreground">
                    Pair Client GSTINs with Purchase Registers (Max 25)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setBatchEntries((prev) => [
                        ...prev,
                        { id: `row-${Date.now()}`, gstinId: "", file: null },
                      ])
                    }
                    className="flex items-center gap-1 text-[9px] font-bold uppercase text-primary hover:underline cursor-pointer"
                  >
                    <Plus className="h-3 w-3" /> Add GSTIN Row
                  </button>
                </div>

                <div className="space-y-2">
                  {batchEntries.map((entry, idx) => (
                    <div key={entry.id} className="p-2.5 border border-border rounded-sm bg-muted/15 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                      <div className="sm:col-span-5">
                        <select
                          value={entry.gstinId}
                          onChange={(e) => {
                            const val = e.target.value;
                            setBatchEntries((prev) =>
                              prev.map((item) => (item.id === entry.id ? { ...item, gstinId: val } : item)),
                            );
                          }}
                          className="w-full h-8 px-2 border border-border bg-background text-[11px] rounded-sm font-mono"
                        >
                          <option value="">— Select GSTIN #{idx + 1} —</option>
                          {gstins.map((g: any) => (
                            <option key={g.id} value={g.id}>
                              {g.gstin} ({g.tradeName || g.legalName || "Client"})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-6">
                        <input
                          type="file"
                          accept=".xlsx,.xls,.csv"
                          onChange={(e) => {
                            const f = e.target.files?.[0] || null;
                            if (f) {
                              const err = validateFile(f);
                              if (err) {
                                setErrorMsg(err);
                                return;
                              }
                            }
                            setBatchEntries((prev) =>
                              prev.map((item) => (item.id === entry.id ? { ...item, file: f } : item)),
                            );
                          }}
                          className="w-full text-[10px] file:mr-2 file:py-1 file:px-2 file:rounded-sm file:border file:border-border file:text-[9px] file:font-bold file:bg-background cursor-pointer"
                        />
                      </div>
                      <div className="sm:col-span-1 text-right">
                        {batchEntries.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setBatchEntries((prev) => prev.filter((item) => item.id !== entry.id))}
                            className="p-1 text-muted-foreground hover:text-destructive cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Run Button */}
            <button
              type="submit"
              disabled={
                isUploading ||
                (queueMode === "single"
                  ? !activeGstinId || !selectedFile || !!(activePollJob && activePollJob.status !== "done" && activePollJob.status !== "failed")
                  : batchEntries.filter((b) => b.gstinId && b.file).length === 0)
              }
              className="w-full flex items-center justify-center gap-1.5 h-9 bg-primary hover:bg-primary/95 text-primary-foreground text-[10px] font-extrabold uppercase tracking-wider rounded-sm shadow-md transition-colors cursor-pointer disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Ingesting Ledger Sheet...
                </>
              ) : queueMode === "batch" ? (
                <>
                  Run Multi-GSTIN Batch <Layers className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Run Autopilot audit <Play className="h-3.5 w-3.5 fill-current" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Batch Poll Monitor */}
        {batchPollJobs.length > 0 && (
          <div className="p-4 bg-card border border-border rounded-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground">
                Multi-GSTIN Batch Progress ({batchPollJobs.filter((j) => j.status === "done").length}/{batchPollJobs.length} Complete)
              </h4>
            </div>
            <div className="space-y-1.5">
              {batchPollJobs.map((bj) => (
                <div key={bj.jobId} className="p-2.5 border border-border rounded-sm bg-muted/15 flex items-center justify-between gap-2 text-[10px]">
                  <div>
                    <span className="font-mono font-bold text-foreground">{bj.gstin}</span>
                    <span className="text-muted-foreground ml-2 font-mono">{formatPeriod(bj.period)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {bj.status === "done" && (
                      <button
                        onClick={() => {
                          activeSetJobId(bj.jobId);
                          router.push(`/dashboard/reconcile/${bj.jobId}`);
                        }}
                        className="text-primary font-bold uppercase underline cursor-pointer"
                      >
                        Open Results
                      </button>
                    )}
                    <span className={`px-1.5 py-0.5 rounded-sm text-[8px] font-bold uppercase border ${
                      bj.status === "done"
                        ? "bg-compliance-success-bg text-compliance-success border-success/15"
                        : bj.status === "failed"
                        ? "bg-compliance-alert-bg text-compliance-alert border-alert/15"
                        : "bg-compliance-info-bg text-compliance-info border-info/15 animate-pulse"
                    }`}>
                      {bj.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Polling Job Progress Monitor Card */}
        {activePollJob && (
          <div className="p-4 bg-card border border-border rounded-sm text-left space-y-3 animate-in fade-in duration-200">
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[8px] uppercase tracking-widest font-extrabold text-muted-foreground leading-none">
                  Active Audit Session
                </span>
                <h4 className="text-[10px] font-bold text-foreground font-mono mt-1">
                  Job ID: {activePollJob.jobId}
                </h4>
                <p className="text-[9px] text-muted-foreground mt-0.5 font-mono">
                  Client: {activePollJob.gstin} | Period: {formatPeriod(activePollJob.period)}
                </p>
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-[8px] font-extrabold uppercase tracking-wider border ${
                activePollJob.status === "done"
                  ? "bg-compliance-success-bg text-compliance-success border-success/15"
                  : activePollJob.status === "failed"
                  ? "bg-compliance-alert-bg text-compliance-alert border-alert/15"
                  : "bg-compliance-info-bg text-compliance-info border-info/15 animate-pulse"
              }`}>
                {activePollJob.status}
              </span>
            </div>

            {(activePollJob.status === "pending" || activePollJob.status === "processing") && (
              <div className="space-y-1.5">
                <div className="w-full bg-muted rounded-none h-1 overflow-hidden">
                  <div className="bg-primary h-full rounded-none animate-[shimmer_1.5s_infinite] bg-[linear-gradient(90deg,var(--primary)_0%,var(--ring)_50%,var(--primary)_100%)] bg-[length:200%_100%]" style={{ width: "100%" }}></div>
                </div>
                <div className="flex justify-between text-[8px] text-muted-foreground">
                  <span className="flex items-center gap-1 leading-none font-semibold">
                    <Loader2 className="h-2.5 w-2.5 animate-spin text-primary" />
                    Running multi-pass GST reconciliation &amp; rollover check...
                  </span>
                </div>
              </div>
            )}

            {activePollJob.status === "done" && (
              <div className="space-y-3">
                <div className="p-2.5 bg-compliance-success-bg border border-success/15 rounded-sm text-[10px] text-success flex items-start gap-1.5 leading-normal">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-success mt-0.5" />
                  <div>
                    <h4 className="font-extrabold uppercase tracking-wide">Audit complete</h4>
                    <p className="text-[9px] text-success/90 mt-0.5">
                      Matched GSTR-2B against books.
                      {activePollJob.summary?.rolloverResolvedCount
                        ? ` Auto-resolved ${activePollJob.summary.rolloverResolvedCount} carried-forward invoice(s).`
                        : ""}
                      {activePollJob.summary?.rule37AlertCount
                        ? ` ${activePollJob.summary.rule37AlertCount} Rule 37 150/180-day alert(s) flagged.`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1.5 text-center bg-muted/20 p-2.5 rounded-sm border border-border">
                  <div>
                    <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-wider">Matched</p>
                    <p className="text-xs font-bold text-success mt-0.5">{activePollJob.summary?.matchedCount || 0}</p>
                  </div>
                  <div>
                    <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-wider">Diffs</p>
                    <p className="text-xs font-bold text-warn mt-0.5">{activePollJob.summary?.amountMismatchCount || 0}</p>
                  </div>
                  <div>
                    <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-wider">Books Only</p>
                    <p className="text-xs font-bold text-alert mt-0.5">{activePollJob.summary?.inBooksNot2bCount || 0}</p>
                  </div>
                  <div>
                    <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-wider">2B Only</p>
                    <p className="text-xs font-bold text-info mt-0.5">{activePollJob.summary?.in2bNotBooksCount || 0}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    activeSetJobId(activePollJob.jobId);
                    router.push(`/dashboard/reconcile/${activePollJob.jobId}`);
                  }}
                  className="w-full flex items-center justify-center gap-1 h-8 border border-primary text-primary hover:bg-primary/5 text-[10px] font-bold uppercase tracking-wider rounded-sm cursor-pointer transition-colors"
                >
                  Open results ledger <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}

            {activePollJob.status === "failed" && (
              <div className="p-2.5 bg-compliance-alert-bg border border-alert/20 rounded-sm text-[10px] text-alert flex items-start gap-1.5">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold uppercase">Worker process failed</h4>
                  <p className="text-[9px] text-alert/90 mt-0.5 leading-normal">
                    {activePollJob.error || "An unexpected parser error occurred."}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* History panel (Span 1) */}
      <div className="space-y-4">
        <div className="p-4 bg-card border border-border rounded-sm h-full flex flex-col justify-between">
          <div className="flex flex-col flex-1">
            <div className="flex items-center gap-1.5 pb-2 border-b border-border mb-3">
              <History className="h-3.5 w-3.5 text-muted-foreground" />
              <h3 className="text-[9px] font-extrabold uppercase tracking-wider text-muted-foreground">
                Client Runs history
              </h3>
            </div>

            {isHistoryLoading ? (
              <div className="py-8 text-center flex-1 flex flex-col items-center justify-center">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground mb-1.5" />
                <p className="text-[9px] text-muted-foreground font-semibold">Loading history...</p>
              </div>
            ) : pastJobs.length === 0 ? (
              <div className="py-8 text-center flex-1 flex flex-col items-center justify-center border border-dashed border-border rounded-sm bg-muted/10">
                <FileSpreadsheet className="h-6 w-6 text-muted-foreground/30 mx-auto mb-2" />
                <p className="text-[9px] text-muted-foreground font-bold leading-tight">No runs recorded.</p>
              </div>
            ) : (
              <div className="space-y-2 flex-1 overflow-y-auto max-h-[300px] pr-1">
                {pastJobs.map((job: any) => (
                  <div
                    key={job.id}
                    onClick={() => {
                      if (job.status === "done") {
                        activeSetJobId(job.id);
                        router.push(`/dashboard/reconcile/${job.id}`);
                      }
                    }}
                    className={`p-2 rounded-sm border text-left transition-all select-none ${
                      job.status === "done"
                        ? "border-border hover:border-primary bg-muted/10 hover:bg-muted/30 cursor-pointer"
                        : "border-border/60 bg-muted/5"
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-bold font-mono">{formatPeriod(job.period)}</span>
                      <span className={`text-[7px] font-bold px-1 rounded-sm border ${
                        job.status === "done"
                          ? "bg-compliance-success-bg text-compliance-success border-success/15"
                          : job.status === "failed"
                          ? "bg-compliance-alert-bg text-compliance-alert border-alert/15"
                          : "bg-compliance-info-bg text-compliance-info border-info/15 animate-pulse"
                      }`}>
                        {job.status}
                      </span>
                    </div>
                    {job.status === "done" && (
                      <div className="flex justify-between items-center mt-1.5 text-[9px] text-muted-foreground">
                        <span>Matched: {job.summary?.matchedCount || 0} rows</span>
                        <span className="font-mono text-success font-bold">
                          {((job.summary?.matchedCount || 0) * 100 / (
                            (job.summary?.matchedCount || 0) +
                            (job.summary?.amountMismatchCount || 0) +
                            (job.summary?.inBooksNot2bCount || 0) +
                            (job.summary?.in2bNotBooksCount || 0) || 1
                          )).toFixed(0)}% match
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <DirectPaymentModal
        open={showCreditModal}
        onClose={() => setShowCreditModal(false)}
        initialMode="credits"
        initialCreditsQty={creditCostPerRecon}
        creditCostPerRecon={creditCostPerRecon}
      />
    </div>
  );
}
