"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import { formatINR } from "@/lib/pricing-plans";
import DirectPaymentModal from "@/components/dashboard/DirectPaymentModal";
import {
  Building,
  Loader2,
  FileSpreadsheet,
  ArrowRight,
  ExternalLink,
  HelpCircle,
  Coins,
  CheckCircle2,
} from "lucide-react";

interface FirmProfile {
  id: string;
  name: string;
  plan: string;
  gstinLimit: number;
  reconCredits?: number;
  billingStatus: string;
}

interface PaymentOrderRow {
  id: string;
  orderNumber: string;
  invoiceNumber: string | null;
  planName: string;
  totalAmount: number;
  status: string;
  paidAt: string | null;
  createdAt: string;
}

export default function BillingPage() {
  const [payModal, setPayModal] = useState<{
    open: boolean;
    creditsQty?: number;
  }>({ open: false });

  const { data: firmRes, isLoading: isFirmLoading } = useQuery<{
    success: boolean;
    data: FirmProfile;
  }>({
    queryKey: ["settings", "firm"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/settings/firm`);
      return res.data;
    },
  });

  const { data: gstinsRes, isLoading: isGstinsLoading } = useQuery({
    queryKey: ["gstins"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/gstins`);
      return res.data;
    },
  });

  const { data: ordersRes, isLoading: isOrdersLoading } = useQuery<{
    success: boolean;
    data: PaymentOrderRow[];
  }>({
    queryKey: ["payments", "orders"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/payments/orders`);
      return res.data;
    },
  });

  const { data: walletRes } = useQuery<{
    success: boolean;
    data: {
      plan: string;
      reconCredits: number;
      creditCostPerRecon: number;
      gstinLimit: number;
    };
  }>({
    queryKey: ["payments", "credit-wallet"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/payments/credit-wallet`);
      return res.data;
    },
  });

  if (isFirmLoading || isGstinsLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const firm = firmRes?.data;
  const gstinsCount = gstinsRes?.data?.length || 0;
  const orders = ordersRes?.data || [];
  const wallet = walletRes?.data;

  const creditBalance = wallet?.reconCredits ?? firm?.reconCredits ?? 0;
  const creditCost = wallet?.creditCostPerRecon ?? 20;
  const maxGstinsLimit = wallet?.gstinLimit ?? firm?.gstinLimit ?? 25;
  const quotaPct = Math.min(Math.round((gstinsCount * 100) / maxGstinsLimit), 100);
  const reconsAvailable = Math.floor(creditBalance / creditCost);

  const creditPacks = [
    {
      amount: creditCost,
      title: "Single Reconciliation",
      subtitle: "Minimum top-up · 1 recon run",
    },
    {
      amount: 200,
      title: "Starter Pack",
      subtitle: `${Math.floor(200 / creditCost)} reconciliations`,
    },
    {
      amount: 500,
      title: "Practice Pack",
      subtitle: `${Math.floor(500 / creditCost)} reconciliations`,
    },
    {
      amount: 1000,
      title: "Volume Pack",
      subtitle: `${Math.floor(1000 / creditCost)} reconciliations`,
    },
  ].filter(
    (pack, idx, arr) => arr.findIndex((p) => p.amount === pack.amount) === idx,
  );

  return (
    <div className="space-y-6 text-left">
      {/* 1. CREDIT WALLET HEADER */}
      <div className="p-5 bg-card border border-border rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs text-[10px] font-semibold bg-primary/10 text-primary border border-primary/20">
              <Coins className="h-3 w-3" /> Pay-As-You-Use Credits
            </span>
            <span className="text-[11px] font-mono tabular-nums text-muted-foreground">
              1 Credit = ₹1
            </span>
          </div>
          <h2 className="text-base font-semibold text-foreground">
            {firm?.name || "Your Practice"}
          </h2>
          <p className="text-xs text-muted-foreground">
            Available balance:{" "}
            <strong className="text-foreground font-mono tabular-nums">
              {creditBalance} Credits ({formatINR(creditBalance)})
            </strong>{" "}
            · {creditCost} credits per GSTR-2B fetch &amp; reconciliation
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPayModal({ open: true, creditsQty: creditCost })}
          className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <span>Add Credits</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 2. WALLET & GSTIN CAPACITY */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-card border border-border rounded-sm space-y-1.5">
          <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <Coins className="h-3.5 w-3.5 text-primary" /> Recon Credit Balance
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold font-mono tabular-nums text-foreground">
              {creditBalance.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-muted-foreground font-mono tabular-nums">
              Credits ({reconsAvailable} {reconsAvailable === 1 ? "recon" : "recons"} ready)
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Deducted once per reconciliation job. Auto-refunded if a job fails.
          </p>
        </div>

        <div className="p-4 bg-card border border-border rounded-sm space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground font-medium flex items-center gap-1.5">
              <Building className="h-3.5 w-3.5 text-primary" /> Client GSTIN Slots
            </span>
            <span className="font-semibold text-foreground font-mono tabular-nums">
              {gstinsCount} / {maxGstinsLimit}
            </span>
          </div>
          <div className="w-full bg-muted rounded-none h-2 overflow-hidden border border-border/20">
            <div
              className={`h-full transition-colors duration-200 ${
                quotaPct > 90
                  ? "bg-red-500"
                  : quotaPct > 70
                    ? "bg-yellow-500"
                    : "bg-emerald-500"
              }`}
              style={{ width: `${quotaPct}%` }}
            />
          </div>
          <p className="text-[11px] text-muted-foreground flex justify-between tabular-nums">
            <span>Utilization: {quotaPct}%</span>
            <span>{Math.max(0, maxGstinsLimit - gstinsCount)} slots remaining</span>
          </p>
        </div>
      </div>

      {/* 3. TOP-UP PACKS & PAYMENT HISTORY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <h3 className="text-xs font-semibold text-foreground">
              Top Up Reconciliation Credits
            </h3>
            <span className="text-[11px] font-mono tabular-nums text-muted-foreground">
              Min {creditCost} Credits ({formatINR(creditCost)})
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {creditPacks.map((pack) => (
              <div
                key={pack.amount}
                className="p-4 bg-card border border-border rounded-sm flex flex-col justify-between gap-4 hover:border-foreground/30 transition-colors"
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold text-foreground">
                      {pack.title}
                    </span>
                    <span className="text-lg font-semibold font-mono tabular-nums text-foreground">
                      {formatINR(pack.amount)}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    {pack.subtitle}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[11px] text-muted-foreground">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span>{pack.amount} Recon Credits added instantly</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span>Includes GSTR-2B fetch &amp; 3-tier matching</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setPayModal({ open: true, creditsQty: pack.amount })
                  }
                  className="w-full flex items-center justify-center gap-1.5 py-2 border border-border hover:border-primary text-xs font-semibold rounded-sm transition-colors cursor-pointer text-foreground hover:text-primary bg-card hover:bg-muted/20"
                >
                  <span>Buy {pack.amount} Credits</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-muted/30 border border-border rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-foreground">
                Custom Credit Amount
              </p>
              <p className="text-[11px] text-muted-foreground">
                Top up any amount from {formatINR(creditCost)} upwards via Razorpay.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setPayModal({ open: true, creditsQty: creditCost })
              }
              className="px-3.5 py-1.5 bg-foreground text-background text-xs font-semibold rounded-sm hover:opacity-90 transition-opacity cursor-pointer shrink-0"
            >
              Enter Custom Amount
            </button>
          </div>
        </div>

        {/* Payment Receipts History */}
        <div className="space-y-4">
          <div className="pb-2 border-b border-border flex items-center justify-between">
            <h3 className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <FileSpreadsheet className="h-3.5 w-3.5 text-primary" /> Payment Receipts
            </h3>
            <span className="text-[11px] font-mono tabular-nums text-muted-foreground">
              {orders.length} orders
            </span>
          </div>

          {isOrdersLoading ? (
            <div className="py-12 flex justify-center">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-3 border border-border rounded-sm bg-card space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-primary font-semibold">
                        {ord.invoiceNumber || ord.orderNumber}
                      </span>
                      <h4 className="text-xs font-semibold text-foreground">
                        {ord.planName}
                      </h4>
                    </div>
                    <span
                      className={`px-1.5 py-0.5 text-[10px] font-medium rounded-xs border ${
                        ord.status === "paid"
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30"
                          : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/30"
                      }`}
                    >
                      {ord.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/40 font-mono tabular-nums">
                    <span>
                      {new Date(ord.paidAt || ord.createdAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </span>
                    <span className="font-semibold text-foreground">
                      {formatINR(ord.totalAmount)}
                    </span>
                  </div>

                  {ord.status === "paid" && (
                    <a
                      href={`/checkout?orderId=${ord.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full flex items-center justify-center gap-1 py-1 text-[11px] font-medium text-primary hover:bg-primary/5 rounded-xs border border-primary/20 transition-colors"
                    >
                      <span>View Receipt</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 px-4 border border-dashed border-border rounded-sm space-y-2">
              <FileSpreadsheet className="h-7 w-7 text-muted-foreground/40 mx-auto" />
              <p className="text-xs font-medium text-muted-foreground">
                No payments recorded yet
              </p>
              <p className="text-[11px] text-muted-foreground">
                Receipts for all credit top-ups appear here automatically.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 4. BILLING FAQ */}
      <div className="p-4 bg-card border border-border rounded-sm">
        <h4 className="text-xs font-semibold text-foreground flex items-center gap-1.5 mb-3">
          <HelpCircle className="h-3.5 w-3.5 text-primary" /> Credit Billing Details
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="space-y-1">
            <h5 className="text-[11px] font-semibold text-foreground">
              How do recon credits work?
            </h5>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              1 Credit equals ₹1. Each GSTR-2B fetch + reconciliation job deducts{" "}
              {creditCost} credits once per run, with no monthly subscription fee.
            </p>
          </div>
          <div className="space-y-1">
            <h5 className="text-[11px] font-semibold text-foreground">
              What if a reconciliation fails?
            </h5>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              If a job fails due to an invalid file or system error, the{" "}
              {creditCost} credits are automatically refunded to your wallet.
            </p>
          </div>
          <div className="space-y-1">
            <h5 className="text-[11px] font-semibold text-foreground">
              What about annual firm plans?
            </h5>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              TaxSolver is currently operating on Pay-As-You-Use credits for fast
              onboarding. Annual firm plans are coming soon.
            </p>
          </div>
        </div>
      </div>

      <DirectPaymentModal
        open={payModal.open}
        onClose={() => setPayModal({ open: false })}
        initialMode="credits"
        initialCreditsQty={payModal.creditsQty ?? creditCost}
        creditCostPerRecon={creditCost}
        firmName={firm?.name || ""}
      />
    </div>
  );
}
