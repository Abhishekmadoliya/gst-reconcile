"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  Lock,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Printer,
  X,
  Plus,
  Minus,
} from "lucide-react";
import {
  PRICING_PLANS,
  PRICING_ADDONS,
  formatINR,
  getPlanById,
} from "@/lib/pricing-plans";
import { API_URL } from "@/lib/config";
import api from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";
import PlansComingSoonModal from "@/components/billing/PlansComingSoonModal";

function CheckoutContent() {
  const searchParams = useSearchParams();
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
    enabled: Boolean(user),
  });

  const firm = firmRes?.data;
  const isActiveSubscription =
    firm?.billingStatus === "active" &&
    (!firm.subscriptionExpiresAt ||
      new Date(firm.subscriptionExpiresAt).getTime() > Date.now());
  const enrolledPlanId =
    isActiveSubscription && firm?.plan && firm.plan.toLowerCase() !== "payg"
      ? firm.plan.toLowerCase()
      : null;

  const initialMode = searchParams.get("mode");
  const requestedPlanParam = searchParams.get("plan");
  const initialBilling =
    (searchParams.get("billing") as "annual" | "monthly") || "annual";
  const initialCreditsParam = Number(searchParams.get("credits") || 0);

  // Plan & Credit state (plans disabled for now; credits active)
  const [selectedPlanId, setSelectedPlanId] = useState<string>("payg");
  const [showPlansSoonModal, setShowPlansSoonModal] = useState<boolean>(
    Boolean(initialMode !== "credits" && requestedPlanParam && requestedPlanParam !== "payg"),
  );
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">(
    initialBilling,
  );
  const [creditCostPerRecon, setCreditCostPerRecon] = useState<number>(20);
  const [creditsQty, setCreditsQty] = useState<number>(
    initialCreditsParam > 0 ? initialCreditsParam : 20,
  );
  const [addonGstinQty, setAddonGstinQty] = useState<number>(0);
  const [addonInvoiceQty, setAddonInvoiceQty] = useState<number>(0);
  const [addonWhatsappQty, setAddonWhatsappQty] = useState<number>(0);
  const [showAddons, setShowAddons] = useState<boolean>(false);

  // Customer & Billing details
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [firmName, setFirmName] = useState<string>("");
  const [hasGstin, setHasGstin] = useState<boolean>(false);
  const [gstin, setGstin] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("Maharashtra");

  // Payment UI state
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isPaid, setIsPaid] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showSimulatedModal, setShowSimulatedModal] = useState<boolean>(false);
  const [simulatedMethod, setSimulatedMethod] = useState<
    "upi" | "card" | "netbanking"
  >("upi");
  const [currentBackendOrder, setCurrentBackendOrder] = useState<any>(null);

  // Promo code state
  const [showPromoInput, setShowPromoInput] = useState<boolean>(false);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discountAmount: number;
    description?: string;
  } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [validatingPromo, setValidatingPromo] = useState(false);

  // Idempotency Key
  const [idempotencyKey] = useState<string>(() => {
    if (
      typeof window !== "undefined" &&
      window.crypto &&
      window.crypto.randomUUID
    ) {
      return window.crypto.randomUUID();
    }
    return (
      "idemp_" + Date.now() + "_" + Math.random().toString(36).substring(2, 10)
    );
  });

  const [receipt, setReceipt] = useState<any>(null);
  const [livePlans, setLivePlans] = useState<Record<string, any>>({});

  // Prefill from logged-in user
  useEffect(() => {
    if (user?.name && !name) setName(user.name);
    if (user?.email && !email) setEmail(user.email);
  }, [user]);

  // Fetch live admin-configured pricing plans & credit rate
  useEffect(() => {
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
          setCreditCostPerRecon(Number(cost));
          if (!initialCreditsParam) setCreditsQty(Number(cost));
        }
      })
      .catch(() => {});
  }, []);

  // Auto-fill state from GSTIN
  useEffect(() => {
    if (gstin.length >= 2) {
      const stateMap: Record<string, string> = {
        "27": "Maharashtra",
        "29": "Karnataka",
        "07": "Delhi",
        "24": "Gujarat",
        "33": "Tamil Nadu",
        "09": "Uttar Pradesh",
        "19": "West Bengal",
        "06": "Haryana",
        "08": "Rajasthan",
        "32": "Kerala",
        "36": "Telangana",
      };
      const st = stateMap[gstin.substring(0, 2)];
      if (st) setSelectedState(st);
    }
  }, [gstin]);

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  const baseStaticPlan = getPlanById(selectedPlanId);
  const liveOverride = livePlans[baseStaticPlan.id];
  const selectedPlan = liveOverride
    ? {
        ...baseStaticPlan,
        name: liveOverride.name || baseStaticPlan.name,
        priceAnnual: liveOverride.priceAnnual ?? baseStaticPlan.priceAnnual,
        priceMonthly: liveOverride.priceMonthly ?? baseStaticPlan.priceMonthly,
        gstinLimit:
          liveOverride.gstinLimit >= 99999
            ? "Unlimited"
            : liveOverride.gstinLimit,
        invoiceLimitMonthly:
          liveOverride.invoiceLimitMonthly ??
          baseStaticPlan.invoiceLimitMonthly,
      }
    : baseStaticPlan;

  const isCreditMode = selectedPlan.id === "payg";
  const effectiveCredits = Math.max(
    creditCostPerRecon,
    Math.round(creditsQty || creditCostPerRecon),
  );

  const basePrice = isCreditMode
    ? effectiveCredits
    : billingCycle === "annual"
      ? selectedPlan.priceAnnual
      : selectedPlan.priceMonthly;
  const addonGstinPrice = isCreditMode
    ? 0
    : (billingCycle === "annual"
        ? PRICING_ADDONS[0].priceAnnual
        : PRICING_ADDONS[0].priceMonthly) * addonGstinQty;
  const addonInvoicePrice = isCreditMode
    ? 0
    : PRICING_ADDONS[1].priceAnnual * addonInvoiceQty;
  const addonWhatsappPrice = isCreditMode
    ? 0
    : PRICING_ADDONS[2].priceAnnual * addonWhatsappQty;

  const preDiscountSubtotal =
    basePrice + addonGstinPrice + addonInvoicePrice + addonWhatsappPrice;
  const discountAmount = appliedPromo
    ? Math.min(preDiscountSubtotal, appliedPromo.discountAmount)
    : 0;
  const subtotal = Math.max(0, preDiscountSubtotal - discountAmount);

  const gstTotal = 0;
  const grandTotal = subtotal;

  const verifyPaymentOnBackend = async (paymentResponse: {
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
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Payment signature verification failed");
      }
      const verified = data.data;
      setReceipt({
        paymentId: paymentResponse.razorpay_payment_id,
        orderId: verified.orderNumber,
        invoiceNumber: verified.invoiceNumber,
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        planName: verified.planName,
        billingCycle: verified.billingCycle,
        subtotal,
        gstTotal: verified.taxAmount,
        grandTotal: verified.totalAmount,
        customerName: name,
        firmName: firmName || name,
        customerGstin: verified.customerGstin || (hasGstin ? gstin : ""),
        state: selectedState,
        status: "Verified & Active",
      });
      setShowSimulatedModal(false);
      setIsPaid(true);
    } catch (err: any) {
      setErrorMsg(
        err.message || "Payment verification failed. Please contact support.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSimulatedPaymentComplete = async () => {
    if (!currentBackendOrder) return;
    await verifyPaymentOnBackend({
      razorpay_order_id: currentBackendOrder.razorpayOrderId,
      razorpay_payment_id: `pay_sim_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      razorpay_signature: `sim_sig_${Date.now()}`,
    });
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
          planId: selectedPlan.id,
          orderType: isCreditMode ? "credit_topup" : "plan",
          creditsQty: isCreditMode ? effectiveCredits : undefined,
          billingCycle,
          addons: {
            addonGstinQty,
            addonInvoicesQty: addonInvoiceQty,
            addonWhatsappQty,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(
          data.error?.message || data.message || "Invalid promo code",
        );
      }
      setAppliedPromo({
        code: data.data.code,
        discountAmount: data.data.discountAmount,
        description: data.data.description,
      });
    } catch (err: any) {
      setAppliedPromo(null);
      setPromoError(err.message || "Invalid promo code");
    } finally {
      setValidatingPromo(false);
    }
  };

  const handlePay = async () => {
    setErrorMsg(null);
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please enter your full name and email address to continue.");
      return;
    }
    if (hasGstin && gstin.trim().length !== 15) {
      setErrorMsg(
        "Please enter a valid 15-character GSTIN or uncheck B2B GSTIN.",
      );
      return;
    }

    setIsProcessing(true);
    try {
      const res = await fetch(`${API_URL}/api/payments/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        credentials: "include",
        body: JSON.stringify({
          planId: selectedPlan.id,
          orderType: isCreditMode ? "credit_topup" : "plan",
          creditsQty: isCreditMode ? effectiveCredits : undefined,
          billingCycle,
          addons: isCreditMode
            ? undefined
            : {
                addonGstinQty,
                addonInvoicesQty: addonInvoiceQty,
                addonWhatsappQty,
              },
          promoCode: appliedPromo?.code || undefined,
          customerName: name.trim(),
          customerEmail: email.trim(),
          customerPhone: phone.trim() || undefined,
          customerGstin: hasGstin ? gstin.trim().toUpperCase() : undefined,
          billingState: selectedState,
          businessName: firmName.trim() || undefined,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(
          json?.error?.message ||
            json?.message ||
            "Failed to initiate payment order.",
        );
      }

      const data = json.data;
      if (data.alreadyPaid) {
        setReceipt({
          paymentId: data.order.razorpayPaymentId || "PAID",
          orderId: data.order.orderNumber,
          invoiceNumber: data.order.invoiceNumber,
          date: new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          planName: data.order.planName,
          billingCycle: data.order.billingCycle,
          subtotal: data.order.subtotal,
          gstTotal: data.order.taxAmount,
          grandTotal: data.order.totalAmount,
          customerName: data.order.customerName,
          firmName: data.order.businessName || data.order.customerName,
          customerGstin: data.order.customerGstin || "",
          state: selectedState,
          status: "Verified & Active",
        });
        setIsPaid(true);
        return;
      }

      setCurrentBackendOrder(data);
      const isSimulated =
        Boolean(data.order?.notes?.simulated) || !(window as any).Razorpay;
      if (isSimulated) {
        setShowSimulatedModal(true);
        return;
      }

      const rzp = new (window as any).Razorpay({
        key: data.keyId,
        amount: data.totalPaise,
        currency: data.currency || "INR",
        name: "TaxSolver",
        description: isCreditMode
          ? `${effectiveCredits} Recon Credits`
          : `${selectedPlan.name} (${billingCycle})`,
        order_id: data.razorpayOrderId,
        prefill: {
          name: name.trim(),
          email: email.trim(),
          contact: phone.trim(),
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          await verifyPaymentOnBackend(response);
        },
        theme: { color: "#111111" },
      });
      rzp.open();
    } catch (err: any) {
      setErrorMsg(
        err.message || "Payment initiation failed. Please try again.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  // SUCCESS / RECEIPT VIEW
  if (isPaid && receipt) {
    return (
      <div className="min-h-screen bg-background py-14 px-4 sm:px-6">
        <div className="max-w-xl mx-auto border border-border bg-card p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-border pb-5">
            <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0" />
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Payment Confirmed
              </h1>
              <p className="text-xs text-muted-foreground">
                Tax Invoice {receipt.invoiceNumber} &bull; Order{" "}
                {receipt.orderId}
              </p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Plan / Credits</span>
              <span className="font-semibold text-foreground">
                {receipt.planName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Billed To</span>
              <span className="font-semibold text-foreground">
                {receipt.customerName}
              </span>
            </div>
            {receipt.customerGstin && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer GSTIN</span>
                <span className="font-mono text-foreground">
                  {receipt.customerGstin}
                </span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-border">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-mono">{formatINR(receipt.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">GST (18%)</span>
              <span className="font-mono">{formatINR(receipt.gstTotal)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-border text-base font-bold">
              <span>Total Paid</span>
              <span className="font-mono">{formatINR(receipt.grandTotal)}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2 print:hidden">
            <button
              onClick={() => window.print()}
              className="px-4 py-2.5 border border-border text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-muted cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" /> Print Invoice
            </button>
            <Link
              href={isCreditMode ? "/dashboard/reconcile/new" : "/dashboard"}
              className="flex-1 py-2.5 bg-foreground text-background text-xs font-semibold uppercase tracking-wider text-center hover:opacity-90"
            >
              {isCreditMode ? "Run Reconciliation →" : "Go to Dashboard →"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Main Two-Column Checkout */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN (Review & Form) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Review Order
              </h1>
              <p className="text-xs text-muted-foreground mt-1">
                Instant activation after payment. 18% GST invoice generated
                automatically.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 border border-destructive/40 bg-destructive/10 text-destructive text-xs flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Section 1: Plan / Credits */}
            <div className="border-b border-border/70 pb-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Your Plan
                </span>
                {!isCreditMode && (
                  <div className="inline-flex border border-border text-[11px]">
                    <button
                      type="button"
                      onClick={() => setBillingCycle("annual")}
                      className={`px-2.5 py-1 cursor-pointer ${
                        billingCycle === "annual"
                          ? "bg-foreground text-background font-semibold"
                          : "text-muted-foreground"
                      }`}
                    >
                      Annual
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle("monthly")}
                      className={`px-2.5 py-1 cursor-pointer ${
                        billingCycle === "monthly"
                          ? "bg-foreground text-background font-semibold"
                          : "text-muted-foreground"
                      }`}
                    >
                      Monthly
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {PRICING_PLANS.map((plan) => {
                  const active = plan.id === selectedPlan.id;
                  const isAlreadyEnrolled =
                    plan.id !== "payg" &&
                    enrolledPlanId === plan.id.toLowerCase();
                  const p =
                    billingCycle === "annual"
                      ? plan.priceAnnual
                      : plan.priceMonthly;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => {
                        if (plan.id !== "payg") {
                          setShowPlansSoonModal(true);
                          return;
                        }
                        if (!isAlreadyEnrolled) setSelectedPlanId(plan.id);
                      }}
                      className={`p-3 border text-left transition-colors ${
                        plan.id !== "payg"
                          ? "border-border bg-muted/20 opacity-75 cursor-pointer hover:border-foreground/40"
                          : isAlreadyEnrolled
                            ? "border-border bg-muted/20 opacity-60 cursor-not-allowed"
                            : active
                              ? "border-foreground bg-muted/40 cursor-pointer"
                              : "border-border hover:border-foreground/40 cursor-pointer"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-foreground">
                          {plan.name}
                        </span>
                        {plan.id !== "payg" ? (
                          <span className="text-[9px] font-mono uppercase px-1 py-0.5 bg-muted text-muted-foreground">
                            Soon
                          </span>
                        ) : isAlreadyEnrolled ? (
                          <span className="text-[9px] font-mono uppercase px-1 py-0.5 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                            Current
                          </span>
                        ) : null}
                      </div>
                      <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                        {plan.id === "payg"
                          ? `₹${creditCostPerRecon} / recon`
                          : formatINR(p)}
                      </div>
                    </button>
                  );
                })}
              </div>
              {!isCreditMode &&
                enrolledPlanId === selectedPlan.id.toLowerCase() && (
                  <p className="text-xs text-amber-700 dark:text-amber-400">
                    You are already enrolled in the {selectedPlan.name} plan.
                    Choose another plan to upgrade or select Pay-As-You-Use
                    credits.
                  </p>
                )}

              {isCreditMode && (
                <div className="pt-2 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">
                      Top-Up Credits (1 Credit = ₹1)
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Min {creditCostPerRecon} credits
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[creditCostPerRecon, 100, 500, 1000]
                      .filter((v, i, a) => a.indexOf(v) === i)
                      .map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setCreditsQty(amt)}
                          className={`px-3 py-1.5 border text-xs font-mono cursor-pointer ${
                            creditsQty === amt
                              ? "border-foreground bg-foreground text-background font-semibold"
                              : "border-border hover:border-foreground/50"
                          }`}
                        >
                          {amt} (₹{amt})
                        </button>
                      ))}
                    <input
                      type="number"
                      min={creditCostPerRecon}
                      max={1000000}
                      value={creditsQty}
                      onChange={(e) =>
                        setCreditsQty(
                          Math.max(
                            creditCostPerRecon,
                            Number(e.target.value) || creditCostPerRecon,
                          ),
                        )
                      }
                      className="w-28 px-2.5 py-1.5 border border-border bg-background font-mono text-xs"
                      aria-label="Custom credits amount"
                    />
                  </div>
                </div>
              )}

              {/* Add-ons hidden for initial launch */}
            </div>

            {/* Section 2: Billing Details */}
            <div className="border-b border-border/70 pb-5 space-y-3">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground block">
                Billing Details
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="h-9 px-3 border border-border bg-background text-xs focus:outline-none focus:border-foreground"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="h-9 px-3 border border-border bg-background text-xs focus:outline-none focus:border-foreground"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone (Optional)"
                  className="h-9 px-3 border border-border bg-background text-xs focus:outline-none focus:border-foreground"
                />
                <input
                  type="text"
                  value={firmName}
                  onChange={(e) => setFirmName(e.target.value)}
                  placeholder="Firm / Business Name"
                  className="h-9 px-3 border border-border bg-background text-xs focus:outline-none focus:border-foreground"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasGstin}
                    onChange={(e) => setHasGstin(e.target.checked)}
                    className="accent-foreground"
                  />
                  <span>I have a GSTIN (Claim 18% ITC)</span>
                </label>
                {hasGstin && (
                  <input
                    type="text"
                    maxLength={15}
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="15-digit GSTIN"
                    className="h-8 px-2.5 border border-border bg-background font-mono text-xs uppercase focus:outline-none focus:border-foreground"
                  />
                )}
              </div>
            </div>

            {/* Section 3: Promo Code Row */}
            <div className="border-b border-border/70 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-foreground">
                  Promo Code
                </span>
                {!showPromoInput && !appliedPromo && (
                  <button
                    type="button"
                    onClick={() => setShowPromoInput(true)}
                    className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    Add Code
                  </button>
                )}
                {appliedPromo && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-blue-600">
                      {appliedPromo.code} (-{formatINR(discountAmount)})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedPromo(null);
                        setPromoInput("");
                      }}
                      className="text-muted-foreground hover:text-foreground underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {showPromoInput && !appliedPromo && (
                <div className="mt-2.5 space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) =>
                        setPromoInput(e.target.value.toUpperCase())
                      }
                      placeholder="Enter code"
                      className="flex-1 h-8 px-2.5 border border-border bg-background font-mono text-xs uppercase focus:outline-none focus:border-foreground"
                    />
                    <button
                      type="button"
                      disabled={validatingPromo || !promoInput.trim()}
                      onClick={handleApplyPromo}
                      className="px-4 h-8 bg-foreground text-background text-[11px] font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
                    >
                      {validatingPromo ? "..." : "Apply"}
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-destructive">{promoError}</p>
                  )}
                </div>
              )}
            </div>

            {/* Legal + Action Row */}
            <div className="space-y-4 pt-1">
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                By clicking <strong>Confirm Payment</strong>, you agree to our{" "}
                <Link href="/terms-of-service" className="underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy-policy" className="underline">
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="flex items-center justify-between gap-4">
                <Link
                  href="/pricing"
                  aria-label="Back to pricing"
                  className="h-11 w-11 border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  disabled={
                    isProcessing ||
                    (!isCreditMode &&
                      enrolledPlanId === selectedPlan.id.toLowerCase())
                  }
                  onClick={handlePay}
                  className="px-8 h-11 bg-foreground text-background text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {!isCreditMode &&
                  enrolledPlanId === selectedPlan.id.toLowerCase()
                    ? "Already Enrolled"
                    : isProcessing
                      ? "Processing..."
                      : `Confirm Payment (${formatINR(grandTotal)})`}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (Order Summary Box) */}
          <div className="lg:col-span-5">
            <div className="bg-muted/40 p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-semibold text-foreground">
                Order Summary
              </h2>

              <div className="space-y-2.5 text-xs border-b border-border/80 pb-4">
                <div className="flex justify-between font-medium text-foreground">
                  <span>
                    {isCreditMode
                      ? `${effectiveCredits} Recon Credits (1 Credit = ₹1)`
                      : `${selectedPlan.name} (${billingCycle})`}
                  </span>
                  <span className="font-mono">{formatINR(basePrice)}</span>
                </div>
                {addonGstinPrice > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>+{addonGstinQty * 5} Extra GSTINs</span>
                    <span className="font-mono">
                      {formatINR(addonGstinPrice)}
                    </span>
                  </div>
                )}
                {addonInvoicePrice > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>+{addonInvoiceQty * 10000} Invoices</span>
                    <span className="font-mono">
                      {formatINR(addonInvoicePrice)}
                    </span>
                  </div>
                )}
                {addonWhatsappPrice > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>+{addonWhatsappQty * 1500} WhatsApp Credits</span>
                    <span className="font-mono">
                      {formatINR(addonWhatsappPrice)}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-mono text-foreground">
                    {formatINR(preDiscountSubtotal)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-blue-600 font-medium">
                    <span>Total Discounts ({appliedPromo?.code})</span>
                    <span className="font-mono">
                      - {formatINR(discountAmount)}
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-border pt-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">
                  Due Today
                </span>
                <span className="text-lg font-bold font-mono text-foreground">
                  {formatINR(grandTotal)}
                </span>
              </div>

              <div className="pt-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                <Lock className="h-3 w-3" />
                <span>SSL Encrypted Payment</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Razorpay Interactive Simulator Modal (For Local & Sandbox Testing) */}
      {showSimulatedModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-card border border-border max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Razorpay Sandbox Checkout
                </h3>
                <p className="text-[11px] text-muted-foreground">
                  Order {currentBackendOrder?.order?.orderNumber}
                </p>
              </div>
              <button
                onClick={() => setShowSimulatedModal(false)}
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex justify-between items-center p-3 bg-muted/40 text-xs">
              <span className="text-muted-foreground">Payable Amount</span>
              <span className="font-mono font-bold text-base">
                {formatINR(grandTotal)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              {(["upi", "card", "netbanking"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSimulatedMethod(m)}
                  className={`py-2 border uppercase text-[10px] font-semibold cursor-pointer ${
                    simulatedMethod === m
                      ? "border-foreground bg-foreground text-background"
                      : "border-border"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={isProcessing}
              onClick={handleSimulatedPaymentComplete}
              className="w-full py-2.5 bg-foreground text-background text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-50"
            >
              {isProcessing
                ? "Verifying..."
                : `Authorize ${formatINR(grandTotal)}`}
            </button>
          </div>
        </div>
      )}
      <PlansComingSoonModal
        open={showPlansSoonModal}
        onClose={() => setShowPlansSoonModal(false)}
        onBuyCredits={() => {
          setSelectedPlanId("payg");
          setShowPlansSoonModal(false);
        }}
      />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-xs text-muted-foreground">
          Loading checkout...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
