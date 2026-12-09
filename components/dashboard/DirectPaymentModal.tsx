"use client";

import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { X, Lock, CheckCircle2, AlertCircle } from "lucide-react";
import { PRICING_PLANS, formatINR } from "@/lib/pricing-plans";
import { API_URL } from "@/lib/config";
import api from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";
import PlansComingSoonModal from "@/components/billing/PlansComingSoonModal";

interface DirectPaymentModalProps {
  open: boolean;
  onClose: () => void;
  initialMode: "plan" | "credits";
  initialPlanId?: string;
  initialBillingCycle?: "annual" | "monthly";
  initialCreditsQty?: number;
  creditCostPerRecon?: number;
  firmName?: string;
  onSuccess?: () => void;
}

export default function DirectPaymentModal({
  open,
  onClose,
  initialMode,
  initialPlanId = "growth",
  initialBillingCycle = "annual",
  initialCreditsQty,
  creditCostPerRecon = 20,
  firmName = "",
  onSuccess,
}: DirectPaymentModalProps) {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  const { data: firmRes } = useQuery<{
    success: boolean;
    data?: {
      plan?: string;
      billingStatus?: string;
      subscriptionExpiresAt?: string | null;
    };
  }>({
    queryKey: ["settings", "firm"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/settings/firm`);
      return res.data;
    },
    enabled: open && Boolean(user),
  });

  const [mode, setMode] = useState<"plan" | "credits">(initialMode);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlanId);
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">(initialBillingCycle);
  const [creditsQty, setCreditsQty] = useState<number>(initialCreditsQty || creditCostPerRecon);

  // Live plans & credit rate
  const [livePlans, setLivePlans] = useState<Record<string, any>>({});
  const [liveCreditCost, setLiveCreditCost] = useState<number>(creditCostPerRecon);

  // Promo code
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountAmount: number } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [validatingPromo, setValidatingPromo] = useState(false);

  // Payment flow state
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [simOrder, setSimOrder] = useState<any>(null);
  const [simMethod, setSimMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [paidSuccess, setPaidSuccess] = useState<{ orderNumber: string; totalAmount: number; label: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setSelectedPlanId(initialPlanId);
    setBillingCycle(initialBillingCycle);
    setCreditsQty(initialCreditsQty || creditCostPerRecon);
    setErrorMsg(null);
    setPaidSuccess(null);
    setSimOrder(null);
    setAppliedPromo(null);
    setPromoInput("");
    setPromoError(null);
  }, [open, initialMode, initialPlanId, initialBillingCycle, initialCreditsQty, creditCostPerRecon]);

  useEffect(() => {
    if (!open) return;
    fetch(`${API_URL}/api/payments/plans`)
      .then((r) => r.json())
      .then((res) => {
        if (res?.success && Array.isArray(res?.data?.plans)) {
          const map: Record<string, any> = {};
          for (const p of res.data.plans) map[p.id] = p;
          setLivePlans(map);
        }
        const cost = res?.data?.creditSettings?.creditCostPerRecon;
        if (cost && Number(cost) > 0) {
          setLiveCreditCost(Number(cost));
          if (!initialCreditsQty) setCreditsQty(Number(cost));
        }
      })
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    if (typeof window === "undefined" || (window as any).Razorpay) return;
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  if (!open) return null;

  if (mode === "plan") {
    return (
      <PlansComingSoonModal
        open={open}
        onClose={onClose}
        onBuyCredits={() => setMode("credits")}
      />
    );
  }

  const subPlans = PRICING_PLANS.filter((p) => p.id !== "payg").map((p) => {
    const live = livePlans[p.id];
    return live
      ? {
          ...p,
          name: live.name || p.name,
          priceAnnual: live.priceAnnual ?? p.priceAnnual,
          priceMonthly: live.priceMonthly ?? p.priceMonthly,
        }
      : p;
  });

  const activeSubPlan = subPlans.find((p) => p.id === selectedPlanId) || subPlans[0];
  const firm = firmRes?.data;
  const isActiveSubscription =
    firm?.billingStatus === "active" &&
    (!firm.subscriptionExpiresAt || new Date(firm.subscriptionExpiresAt).getTime() > Date.now());
  const enrolledPlanId =
    isActiveSubscription && firm?.plan && firm.plan.toLowerCase() !== "payg"
      ? firm.plan.toLowerCase()
      : null;
  const isSelectedPlanEnrolled = false;

  const effectiveCredits = Math.max(liveCreditCost, Math.round(creditsQty || liveCreditCost));
  const basePrice =
    mode === "credits"
      ? effectiveCredits
      : billingCycle === "annual"
        ? activeSubPlan.priceAnnual
        : activeSubPlan.priceMonthly;

  const discountAmount = appliedPromo ? Math.min(basePrice, appliedPromo.discountAmount) : 0;
  const totalAmount = Math.max(0, basePrice - discountAmount);

  const verifyPayment = async (paymentResponse: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }) => {
    setIsProcessing(true);
    try {
      const res = await fetch(`${API_URL}/api/payments/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(paymentResponse),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.error?.message || json?.error || "Payment verification failed");
      }

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["settings", "firm"] }),
        queryClient.invalidateQueries({ queryKey: ["payments", "orders"] }),
        queryClient.invalidateQueries({ queryKey: ["payments", "credit-wallet"] }),
      ]);

      setSimOrder(null);
      setPaidSuccess({
        orderNumber: json.data.orderNumber,
        totalAmount: json.data.totalAmount,
        label: mode === "credits" ? `${effectiveCredits} Recon Credits added` : `${activeSubPlan.name} (${billingCycle}) activated`,
      });
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setErrorMsg(err.message || "Payment verification failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApplyPromo = async () => {
    if (!promoInput.trim()) return;
    setPromoError(null);
    setValidatingPromo(true);
    try {
      const res = await fetch(`${API_URL}/api/payments/validate-promo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: promoInput.trim(),
          planId: mode === "credits" ? "payg" : activeSubPlan.id,
          orderType: mode === "credits" ? "credit_topup" : "plan",
          creditsQty: mode === "credits" ? effectiveCredits : undefined,
          billingCycle,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.error?.message || json?.message || "Invalid promo code");
      }
      setAppliedPromo({ code: json.data.code, discountAmount: json.data.discountAmount });
    } catch (err: any) {
      setAppliedPromo(null);
      setPromoError(err.message || "Invalid promo code");
    } finally {
      setValidatingPromo(false);
    }
  };

  const handlePay = async () => {
    setErrorMsg(null);
    setIsProcessing(true);
    try {
      const idempotencyKey =
        typeof window !== "undefined" && window.crypto?.randomUUID
          ? window.crypto.randomUUID()
          : `pay_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      const res = await fetch(`${API_URL}/api/payments/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        credentials: "include",
        body: JSON.stringify({
          planId: mode === "credits" ? "payg" : activeSubPlan.id,
          orderType: mode === "credits" ? "credit_topup" : "plan",
          creditsQty: mode === "credits" ? effectiveCredits : undefined,
          billingCycle,
          promoCode: appliedPromo?.code || undefined,
          customerName: user?.name || firmName || "TaxSolver User",
          customerEmail: user?.email || "",
          businessName: firmName || undefined,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.error?.message || json?.message || "Could not create payment order.");
      }

      const data = json.data;
      if (data.alreadyPaid) {
        setPaidSuccess({
          orderNumber: data.order.orderNumber,
          totalAmount: data.order.totalAmount,
          label: mode === "credits" ? `${effectiveCredits} Recon Credits added` : `${activeSubPlan.name} activated`,
        });
        return;
      }

      const isSimulated = Boolean(data.order?.notes?.simulated) || !(window as any).Razorpay;
      if (isSimulated) {
        setSimOrder(data);
        return;
      }

      const rzp = new (window as any).Razorpay({
        key: data.keyId,
        amount: data.totalPaise,
        currency: data.currency || "INR",
        name: "TaxSolver",
        description: mode === "credits" ? `${effectiveCredits} Recon Credits` : `${activeSubPlan.name} (${billingCycle})`,
        order_id: data.razorpayOrderId,
        prefill: { name: user?.name || "", email: user?.email || "" },
        handler: async (resp: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          await verifyPayment(resp);
        },
        theme: { color: "#111111" },
      });
      rzp.open();
    } catch (err: any) {
      setErrorMsg(err.message || "Payment failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-card border border-border max-w-lg w-full p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h3 className="text-base font-bold text-foreground">
              {paidSuccess
                ? "Payment Confirmed"
                : simOrder
                  ? "Authorize Payment"
                  : mode === "credits"
                    ? "Add Recon Credits"
                    : "Upgrade Subscription"}
            </h3>
            <p className="text-[11px] text-muted-foreground">
              {mode === "credits"
                ? `1 Credit = ₹1 • ${liveCreditCost} credits per GSTR-2B + Reconciliation`
                : "Instant activation • Zero hidden fees"}
            </p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 border border-destructive/40 bg-destructive/10 text-destructive text-xs flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {paidSuccess ? (
          <div className="space-y-4 py-2">
            <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/30">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-foreground">{paidSuccess.label}</p>
                <p className="text-xs text-muted-foreground">
                  Order {paidSuccess.orderNumber} &bull; Paid {formatINR(paidSuccess.totalAmount)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 bg-foreground text-background text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : simOrder ? (
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-muted/40 text-xs">
              <span className="text-muted-foreground">Payable Amount ({simOrder.order?.orderNumber})</span>
              <span className="font-mono font-bold text-base">{formatINR(totalAmount)}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(["upi", "card", "netbanking"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSimMethod(m)}
                  className={`py-2 border uppercase text-[10px] font-semibold cursor-pointer ${
                    simMethod === m ? "border-foreground bg-foreground text-background" : "border-border"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={isProcessing}
              onClick={() =>
                verifyPayment({
                  razorpay_order_id: simOrder.razorpayOrderId,
                  razorpay_payment_id: `pay_sim_${Date.now()}`,
                  razorpay_signature: `sim_sig_${Date.now()}`,
                })
              }
              className="w-full py-2.5 bg-foreground text-background text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? "Verifying..." : `Authorize ${formatINR(totalAmount)}`}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 border border-border text-xs">
              <button
                type="button"
                onClick={() => { setMode("credits"); setAppliedPromo(null); }}
                className={`py-2 font-semibold cursor-pointer ${
                  mode === "credits" ? "bg-foreground text-background" : "text-muted-foreground"
                }`}
              >
                Buy Credits (Pay-As-You-Use)
              </button>
              <button
                type="button"
                onClick={() => { setMode("plan"); setAppliedPromo(null); }}
                className="py-2 font-semibold cursor-pointer text-muted-foreground"
              >
                Subscription Plan
              </button>
            </div>

            {mode === "credits" ? (
              <div className="space-y-2.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium">Credits to Add (1 Credit = ₹1)</span>
                  <span className="text-muted-foreground">Min {liveCreditCost}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[liveCreditCost, 100, 500, 1000]
                    .filter((v, i, a) => a.indexOf(v) === i)
                    .map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setCreditsQty(amt)}
                        className={`px-3 py-1.5 border text-xs font-mono cursor-pointer ${
                          creditsQty === amt ? "border-foreground bg-foreground text-background font-semibold" : "border-border"
                        }`}
                      >
                        {amt} (₹{amt})
                      </button>
                    ))}
                  <input
                    type="number"
                    min={liveCreditCost}
                    max={1000000}
                    value={creditsQty}
                    onChange={(e) => setCreditsQty(Math.max(liveCreditCost, Number(e.target.value) || liveCreditCost))}
                    className="w-24 px-2.5 py-1.5 border border-border bg-background font-mono text-xs"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-end">
                  <div className="inline-flex border border-border text-[11px]">
                    <button
                      type="button"
                      onClick={() => setBillingCycle("annual")}
                      className={`px-2.5 py-1 cursor-pointer ${billingCycle === "annual" ? "bg-foreground text-background font-semibold" : "text-muted-foreground"}`}
                    >
                      Annual
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle("monthly")}
                      className={`px-2.5 py-1 cursor-pointer ${billingCycle === "monthly" ? "bg-foreground text-background font-semibold" : "text-muted-foreground"}`}
                    >
                      Monthly
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {subPlans.map((p) => {
                    const price = billingCycle === "annual" ? p.priceAnnual : p.priceMonthly;
                    const active = p.id === activeSubPlan.id;
                    const isAlreadyEnrolled = enrolledPlanId === p.id.toLowerCase();
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={isAlreadyEnrolled}
                        onClick={() => !isAlreadyEnrolled && setSelectedPlanId(p.id)}
                        className={`p-3 border text-left ${
                          isAlreadyEnrolled
                            ? "border-border bg-muted/20 opacity-60 cursor-not-allowed"
                            : active
                              ? "border-foreground bg-muted/40 cursor-pointer"
                              : "border-border cursor-pointer"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold">{p.name}</span>
                          {isAlreadyEnrolled && (
                            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-mono text-muted-foreground mt-0.5">{formatINR(price)}</div>
                      </button>
                    );
                  })}
                </div>
                {isSelectedPlanEnrolled && (
                  <p className="text-[11px] text-amber-700 dark:text-amber-400">
                    You are already enrolled in the {activeSubPlan.name} plan. Select another plan to upgrade.
                  </p>
                )}
              </div>
            )}

            {/* Promo Code */}
            <div className="space-y-1.5 pt-2 border-t border-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  placeholder="Promo code (optional)"
                  className="flex-1 h-8 px-2.5 border border-border bg-background font-mono text-xs uppercase"
                />
                <button
                  type="button"
                  disabled={validatingPromo || !promoInput.trim()}
                  onClick={handleApplyPromo}
                  className="px-3 h-8 border border-border text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {validatingPromo ? "..." : "Apply"}
                </button>
              </div>
              {promoError && <p className="text-[11px] text-destructive">{promoError}</p>}
              {appliedPromo && (
                <p className="text-[11px] text-blue-600 font-medium">
                  Applied {appliedPromo.code}: -{formatINR(discountAmount)}
                </p>
              )}
            </div>

            {/* Summary */}
            <div className="p-3 bg-muted/40 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono">{formatINR(basePrice)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-blue-600">
                  <span>Discount</span>
                  <span className="font-mono">- {formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-sm pt-1.5 border-t border-border">
                <span>Total Due</span>
                <span className="font-mono">{formatINR(totalAmount)}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={isProcessing || isSelectedPlanEnrolled}
              onClick={handlePay}
              className="w-full py-2.5 bg-foreground text-background text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>
                {isSelectedPlanEnrolled
                  ? "Already Enrolled"
                  : isProcessing
                    ? "Processing..."
                    : `Pay ${formatINR(totalAmount)} Now`}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
