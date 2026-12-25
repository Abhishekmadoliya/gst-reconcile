"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import {
  ShieldCheck,
  Download,
  UserCheck,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  X,
} from "lucide-react";

type ToastState = { message: string; variant: "success" | "error" } | null;

interface ConsentPreferences {
  marketingEmails: boolean;
  whatsappNotifications: boolean;
  productAnalytics: boolean;
  policyVersion?: string;
  updatedAt?: string;
}

interface NomineeData {
  fullName: string;
  relationship: string;
  email: string;
  phone?: string;
  updatedAt?: string;
}

export default function PrivacyControlsTab() {
  const queryClient = useQueryClient();
  const [toast, setToast] = useState<ToastState>(null);

  // Export state
  const [exportFormat, setExportFormat] = useState<"json" | "zip">("zip");
  const [includeReconciliations, setIncludeReconciliations] = useState(true);
  const [includeBilling, setIncludeBilling] = useState(true);
  const [includeAuditLogs, setIncludeAuditLogs] = useState(true);

  // Consent state
  const [consents, setConsents] = useState<ConsentPreferences>({
    marketingEmails: false,
    whatsappNotifications: true,
    productAnalytics: true,
    policyVersion: "2.0",
  });
  const [consentsSeeded, setConsentsSeeded] = useState(false);

  // Nominee state
  const [nominee, setNominee] = useState<NomineeData>({
    fullName: "",
    relationship: "",
    email: "",
    phone: "",
  });
  const [nomineeSeeded, setNomineeSeeded] = useState(false);

  // Erasure modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleteReason, setDeleteReason] = useState("");

  const showToast = (message: string, variant: "success" | "error") => {
    setToast({ message, variant });
    setTimeout(() => setToast(null), 5000);
  };

  // Load existing consent preferences (fails gracefully if backend endpoint isn't live yet)
  const { data: consentRes } = useQuery<ConsentPreferences | null>({
    queryKey: ["privacy", "consents"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/api/privacy/consents`);
        return res.data?.data ?? res.data ?? null;
      } catch {
        return null;
      }
    },
    retry: false,
  });

  useEffect(() => {
    if (consentRes && !consentsSeeded) {
      setConsents({
        marketingEmails: Boolean(consentRes.marketingEmails),
        whatsappNotifications: Boolean(consentRes.whatsappNotifications),
        productAnalytics: Boolean(consentRes.productAnalytics),
        policyVersion: consentRes.policyVersion || "2.0",
        updatedAt: consentRes.updatedAt,
      });
      setConsentsSeeded(true);
    }
  }, [consentRes, consentsSeeded]);

  // Load existing nominee
  const { data: nomineeRes } = useQuery<NomineeData | null>({
    queryKey: ["privacy", "nominee"],
    queryFn: async () => {
      try {
        const res = await api.get(`${API_URL}/api/privacy/nominee`);
        return res.data?.data ?? res.data ?? null;
      } catch {
        return null;
      }
    },
    retry: false,
  });

  useEffect(() => {
    if (nomineeRes && !nomineeSeeded) {
      setNominee({
        fullName: nomineeRes.fullName || "",
        relationship: nomineeRes.relationship || "",
        email: nomineeRes.email || "",
        phone: nomineeRes.phone || "",
        updatedAt: nomineeRes.updatedAt,
      });
      setNomineeSeeded(true);
    }
  }, [nomineeRes, nomineeSeeded]);

  // 1. Export / Download Data Mutation
  const exportMutation = useMutation({
    mutationFn: async () => {
      const res = await api.post(`${API_URL}/api/privacy/export`, {
        format: exportFormat,
        includeReconciliations,
        includeBilling,
        includeAuditLogs,
        requestedAt: new Date().toISOString(),
      });
      return res.data;
    },
    onSuccess: (data) => {
      const downloadUrl = data?.data?.downloadUrl || data?.downloadUrl;
      if (downloadUrl && typeof window !== "undefined") {
        window.open(downloadUrl, "_blank", "noopener,noreferrer");
        showToast("Your data export is ready and downloading.", "success");
      } else {
        showToast(
          data?.message ||
            "Export request submitted. A download link will be sent to your registered email.",
          "success"
        );
      }
    },
    onError: (err: any) => {
      showToast(
        err?.response?.data?.error?.message ||
          err?.response?.data?.message ||
          "Could not submit export request. Please try again or email privacy@taxsolver.in.",
        "error"
      );
    },
  });

  // 2. Save Consent Preferences Mutation
  const saveConsentsMutation = useMutation({
    mutationFn: async () => {
      const res = await api.patch(`${API_URL}/api/privacy/consents`, {
        marketingEmails: consents.marketingEmails,
        whatsappNotifications: consents.whatsappNotifications,
        productAnalytics: consents.productAnalytics,
        policyVersion: "2.0",
        updatedAt: new Date().toISOString(),
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["privacy", "consents"] });
      showToast("Consent preferences updated and logged.", "success");
    },
    onError: (err: any) => {
      showToast(
        err?.response?.data?.error?.message ||
          err?.response?.data?.message ||
          "Failed to update consent preferences.",
        "error"
      );
    },
  });

  // 3. Save Nominee Mutation
  const saveNomineeMutation = useMutation({
    mutationFn: async () => {
      const res = await api.put(`${API_URL}/api/privacy/nominee`, {
        fullName: nominee.fullName.trim(),
        relationship: nominee.relationship.trim(),
        email: nominee.email.trim(),
        phone: nominee.phone?.trim() || undefined,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["privacy", "nominee"] });
      showToast("Nominee details saved under DPDP Act Section 14.", "success");
    },
    onError: (err: any) => {
      showToast(
        err?.response?.data?.error?.message ||
          err?.response?.data?.message ||
          "Failed to save nominee details.",
        "error"
      );
    },
  });

  // 4. Remove Nominee Mutation
  const deleteNomineeMutation = useMutation({
    mutationFn: async () => {
      const res = await api.delete(`${API_URL}/api/privacy/nominee`);
      return res.data;
    },
    onSuccess: () => {
      setNominee({ fullName: "", relationship: "", email: "", phone: "" });
      queryClient.invalidateQueries({ queryKey: ["privacy", "nominee"] });
      showToast("Nominee removed.", "success");
    },
    onError: (err: any) => {
      showToast(
        err?.response?.data?.error?.message ||
          err?.response?.data?.message ||
          "Failed to remove nominee.",
        "error"
      );
    },
  });

  // 5. Account Erasure Request Mutation
  const erasureMutation = useMutation({
    mutationFn: async () => {
      const res = await api.post(`${API_URL}/api/privacy/erasure-request`, {
        confirmation: deleteConfirmText.trim(),
        reason: deleteReason.trim() || undefined,
        requestedAt: new Date().toISOString(),
      });
      return res.data;
    },
    onSuccess: (data) => {
      setShowDeleteModal(false);
      setDeleteConfirmText("");
      setDeleteReason("");
      showToast(
        data?.message ||
          "Erasure request submitted. Your account will be deleted within 30 days per our retention policy.",
        "success"
      );
    },
    onError: (err: any) => {
      showToast(
        err?.response?.data?.error?.message ||
          err?.response?.data?.message ||
          "Failed to submit erasure request. Contact privacy@taxsolver.in.",
        "error"
      );
    },
  });

  return (
    <div className="space-y-8 max-w-2xl text-left">
      {/* Header */}
      <div className="pb-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 stroke-[1.5] text-brand" />
            <span>Privacy &amp; DPDP Act controls</span>
          </h3>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
            Exercise your Data Principal rights under India&apos;s Digital
            Personal Data Protection Act, 2023.
          </p>
        </div>
        <Link
          href="/privacy-policy"
          className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline underline-offset-4 shrink-0"
        >
          <span>Privacy notice</span>
          <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
        </Link>
      </div>

      {/* Inline Status Toast */}
      {toast && (
        <div
          className={`p-3 border rounded-lg text-xs flex items-center gap-2 ${
            toast.variant === "success"
              ? "bg-success-bg border-success/25 text-success"
              : "bg-alert-bg border-alert/25 text-alert"
          }`}
        >
          {toast.variant === "success" ? (
            <CheckCircle2 className="h-4 w-4 stroke-[1.5] shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 stroke-[1.5] shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* 1. Download / Export My Data (Section 11) */}
      <section className="rounded-xl border border-border bg-surface-subtle p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
              <Download className="h-4 w-4 stroke-[1.5] text-brand" />
              <span>Download my data</span>
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Request a machine-readable copy of your profile, firm settings,
              GSTIN list, and selected workspace records (DPDP Act, Sec 11).
            </p>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground shrink-0">
            Sec 11
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-foreground">
            <input
              type="checkbox"
              checked={includeReconciliations}
              onChange={(e) => setIncludeReconciliations(e.target.checked)}
              className="accent-brand"
            />
            <span>Reconciliation history &amp; summaries</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-foreground">
            <input
              type="checkbox"
              checked={includeBilling}
              onChange={(e) => setIncludeBilling(e.target.checked)}
              className="accent-brand"
            />
            <span>Billing &amp; credit ledger</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-foreground">
            <input
              type="checkbox"
              checked={includeAuditLogs}
              onChange={(e) => setIncludeAuditLogs(e.target.checked)}
              className="accent-brand"
            />
            <span>Consent &amp; activity logs</span>
          </label>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Format:</span>
            <select
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value as "json" | "zip")}
              className="h-8 px-2.5 rounded-md border border-border-strong bg-card text-xs font-mono text-foreground"
            >
              <option value="zip">ZIP (CSV + JSON)</option>
              <option value="json">JSON only</option>
            </select>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => exportMutation.mutate()}
            disabled={exportMutation.isPending}
            className="inline-flex h-9 items-center justify-center gap-2 px-4 rounded-lg bg-primary text-primary-foreground hover:opacity-90 text-xs font-medium transition-opacity cursor-pointer disabled:opacity-50"
          >
            {exportMutation.isPending ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5 stroke-[1.5]" />
            )}
            <span>Request data export</span>
          </button>
        </div>
      </section>

      {/* 2. Manage Consent Preferences (Section 6) */}
      <section className="rounded-xl border border-border bg-surface-subtle p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-medium text-foreground">
              Manage consents
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Grant or withdraw consent for optional communications and
              analytics (DPDP Act, Sec 6). Essential account emails cannot be
              disabled.
            </p>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground shrink-0">
            Sec 6
          </span>
        </div>

        <div className="space-y-3 text-xs pt-1">
          <label className="flex items-start justify-between gap-4 p-3 rounded-lg border border-border bg-card cursor-pointer">
            <div>
              <p className="font-medium text-foreground">Marketing &amp; update emails</p>
              <p className="text-muted-foreground mt-0.5">
                Product announcements, tax guides, and compliance reminders.
              </p>
            </div>
            <input
              type="checkbox"
              checked={consents.marketingEmails}
              onChange={(e) =>
                setConsents({ ...consents, marketingEmails: e.target.checked })
              }
              className="mt-1 h-4 w-4 accent-brand shrink-0"
            />
          </label>

          <label className="flex items-start justify-between gap-4 p-3 rounded-lg border border-border bg-card cursor-pointer">
            <div>
              <p className="font-medium text-foreground">WhatsApp notifications</p>
              <p className="text-muted-foreground mt-0.5">
                Due date alerts and reconciliation completion messages.
              </p>
            </div>
            <input
              type="checkbox"
              checked={consents.whatsappNotifications}
              onChange={(e) =>
                setConsents({
                  ...consents,
                  whatsappNotifications: e.target.checked,
                })
              }
              className="mt-1 h-4 w-4 accent-brand shrink-0"
            />
          </label>

          <label className="flex items-start justify-between gap-4 p-3 rounded-lg border border-border bg-card cursor-pointer">
            <div>
              <p className="font-medium text-foreground">Product analytics</p>
              <p className="text-muted-foreground mt-0.5">
                Aggregate usage metrics to improve reliability and speed.
              </p>
            </div>
            <input
              type="checkbox"
              checked={consents.productAnalytics}
              onChange={(e) =>
                setConsents({ ...consents, productAnalytics: e.target.checked })
              }
              className="mt-1 h-4 w-4 accent-brand shrink-0"
            />
          </label>
        </div>

        <div className="pt-1 flex items-center justify-between gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => saveConsentsMutation.mutate()}
            disabled={saveConsentsMutation.isPending}
            className="inline-flex h-9 items-center justify-center gap-2 px-4 rounded-lg border border-border-strong bg-card hover:bg-muted text-foreground text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            {saveConsentsMutation.isPending && (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            )}
            <span>Save consent preferences</span>
          </button>
          <span className="text-[11px] font-mono text-muted-foreground">
            Policy v{consents.policyVersion || "2.0"}
          </span>
        </div>
      </section>

      {/* 3. Nominate a Representative (Section 14) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (nominee.fullName.trim() && nominee.email.trim()) {
            saveNomineeMutation.mutate();
          }
        }}
        className="rounded-xl border border-border bg-surface-subtle p-5 space-y-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
              <UserCheck className="h-4 w-4 stroke-[1.5] text-brand" />
              <span>Nominee designation</span>
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Optionally nominate an individual to exercise your DPDP Act rights
              in the event of death or incapacity (DPDP Act, Sec 14).
            </p>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground shrink-0">
            Sec 14
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <label className="text-xs font-medium text-foreground">
              Full name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rajesh Verma"
              value={nominee.fullName}
              onChange={(e) => setNominee({ ...nominee, fullName: e.target.value })}
              className="w-full h-9 px-3 border border-border-strong bg-card rounded-lg text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-foreground">
              Relationship / role
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Partner / Spouse / Legal heir"
              value={nominee.relationship}
              onChange={(e) =>
                setNominee({ ...nominee, relationship: e.target.value })
              }
              className="w-full h-9 px-3 border border-border-strong bg-card rounded-lg text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-foreground">
              Email address
            </label>
            <input
              type="email"
              required
              placeholder="nominee@example.com"
              value={nominee.email}
              onChange={(e) => setNominee({ ...nominee, email: e.target.value })}
              className="w-full h-9 px-3 border border-border-strong bg-card rounded-lg text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-foreground">
              Phone (optional)
            </label>
            <input
              type="tel"
              placeholder="+91 98XXXXXXXX"
              value={nominee.phone || ""}
              onChange={(e) => setNominee({ ...nominee, phone: e.target.value })}
              className="w-full h-9 px-3 border border-border-strong bg-card rounded-lg text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="submit"
            disabled={saveNomineeMutation.isPending}
            className="inline-flex h-9 items-center justify-center gap-2 px-4 rounded-lg border border-border-strong bg-card hover:bg-muted text-foreground text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            {saveNomineeMutation.isPending && (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            )}
            <span>Save nominee</span>
          </button>

          {(nominee.fullName || nominee.email) && (
            <button
              type="button"
              onClick={() => deleteNomineeMutation.mutate()}
              disabled={deleteNomineeMutation.isPending}
              className="inline-flex h-9 items-center justify-center gap-1.5 px-3 rounded-lg text-xs font-medium text-muted-foreground hover:text-alert hover:bg-alert-bg transition-colors cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Remove</span>
            </button>
          )}
        </div>
      </form>

      {/* 4. Erase Data / Delete Account (Section 12) */}
      <section className="rounded-xl border border-alert/25 bg-alert-bg/50 p-5 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-medium text-alert flex items-center gap-2">
              <Trash2 className="h-4 w-4 stroke-[1.5]" />
              <span>Delete account &amp; erase data</span>
            </h4>
            <p className="text-xs text-text-secondary leading-relaxed">
              Submit a formal erasure request (DPDP Act, Sec 12). Active
              sessions and GSP tokens are revoked, and workspace data is deleted
              within 30 days. Statutory tax invoices are retained solely as
              required under Indian law.
            </p>
          </div>
          <span className="text-[11px] font-mono text-alert/80 shrink-0">
            Sec 12
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowDeleteModal(true)}
          className="inline-flex h-9 items-center justify-center gap-2 px-4 rounded-lg border border-alert/35 bg-card hover:bg-alert-bg text-alert text-xs font-medium transition-colors cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
          <span>Request account deletion</span>
        </button>
      </section>

      {/* Grievance Officer Footer */}
      <div className="pt-4 border-t border-border text-xs text-muted-foreground leading-relaxed">
        For formal privacy complaints or assistance, write to our Grievance
        Officer at{" "}
        <a
          href="mailto:privacy@taxsolver.in"
          className="font-mono text-brand hover:underline underline-offset-4"
        >
          privacy@taxsolver.in
        </a>
        . Requests are acknowledged within 48 hours and resolved within 30 days.
      </div>

      {/* Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-card border border-border-strong rounded-2xl p-6 max-w-sm w-full shadow-[var(--shadow-lg)] relative space-y-4 ts-enter">
            <button
              type="button"
              onClick={() => {
                setShowDeleteModal(false);
                setDeleteConfirmText("");
              }}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>

            <div className="space-y-1.5">
              <h4 className="text-base font-medium text-foreground">
                Confirm account erasure
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This initiates deletion of your TaxSolver account, uploaded
                registers, and GSP connections. Type{" "}
                <span className="font-mono font-medium text-foreground">
                  DELETE
                </span>{" "}
                to confirm.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <input
                type="text"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="Type DELETE"
                className="w-full h-10 px-3 border border-border-strong bg-background rounded-lg font-mono text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-alert"
              />
              <textarea
                value={deleteReason}
                onChange={(e) => setDeleteReason(e.target.value)}
                placeholder="Optional reason for leaving"
                rows={2}
                className="w-full p-2.5 border border-border bg-background rounded-lg text-xs text-foreground resize-none focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmText("");
                }}
                className="flex-1 h-10 border border-border-strong rounded-lg text-xs font-medium hover:bg-muted transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={
                  deleteConfirmText.trim() !== "DELETE" ||
                  erasureMutation.isPending
                }
                onClick={() => erasureMutation.mutate()}
                className="flex-1 h-10 bg-alert text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5"
              >
                {erasureMutation.isPending && (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                )}
                <span>Confirm delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
