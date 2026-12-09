"use client";

import { useState, Fragment } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PlansComingSoonModal from "@/components/billing/PlansComingSoonModal";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { API_URL } from "@/lib/config";
import { useAuthStore } from "@/store/useAuthStore";
import {
  Check,
  X,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Layers,
  HelpCircle,
  Building2,
  FileSpreadsheet,
  Users,
  Zap,
  Calculator,
  Lock,
  ChevronDown,
  Clock,
  ExternalLink,
} from "lucide-react";
import {
  PRICING_PLANS,
  PRICING_ADDONS,
  PRICING_FAQS,
  formatINR,
} from "@/lib/pricing-plans";

export default function PricingClient() {
  const router = useRouter();
  const [showPlansSoonModal, setShowPlansSoonModal] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">(
    "annual",
  );

  const { isAuthenticated, user } = useAuthStore();

  // Fetch live admin-managed pricing plans (falls back to PRICING_PLANS)
  const { data: livePlansRes } = useQuery<{
    success: boolean;
    data: {
      plans: Array<{
        id: string;
        name: string;
        priceAnnual: number;
        priceMonthly: number;
        gstinLimit: number;
        invoiceLimitMonthly: number;
        teamSeats: number;
      }>;
      creditSettings?: { creditCostPerRecon: number; creditPriceInr: number };
    };
  }>({
    queryKey: ["public", "pricing-plans"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/api/payments/plans`);
      return res.data;
    },
  });

  const creditCostPerRecon =
    livePlansRes?.data?.creditSettings?.creditCostPerRecon ?? 20;

  const livePlanMap = new Map(
    (livePlansRes?.data?.plans || []).map((p) => [p.id, p]),
  );

  const displayedPlans = PRICING_PLANS.map((plan) => {
    const live = livePlanMap.get(plan.id);
    if (plan.id === "payg") {
      return {
        ...plan,
        name: live?.name || plan.name,
        invoiceDisplay: `${creditCostPerRecon} Credits / Recon (₹${creditCostPerRecon})`,
        features: plan.features.map((f, idx) =>
          idx === 1
            ? `Pay ${creditCostPerRecon} Credits (₹${creditCostPerRecon}) per GSTR-2B + Reconciliation`
            : f,
        ),
      };
    }
    if (!live) return plan;
    return {
      ...plan,
      name: live.name || plan.name,
      priceAnnual: live.priceAnnual ?? plan.priceAnnual,
      priceMonthly: live.priceMonthly ?? plan.priceMonthly,
      gstinLimit:
        live.gstinLimit >= 99999 ? ("Unlimited" as const) : live.gstinLimit,
      gstinDisplay:
        live.gstinLimit >= 99999
          ? "Unlimited GSTINs"
          : `Up to ${live.gstinLimit} GSTINs`,
      invoiceLimitMonthly: live.invoiceLimitMonthly ?? plan.invoiceLimitMonthly,
      invoiceDisplay: `${(live.invoiceLimitMonthly || 0).toLocaleString("en-IN")} Invoices / month`,
      teamSeats:
        live.teamSeats >= 999 ? ("Unlimited" as const) : live.teamSeats,
      seatsDisplay:
        live.teamSeats >= 999
          ? "Unlimited Team Seats"
          : `${live.teamSeats} Team Seat${live.teamSeats === 1 ? "" : "s"}`,
    };
  });

  // Fetch Firm Profile for Trial / Subscription status
  const { data: firmRes } = useQuery<{
    success: boolean;
    data: {
      id: string;
      name: string;
      plan: string;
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
    enabled: isAuthenticated,
  });

  const firm = firmRes?.data;
  const isTrial = firm?.billingStatus === "trialing";
  const trialExpiryTime = firm?.subscriptionExpiresAt
    ? new Date(firm.subscriptionExpiresAt).getTime()
    : firm?.createdAt
      ? new Date(firm.createdAt).getTime() + 14 * 86400000
      : Date.now() + 14 * 86400000;
  const trialDaysRemaining = Math.max(
    0,
    Math.ceil((trialExpiryTime - Date.now()) / (1000 * 60 * 60 * 24)),
  );

  const comparisonRows = [
    {
      category: "Reconciliation & Matching Engine",
      items: [
        {
          name: "GSTR-2B vs Purchase Register Matching",
          practitioner: true,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Direct Portal OTP Auto-fetch",
          practitioner: true,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Multi-line Invoice Aggregation (Different tax rates)",
          practitioner: true,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "CDNR Credit & Debit Note Negative Matching",
          practitioner: true,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Place of Supply / Head Mismatch (IGST vs CGST/SGST)",
          practitioner: false,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Section 17(5) Ineligible Blocked ITC Filter",
          practitioner: false,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Custom Tolerance & Fuzzy Number Matching",
          practitioner: false,
          growth: false,
          corporate: true,
          enterprise: true,
        },
      ],
    },
    {
      category: "Vendor Communication & Compliance Desk",
      items: [
        {
          name: "Statutory PDF / Excel Notice Generator",
          practitioner: true,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Automated Section 16(2)(aa) Email Notice Dispatch",
          practitioner: false,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Real-time CA Audit Event Notifications",
          practitioner: false,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Supplier Health Scorecard & At-Risk ITC Ranking",
          practitioner: false,
          growth: true,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Multi-stage Escalation & Payment Hold Rules",
          practitioner: false,
          growth: false,
          corporate: true,
          enterprise: true,
        },
        {
          name: "Automated WhatsApp Autopilot (Meta Cloud API)",
          practitioner: false,
          growth: "Add-on",
          corporate: "Add-on",
          enterprise: true,
        },
      ],
    },
    {
      category: "Limits, Team & Infrastructure",
      items: [
        {
          name: "Included Client GSTINs",
          practitioner: "5 GSTINs",
          growth: "25 GSTINs",
          corporate: "75 GSTINs",
          enterprise: "Unlimited",
        },
        {
          name: "Monthly Invoices Reconciled",
          practitioner: "3,000 / mo",
          growth: "20,000 / mo",
          corporate: "75,000 / mo",
          enterprise: "2,00,000+ / mo",
        },
        {
          name: "User Seats (CA + Article Trainees)",
          practitioner: "1 Seat",
          growth: "3 Seats",
          corporate: "8 Seats (RBAC)",
          enterprise: "Unlimited",
        },
        {
          name: "Statutory Audit Trail Retention",
          practitioner: "6 Months",
          growth: "2 Years",
          corporate: "7 Years",
          enterprise: "Permanent",
        },
        {
          name: "ERP Integrations (Tally, SAP, Zoho Books)",
          practitioner: false,
          growth: "Tally Prime",
          corporate: "Tally, SAP, Zoho",
          enterprise: "Custom Webhooks",
        },
        {
          name: "Support Channel",
          practitioner: "Email",
          growth: "Priority WhatsApp & Email",
          corporate: "Dedicated Account Mgr",
          enterprise: "24x7 Dedicated Architect",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Header */}
      <section className="pt-16 pb-12 border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium text-muted-foreground mb-3">
            CA firm &amp; corporate pricing
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-foreground tracking-tight">
            Plans designed to eliminate ITC leakage
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-3 max-w-2xl mx-auto leading-relaxed">
            From solo practitioners to national enterprise networks. Transparent
            pricing with zero hidden fees and instant Razorpay activation.
          </p>

          {/* Billing Toggle Switch */}
          <div className="mt-8 inline-flex items-center p-1 bg-muted/60 border border-border rounded-xl">
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-card text-foreground shadow-xs border border-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual billing
              <span className="ml-2 inline-block text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-medium">
                Save 25%
              </span>
            </button>
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-card text-foreground shadow-xs border border-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly billing
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dynamic User Subscription / Trial Status Banner */}
        {isAuthenticated && isTrial ? (
          <div className="mb-10 p-6 rounded-2xl border border-amber-500/40 bg-card text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 text-xs font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  14-day evaluation · {trialDaysRemaining}{" "}
                  {trialDaysRemaining === 1 ? "day" : "days"} remaining
                </div>
                <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                  Evaluating the Practitioner plan
                </h2>
                <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">
                  Your practice currently has full access to{" "}
                  <strong>5 Client GSTIN slots</strong> and{" "}
                  <strong>3,000 monthly reconciliation credits</strong> at ₹0.
                  You can lock in annual rates or upgrade to the multi-seat{" "}
                  <strong>Growth Desk</strong> at any point during your trial.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/dashboard/billing"
                  className="px-4 py-2 rounded-lg bg-card hover:bg-muted text-xs font-medium border border-border text-foreground transition-colors duration-150 cursor-pointer"
                >
                  View firm usage &amp; credits
                </Link>
                <button
                  type="button"
                  onClick={() => setShowPlansSoonModal(true)}
                  className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-xs font-medium text-primary-foreground transition-colors duration-150 cursor-pointer flex items-center gap-1.5"
                >
                  <span>Upgrade to Growth Desk</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                </button>
              </div>
            </div>
          </div>
        ) : isAuthenticated && firm ? (
          <div className="mb-10 p-6 rounded-2xl border border-emerald-500/40 bg-card text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 stroke-[1.5]" />
                  Active subscription
                </div>
                <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                  Subscribed to {firm.plan}
                </h2>
                <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">
                  Statutory tax invoices and active subscription credits are
                  managed under your firm portal.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/dashboard/billing"
                  className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-xs font-medium text-primary-foreground transition-colors duration-150 cursor-pointer flex items-center gap-1.5"
                >
                  <span>Manage in dashboard</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-10 p-4 rounded-xl border border-border bg-card text-center max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs">
              <span className="font-medium text-primary">
                14-day free trial
              </span>
              <span className="text-muted-foreground">
                New accounts receive full access to the Practitioner tier for 14
                days with no card required.
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {displayedPlans.map((plan) => {
            const price =
              billingCycle === "annual" ? plan.priceAnnual : plan.priceMonthly;
            const monthlyEquivalent =
              billingCycle === "annual"
                ? Math.round(plan.priceAnnual / 12)
                : plan.priceMonthly;

            const isCurrentTrial = isTrial && plan.id === "practitioner";
            const isSubscribedPlan = !isTrial && firm?.plan === plan.id;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl border flex flex-col justify-between p-6 relative transition-colors duration-150 bg-card ${
                  isCurrentTrial
                    ? "border-amber-500/60"
                    : isSubscribedPlan
                      ? "border-emerald-500/60"
                      : plan.popular
                        ? "border-primary"
                        : "border-border hover:border-foreground/30"
                }`}
              >
                <div>
                  <div className="pb-4 border-b border-border/70">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-foreground">
                        {plan.name}
                      </h3>
                      {isCurrentTrial ? (
                        <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                          Current trial · {trialDaysRemaining}d
                        </span>
                      ) : isSubscribedPlan ? (
                        <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          Active plan
                        </span>
                      ) : plan.popular ? (
                        <span className="text-xs font-medium text-primary">
                          Recommended
                        </span>
                      ) : plan.id === "practitioner" ? (
                        <span className="text-xs font-medium text-muted-foreground">
                          14d free trial
                        </span>
                      ) : null}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1.5 min-h-10 leading-relaxed">
                      {plan.tagline}
                    </p>

                    {plan.id === "payg" ? (
                      <>
                        <div className="mt-4 flex items-baseline gap-1.5">
                          <span className="text-3xl font-semibold tabular-nums text-foreground tracking-tight">
                            ₹{creditCostPerRecon}
                          </span>
                          <span className="text-xs text-muted-foreground font-normal">
                            / reconciliation
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground font-medium mt-1 tabular-nums">
                          1 credit = ₹1 · Prepaid wallet
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="mt-4 flex items-baseline gap-1.5">
                          <span className="text-3xl font-semibold tabular-nums text-foreground tracking-tight">
                            {formatINR(price)}
                          </span>
                          <span className="text-xs text-muted-foreground font-normal">
                            /{billingCycle === "annual" ? "year" : "month"}
                          </span>
                        </div>

                        {billingCycle === "annual" && (
                          <p className="text-xs text-muted-foreground font-medium mt-1 tabular-nums">
                            Equivalent to {formatINR(monthlyEquivalent)}/mo
                          </p>
                        )}
                      </>
                    )}

                    <div className="mt-4 pt-3 border-t border-border/50 grid grid-cols-2 gap-2 text-xs font-medium text-foreground/85 tabular-nums">
                      <div className="bg-muted/40 px-2.5 py-1.5 rounded-md border border-border/60">
                        {plan.gstinDisplay}
                      </div>
                      <div className="bg-muted/40 px-2.5 py-1.5 rounded-md border border-border/60">
                        {plan.seatsDisplay}
                      </div>
                      <div className="col-span-2 bg-muted/40 px-2.5 py-1.5 rounded-md border border-border/60 truncate">
                        {plan.invoiceDisplay}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs text-foreground/85 leading-snug"
                      >
                        <Check className="h-4 w-4 stroke-[1.5] text-muted-foreground shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-3">
                  {plan.valueMath && (
                    <div className="p-2.5 rounded-lg bg-muted/40 text-[10px] text-muted-foreground font-medium border-l-2 border-primary/50 leading-relaxed">
                      {plan.valueMath}
                    </div>
                  )}

                  {/* Dynamic CTA depending on auth and subscription state */}
                  {isSubscribedPlan ? (
                    <Link
                      href="/dashboard/billing"
                      className="w-full flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/15 transition-colors duration-150 cursor-pointer"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 stroke-[1.5]" />
                      <span>Current active plan</span>
                    </Link>
                  ) : isCurrentTrial ? (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setShowPlansSoonModal(true)}
                        className="w-full flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-colors duration-150 cursor-pointer"
                      >
                        <span>Lock in annual plan</span>
                        <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                      </button>
                      <p className="text-xs text-center text-muted-foreground tabular-nums">
                        Active in trial · {trialDaysRemaining} days remaining
                      </p>
                    </div>
                  ) : !isAuthenticated ? (
                    plan.id === "payg" || plan.id === "practitioner" ? (
                      <Link
                        href={
                          plan.id === "payg"
                            ? `/checkout?mode=credits&credits=${creditCostPerRecon}`
                            : "/register"
                        }
                        className={`w-full flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                          plan.popular
                            ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                            : "border border-border bg-card hover:bg-muted text-foreground"
                        }`}
                      >
                        <span>
                          {plan.id === "practitioner"
                            ? "Start 14-day free trial"
                            : plan.cta}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowPlansSoonModal(true)}
                        className={`w-full flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                          plan.popular
                            ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                            : "border border-border bg-card hover:bg-muted text-foreground"
                        }`}
                      >
                        <span>{plan.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                      </button>
                    )
                  ) : plan.id === "payg" ? (
                    <Link
                      href={`/checkout?mode=credits&credits=${creditCostPerRecon}`}
                      className={`w-full flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                        plan.popular
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                          : "border border-border bg-card hover:bg-muted text-foreground"
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPlansSoonModal(true)}
                      className={`w-full flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                        plan.popular
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                          : "border border-border bg-card hover:bg-muted text-foreground"
                      }`}
                    >
                      <span>
                        {isTrial ? `Upgrade to ${plan.name}` : plan.cta}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add-on Packs Section hidden for initial launch */}

      {/* Deep Feature Comparison Matrix */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl font-semibold text-foreground">
            Feature comparison matrix
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Compare matching capabilities, vendor follow-up tools, and audit
            security across plans.
          </p>
        </div>

        <div className="border border-border rounded-2xl overflow-hidden bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="p-4 font-medium text-foreground w-1/3">
                    Feature / capability
                  </th>
                  <th className="p-4 font-medium text-foreground text-center">
                    Practitioner
                  </th>
                  <th className="p-4 font-semibold text-primary text-center bg-primary/5">
                    Growth Desk
                  </th>
                  <th className="p-4 font-medium text-foreground text-center">
                    Corporate Shield
                  </th>
                  <th className="p-4 font-medium text-foreground text-center">
                    Enterprise GSP
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((cat, catIdx) => (
                  <Fragment key={catIdx}>
                    <tr className="bg-muted/30 border-y border-border">
                      <td
                        colSpan={5}
                        className="p-3 font-medium text-xs text-muted-foreground"
                      >
                        {cat.category}
                      </td>
                    </tr>
                    {cat.items.map((item, itemIdx) => (
                      <tr
                        key={itemIdx}
                        className="border-b border-border/60 hover:bg-muted/10 transition-colors"
                      >
                        <td className="p-3.5 font-medium text-foreground/90">
                          {item.name}
                        </td>

                        {/* Practitioner */}
                        <td className="p-3.5 text-center">
                          {typeof item.practitioner === "boolean" ? (
                            item.practitioner ? (
                              <Check className="h-4 w-4 text-emerald-500 mx-auto" />
                            ) : (
                              <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                            )
                          ) : (
                            <span className="font-semibold text-foreground/80">
                              {item.practitioner}
                            </span>
                          )}
                        </td>

                        {/* Growth Desk */}
                        <td className="p-3.5 text-center bg-primary/[0.03]">
                          {typeof item.growth === "boolean" ? (
                            item.growth ? (
                              <Check className="h-4 w-4 text-primary mx-auto" />
                            ) : (
                              <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                            )
                          ) : (
                            <span className="font-bold text-primary">
                              {item.growth}
                            </span>
                          )}
                        </td>

                        {/* Corporate Shield */}
                        <td className="p-3.5 text-center">
                          {typeof item.corporate === "boolean" ? (
                            item.corporate ? (
                              <Check className="h-4 w-4 text-emerald-500 mx-auto" />
                            ) : (
                              <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                            )
                          ) : (
                            <span className="font-semibold text-foreground/80">
                              {item.corporate}
                            </span>
                          )}
                        </td>

                        {/* Enterprise GSP */}
                        <td className="p-3.5 text-center">
                          {typeof item.enterprise === "boolean" ? (
                            item.enterprise ? (
                              <Check className="h-4 w-4 text-emerald-500 mx-auto" />
                            ) : (
                              <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                            )
                          ) : (
                            <span className="font-bold text-foreground">
                              {item.enterprise}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold text-foreground">
            Billing questions
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Subscriptions, payment receipts, and reconciliation credit limits.
          </p>
        </div>

        <div className="space-y-3">
          {PRICING_FAQS.map((faq, idx) => (
            <details
              key={idx}
              className="group border border-border rounded-xl bg-card overflow-hidden transition-colors duration-150"
            >
              <summary className="w-full p-4 text-left flex items-center justify-between gap-4 font-medium text-xs text-foreground hover:bg-muted/30 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <ChevronDown className="h-4 w-4 stroke-[1.5] text-muted-foreground shrink-0 transition-transform duration-150 group-open:rotate-180" />
              </summary>
              <div className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed border-t border-border/40 mt-1">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Trust & Security Banner */}

      <PlansComingSoonModal
        open={showPlansSoonModal}
        onClose={() => setShowPlansSoonModal(false)}
        onBuyCredits={() => {
          setShowPlansSoonModal(false);
          router.push(`/checkout?mode=credits&credits=${creditCostPerRecon}`);
        }}
      />
    </div>
  );
}
