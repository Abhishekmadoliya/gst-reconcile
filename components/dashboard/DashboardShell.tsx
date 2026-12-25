"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import ThemeToggle from "@/components/ThemeToggle";
import { useAuthStore } from "@/store/useAuthStore";
import { useDashboardStore } from "@/store/useDashboardStore";
import {
  Building2,
  Plus,
  Trash2,
  Link2,
  Loader2,
  AlertCircle,
  X,
  CheckCircle2,
  ShieldCheck,
  Search,
  LogOut,
  TrendingUp,
  RefreshCw,
  Calendar,
  BarChart2,
  Mail,
  FileText,
  CreditCard,
  Settings,
  ChevronsUpDown,
  Menu,
} from "lucide-react";
import TaxSolverLogo from "@/components/logos/v1";

interface Gstin {
  id: string;
  gstin: string;
  legalName: string | null;
  tradeName: string | null;
  status: "pending" | "connected" | "expired" | "error";
  createdAt: string;
}

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const queryClient = useQueryClient();
  const { user, logout } = useAuthStore();
  const { selectedGstinId, setSelectedGstinId, selectedJobId, setSelectedJobId } = useDashboardStore();
  const pathname = usePathname();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [clientSearch, setClientSearch] = useState("");
  const [showAddClient, setShowAddClient] = useState(false);
  const [newGstin, setNewGstin] = useState("");
  const [newLegalName, setNewLegalName] = useState("");
  const [newTradeName, setNewTradeName] = useState("");

  const [connectingGstin, setConnectingGstin] = useState<Gstin | null>(null);
  const [gspUsername, setGspUsername] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpRequestId, setOtpRequestId] = useState("");
  const [otpCode, setOtpCode] = useState("");

  const [notification, setNotification] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [showClientDropdown, setShowClientDropdown] = useState(false);

  const { data: gstinsRes, isLoading: isGstinsLoading } = useQuery({
    queryKey: ["gstins"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/gstins`);
      return res.data;
    },
  });

  const gstins: Gstin[] = gstinsRes?.data || [];

  const { data: firmRes } = useQuery<{
    success: boolean;
    data: {
      id: string;
      name: string;
      plan: string;
      reconCredits?: number;
      billingStatus: string;
      subscriptionExpiresAt?: string | null;
      createdAt?: string | null;
    };
  }>({
    queryKey: ["settings", "firm"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/settings/firm`);
      return res.data;
    },
  });

  const firm = firmRes?.data;

  useEffect(() => {
    if (gstins.length > 0 && !selectedGstinId) {
      setSelectedGstinId(gstins[0].id);
    }
  }, [gstins, selectedGstinId, setSelectedGstinId]);

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  const activeClient = gstins.find((g) => g.id === selectedGstinId) || null;

  const addGstinMutation = useMutation({
    mutationFn: async (payload: { gstin: string; legalName?: string; tradeName?: string }) => {
      const res = await api.post(`${API_URL}/api/gstins`, payload);
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["gstins"] });
      setNotification({ type: "success", msg: `Client GSTIN ${data.data.gstin} registered.` });
      setNewGstin("");
      setNewLegalName("");
      setNewTradeName("");
      setShowAddClient(false);
      setSelectedGstinId(data.data.id);
    },
    onError: (err: any) => {
      setNotification({
        type: "error",
        msg: err.response?.data?.error?.message || "Failed to add client. Check firm limits.",
      });
    },
  });

  const deleteGstinMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await api.delete(`${API_URL}/api/gstins/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gstins"] });
      setNotification({ type: "success", msg: "Client GSTIN deleted." });
      setSelectedGstinId(null);
    },
    onError: (err: any) => {
      setNotification({
        type: "error",
        msg: err.response?.data?.error?.message || "Failed to delete client.",
      });
    },
  });

  const requestOtpMutation = useMutation({
    mutationFn: async ({ id, username }: { id: string; username: string }) => {
      const res = await api.post(`${API_URL}/api/gstins/${id}/connect`, { username });
      return res.data;
    },
    onSuccess: (data) => {
      setOtpSent(true);
      setOtpRequestId(data.data.requestId);
      setNotification({ type: "success", msg: "OTP sent to GST registered phone." });
    },
    onError: (err: any) => {
      setNotification({
        type: "error",
        msg: err.response?.data?.error?.message || "Failed to send OTP. Confirm GSP username.",
      });
    },
  });

  const verifyOtpMutation = useMutation({
    mutationFn: async ({ id, otp, requestId, username }: { id: string; otp: string; requestId: string; username: string }) => {
      const res = await api.post(`${API_URL}/api/gstins/${id}/verify-otp`, { otp, requestId, username });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gstins"] });
      setNotification({ type: "success", msg: "GSP connection verified and linked." });
      closeConnectModal();
    },
    onError: (err: any) => {
      setNotification({
        type: "error",
        msg: err.response?.data?.error?.message || "Incorrect verification OTP.",
      });
    },
  });

  const handleAddClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotification(null);
    const cleanGstin = newGstin.trim().toUpperCase();
    if (!/^[0-9A-Z]{15}$/.test(cleanGstin)) {
      setNotification({ type: "error", msg: "GSTIN format invalid. Must be 15 characters." });
      return;
    }
    addGstinMutation.mutate({
      gstin: cleanGstin,
      legalName: newLegalName.trim() || undefined,
      tradeName: newTradeName.trim() || undefined,
    });
  };

  const startConnectFlow = (gstin: Gstin) => {
    setConnectingGstin(gstin);
    setGspUsername("");
    setOtpSent(false);
    setOtpRequestId("");
    setOtpCode("");
    setNotification(null);
  };

  const closeConnectModal = () => {
    setConnectingGstin(null);
    setOtpSent(false);
    setOtpRequestId("");
    setOtpCode("");
  };

  const handleConnectRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!connectingGstin) return;
    setNotification(null);
    requestOtpMutation.mutate({
      id: connectingGstin.id,
      username: gspUsername.trim(),
    });
  };

  const handleOtpVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!connectingGstin || !otpRequestId) return;
    setNotification(null);
    verifyOtpMutation.mutate({
      id: connectingGstin.id,
      otp: otpCode.trim(),
      requestId: otpRequestId,
      username: gspUsername.trim(),
    });
  };

  const filteredGstins = gstins.filter(
    (g) =>
      g.gstin.toLowerCase().includes(clientSearch.toLowerCase()) ||
      (g.tradeName || "").toLowerCase().includes(clientSearch.toLowerCase()) ||
      (g.legalName || "").toLowerCase().includes(clientSearch.toLowerCase())
  );

  const getStatusDotClass = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-success";
      case "expired":
      case "error":
        return "bg-warn";
      default:
        return "bg-muted-foreground/50";
    }
  };

  const navItems = [
    { path: "/dashboard", label: "Overview", icon: TrendingUp },
    { path: "/dashboard/reconcile/new", label: "Run autopilot", icon: RefreshCw },
    { path: "/dashboard/gstins", label: "GSTINs", icon: Building2 },
    { path: "/dashboard/history", label: "History", icon: Calendar },
    { path: "/dashboard/reports", label: "Reports", icon: BarChart2 },
    { path: "/dashboard/follow-ups", label: "Follow-ups", icon: Mail },
    { path: "/dashboard/gstr3b", label: "GSTR-3B", icon: FileText },
    { path: "/dashboard/gstr1", label: "Outward (GSTR-1)", icon: BarChart2 },
    { path: "/dashboard/billing", label: "Billing", icon: CreditCard },
    { path: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-surface-deep">
      {/* Client Switcher */}
      <div className="relative px-4 py-3 border-b border-border shrink-0">
        <label className="text-xs text-muted-foreground block mb-1.5">
          Active client
        </label>
        <button
          type="button"
          onClick={() => setShowClientDropdown(!showClientDropdown)}
          className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-card hover:bg-muted border border-border rounded-lg text-left transition-colors duration-150 cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`h-2 w-2 rounded-full shrink-0 ${
                activeClient ? getStatusDotClass(activeClient.status) : "bg-muted-foreground/45"
              }`}
            />
            <div className="truncate">
              <p className="text-[13px] font-medium text-foreground truncate">
                {activeClient
                  ? activeClient.tradeName || activeClient.legalName || "Unnamed business"
                  : "Select client"}
              </p>
              {activeClient && (
                <p className="text-[11px] font-mono text-muted-foreground mt-0.5 truncate">
                  {activeClient.gstin}
                </p>
              )}
            </div>
          </div>
          <ChevronsUpDown className="h-4 w-4 stroke-[1.5] text-muted-foreground shrink-0" />
        </button>

        {showClientDropdown && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowClientDropdown(false)}
            />
            <div className="absolute left-4 right-4 mt-1.5 bg-popover border border-border-strong rounded-xl shadow-[var(--shadow-lg)] z-50 flex flex-col max-h-96 overflow-hidden ts-enter">
              <div className="p-2 border-b border-border relative">
                <Search className="absolute left-4.5 top-4 h-3.5 w-3.5 stroke-[1.5] text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search client"
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  className="w-full pl-8 pr-2.5 py-1.5 border border-border bg-background text-xs rounded-lg focus:outline-none focus:ring-1 focus:ring-ring text-foreground"
                />
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-border py-1 max-h-60">
                {isGstinsLoading ? (
                  <div className="p-4 text-center text-xs text-muted-foreground flex items-center justify-center gap-2">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading
                  </div>
                ) : filteredGstins.length === 0 ? (
                  <div className="p-4 text-center text-xs text-muted-foreground">
                    No clients found
                  </div>
                ) : (
                  filteredGstins.map((client) => (
                    <div
                      key={client.id}
                      className={`w-full flex items-center justify-between gap-2 p-2.5 hover:bg-muted transition-colors duration-150 ${
                        client.id === selectedGstinId ? "bg-muted" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedGstinId(client.id);
                          setSelectedJobId(null);
                          setShowClientDropdown(false);
                        }}
                        className="flex-1 text-left min-w-0 cursor-pointer"
                      >
                        <p className="text-[13px] font-medium text-foreground truncate">
                          {client.tradeName || client.legalName || "Unnamed business"}
                        </p>
                        <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
                          {client.gstin}
                        </p>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`h-2 w-2 rounded-full ${getStatusDotClass(client.status)}`} />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (
                              confirm(
                                `Delete client ${client.tradeName || client.legalName || client.gstin}?`
                              )
                            ) {
                              deleteGstinMutation.mutate(client.id);
                            }
                          }}
                          className="p-1.5 hover:bg-alert-bg text-muted-foreground hover:text-alert rounded-md transition-colors duration-150 cursor-pointer"
                          title="Delete client"
                        >
                          <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-2 border-t border-border bg-surface-subtle">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddClient(true);
                    setShowClientDropdown(false);
                  }}
                  className="w-full py-2 px-3 bg-primary text-primary-foreground hover:opacity-90 text-xs font-medium rounded-lg transition-opacity duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5 stroke-[1.5]" />
                  <span>Register client</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 min-h-0 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((tab) => {
          const isActive = pathname === tab.path;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.path}
              href={tab.path}
              className={`w-full h-9 flex items-center gap-2.5 px-3 text-[13px] font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                isActive
                  ? "bg-card text-foreground border border-border-strong shadow-[var(--shadow-xs)]"
                  : "text-muted-foreground border border-transparent hover:bg-card/60 hover:text-foreground"
              }`}
            >
              <Icon
                className={`h-4 w-4 stroke-[1.5] shrink-0 ${
                  isActive ? "text-brand" : "text-muted-foreground"
                }`}
              />
              <span>{tab.label}</span>
            </Link>
          );
        })}

        {selectedJobId && (
          <Link
            href={`/dashboard/reconcile/${selectedJobId}`}
            className={`w-full h-9 flex items-center gap-2.5 px-3 text-[13px] font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
              pathname.startsWith("/dashboard/reconcile/") && pathname !== "/dashboard/reconcile/new"
                ? "bg-info-bg text-info border border-info/25"
                : "text-muted-foreground border border-transparent hover:bg-card/60 hover:text-foreground"
            }`}
          >
            <FileText className="h-4 w-4 stroke-[1.5] shrink-0" />
            <span>Results ledger</span>
          </Link>
        )}
      </nav>

      {/* Active Client GSP Status Card */}
      {activeClient && activeClient.status === "connected" && (
        <div className="mx-3 mb-3 p-3 bg-success-bg border border-success/20 rounded-xl shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 stroke-[1.5] text-success" />
            <span className="text-xs font-medium text-success">
              GSP active
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1 leading-snug">
            Secure handshake active for live return fetching.
          </p>
        </div>
      )}

      {activeClient && activeClient.status !== "connected" && (
        <div className="mx-3 mb-3 p-3 bg-warn-bg border border-warn/25 rounded-xl shrink-0">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 stroke-[1.5] text-warn" />
            <span className="text-xs font-medium text-warn">
              GSP unlinked
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1 leading-snug">
            Link this GSTIN to enable automatic GSTR-2B sync.
          </p>
          <button
            type="button"
            onClick={() => startConnectFlow(activeClient)}
            className="w-full mt-2.5 h-8 px-3 bg-card hover:bg-muted border border-border-strong text-foreground text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors duration-150"
          >
            <Link2 className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Link GSP credentials</span>
          </button>
        </div>
      )}

      {!activeClient && (
        <div className="mx-3 mb-3 p-3 bg-card border border-border rounded-xl text-center shrink-0">
          <p className="text-xs text-muted-foreground leading-snug">
            Select or register a client GSTIN to start.
          </p>
        </div>
      )}

      {/* Sidebar Footer */}
      <div className="p-3.5 border-t border-border bg-card/50 mt-auto shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-foreground truncate leading-tight">
              {user?.name || "CA Officer"}
            </p>
            <p className="text-xs text-muted-foreground truncate leading-tight mt-0.5">
              {firm?.name || user?.firmName || "CA Firm"}
            </p>
            {firm ? (
              <Link
                href="/dashboard/billing"
                className="inline-flex items-center mt-2 px-2 py-0.5 rounded-md text-xs font-mono font-medium bg-brand-soft text-brand border border-brand-border hover:opacity-90 transition-opacity ts-num"
              >
                {firm.reconCredits ?? 0} credits
              </Link>
            ) : null}
          </div>
          <button
            type="button"
            onClick={logout}
            className="h-9 w-9 inline-flex items-center justify-center hover:bg-alert-bg text-muted-foreground hover:text-alert rounded-lg transition-colors duration-150 cursor-pointer shrink-0"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col bg-background h-screen max-h-screen overflow-hidden text-foreground transition-colors duration-150">
      {/* Global Top Bar */}
      <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 sm:px-6 shrink-0 z-30 gap-3">
        <div className="flex items-center gap-3 sm:gap-5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted transition-colors duration-150 cursor-pointer shrink-0"
            aria-label="Open workspace navigation"
          >
            <Menu className="h-4 w-4 stroke-[1.5]" />
          </button>

          <Link
            href="/"
            className="inline-flex items-center shrink-0 hover:opacity-85 transition-opacity duration-150"
          >
            <TaxSolverLogo size={21} />
          </Link>

          {activeClient ? (
            <div className="hidden md:flex items-center gap-2.5 text-xs border-l border-border pl-5 py-1 min-w-0">
              <span className="font-medium text-foreground truncate max-w-[200px]">
                {activeClient.tradeName || activeClient.legalName || "Unnamed business"}
              </span>
              <span className="font-mono text-muted-foreground shrink-0">
                {activeClient.gstin}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium shrink-0 ${
                  activeClient.status === "connected"
                    ? "bg-success-bg text-success border border-success/20"
                    : "bg-warn-bg text-warn border border-warn/20"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${getStatusDotClass(activeClient.status)}`} />
                {activeClient.status === "connected" ? "Linked" : "Offline"}
              </span>
            </div>
          ) : (
            <div className="hidden md:flex items-center text-xs border-l border-border pl-5 py-1 text-warn font-medium">
              No client selected
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {notification && (
            <button
              type="button"
              onClick={() => setNotification(null)}
              className={`hidden sm:flex py-1 px-3 border rounded-lg text-xs font-medium items-center gap-1.5 cursor-pointer max-w-[280px] truncate ${
                notification.type === "success"
                  ? "bg-success-bg text-success border-success/25"
                  : "bg-alert-bg text-alert border-alert/25"
              }`}
            >
              {notification.type === "success" ? (
                <CheckCircle2 className="h-3.5 w-3.5 stroke-[1.5] shrink-0" />
              ) : (
                <AlertCircle className="h-3.5 w-3.5 stroke-[1.5] shrink-0" />
              )}
              <span className="truncate">{notification.msg}</span>
            </button>
          )}

          {firm ? (
            <Link
              href="/dashboard/billing"
              className="hidden md:inline-flex items-center px-2.5 py-1 border border-border bg-surface-subtle text-foreground rounded-lg text-xs font-mono font-medium hover:bg-muted transition-colors duration-150 ts-num"
              title="Manage Pay-As-You-Use credits"
            >
              {firm.reconCredits ?? 0} credits
            </Link>
          ) : null}

          <ThemeToggle />

          <div className="hidden sm:flex items-center border-l border-border pl-3">
            <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
              {user?.name
                ? user.name
                    .split(" ")
                    .map((n: string) => (n ? n[0] : ""))
                    .join("")
                    .toUpperCase()
                    .substring(0, 2)
                : "CA"}
            </div>
          </div>
        </div>
      </header>

      {/* Workspace Grid */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-64 border-r border-border flex-col h-full shrink-0">
          {sidebarContent}
        </aside>

        {/* Mobile Slide-Over Sidebar */}
        {mobileNavOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
              onClick={() => setMobileNavOpen(false)}
            />
            <aside className="relative z-10 w-72 max-w-[85vw] h-full border-r border-border-strong shadow-[var(--shadow-lg)] flex flex-col">
              <div className="h-14 px-4 border-b border-border bg-card flex items-center justify-between shrink-0">
                <TaxSolverLogo size={20} />
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground cursor-pointer"
                  aria-label="Close workspace navigation"
                >
                  <X className="h-4 w-4 stroke-[1.5]" />
                </button>
              </div>
              <div className="flex-1 min-h-0">{sidebarContent}</div>
            </aside>
          </div>
        )}

        {/* Main Workspace Canvas */}
        <main className="flex-1 min-h-0 overflow-y-auto bg-background transition-colors duration-150">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Add Client Modal */}
      {showAddClient && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4 z-50">
          <div className="bg-card border border-border-strong w-full max-w-sm rounded-2xl p-6 shadow-[var(--shadow-lg)] relative ts-enter">
            <button
              type="button"
              onClick={() => {
                setShowAddClient(false);
                setNotification(null);
              }}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>

            <h3 className="text-base font-medium text-foreground flex items-center gap-2 mb-1">
              <Building2 className="h-4 w-4 stroke-[1.5] text-brand" />
              <span>Register client GSTIN</span>
            </h3>
            <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
              Add a new business profile to your CA firm ledger.
            </p>

            <form onSubmit={handleAddClientSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  GSTIN (15 characters)
                </label>
                <input
                  type="text"
                  maxLength={15}
                  placeholder="27AAAAA0000A1Z1"
                  value={newGstin}
                  onChange={(e) => setNewGstin(e.target.value.toUpperCase())}
                  required
                  className="w-full h-10 px-3 border border-border-strong bg-background text-sm font-mono rounded-lg focus:outline-none focus:ring-1 focus:ring-ring text-foreground"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Trade name or legal name (optional)
                </label>
                <input
                  type="text"
                  placeholder="Business trade name"
                  value={newTradeName}
                  onChange={(e) => setNewTradeName(e.target.value)}
                  className="w-full h-10 px-3 border border-border-strong bg-background text-sm rounded-lg focus:outline-none focus:ring-1 focus:ring-ring text-foreground"
                />
              </div>
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddClient(false)}
                  className="flex-1 h-10 border border-border-strong hover:bg-muted text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addGstinMutation.isPending}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 bg-primary text-primary-foreground hover:opacity-90 text-sm font-medium rounded-lg transition-opacity duration-150 cursor-pointer"
                >
                  {addGstinMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Register"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GSP OTP Link Modal */}
      {connectingGstin && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4 z-50">
          <div className="bg-card border border-border-strong w-full max-w-sm rounded-2xl p-6 shadow-[var(--shadow-lg)] relative ts-enter">
            <button
              type="button"
              onClick={closeConnectModal}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>

            <h3 className="text-base font-medium text-foreground flex items-center gap-2 mb-1">
              <Building2 className="h-4 w-4 stroke-[1.5] text-brand" />
              <span>Link GSP credentials</span>
            </h3>
            <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
              Establish a secure GSP link for{" "}
              <span className="font-mono font-medium text-foreground">
                {connectingGstin.gstin}
              </span>
            </p>

            {!otpSent ? (
              <form onSubmit={handleConnectRequest} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">
                    GSTN portal username
                  </label>
                  <input
                    type="text"
                    placeholder="Enter GSTN username"
                    value={gspUsername}
                    onChange={(e) => setGspUsername(e.target.value)}
                    required
                    className="w-full h-10 px-3 border border-border-strong bg-background text-sm rounded-lg focus:outline-none focus:ring-1 focus:ring-ring text-foreground"
                  />
                  <span className="text-xs text-muted-foreground block leading-snug pt-0.5">
                    Sandbox GSP expects sandbox-registered username credentials.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={requestOtpMutation.isPending}
                  className="w-full flex items-center justify-center gap-2 h-10 bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium rounded-lg transition-opacity duration-150 cursor-pointer disabled:opacity-50"
                >
                  {requestOtpMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Dispatching OTP
                    </>
                  ) : (
                    "Send GSP OTP"
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleOtpVerifySubmit} className="space-y-4">
                <div className="p-3 rounded-lg bg-surface-subtle border border-border text-xs text-text-secondary leading-relaxed">
                  An OTP has been dispatched by the GSP. Enter the 6-digit code.
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">
                    Verification code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                    required
                    className="w-full h-11 tracking-[0.4em] text-center font-mono font-medium px-3 border border-border-strong bg-background text-base rounded-lg focus:outline-none focus:ring-1 focus:ring-ring text-foreground"
                  />
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="flex-1 h-10 border border-border-strong hover:bg-muted text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={verifyOtpMutation.isPending}
                    className="flex-1 flex items-center justify-center gap-1.5 h-10 bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium rounded-lg transition-opacity duration-150 cursor-pointer disabled:opacity-50"
                  >
                    {verifyOtpMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Linking
                      </>
                    ) : (
                      "Verify link"
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
