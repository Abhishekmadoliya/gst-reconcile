"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PlansComingSoonModal from "@/components/billing/PlansComingSoonModal";
import {
  Check,
  ArrowRight,
  Sparkles,
  Shield,
  Building2,
  Users,
  FileSpreadsheet,
  MessageSquare,
  Layers,
} from "lucide-react";
import { PRICING_PLANS, PRICING_ADDONS, formatINR } from "@/lib/pricing-plans";

export default function PricingSection() {
  const router = useRouter();
  const [showPlansSoonModal, setShowPlansSoonModal] = useState(false);

  return (
    <section
      id="pricing"
      className="py-20 border-b border-border bg-[#E4E8FB] dark:bg-[#2b96c0] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          {/* <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full mb-3">
            <Sparkles className="h-3 w-3" />
            Transparent Pricing Structured for ROI
          </div> */}
          <h2 className="text-2xl sm:text-4xl font-semibold text-foreground tracking-tight">
            Pay only when you reconcile
          </h2>
          <p className="text-sm text-foreground/85 mt-3 max-w-2xl mx-auto">
            Start with Pay-As-You-Use credits (1 Credit = ₹1). No monthly lock-in
            — pay per GSTR-2B fetch and 3-tier reconciliation run.
          </p>
        </div>
        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = plan.priceAnnual;
            const monthlyEquivalent = Math.round(plan.priceAnnual / 12);
            const isPayg = plan.id === "payg";

            return (
              <div
                key={plan.id}
                className={`rounded-2xl border flex flex-col justify-between p-6 relative transition-colors duration-150 bg-card ${
                  isPayg
                    ? "border-primary"
                    : "border-border opacity-90"
                }`}
              >
                <div>
                  {/* Plan Header */}
                  <div className="pb-4 border-b border-border/70">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-foreground">
                        {plan.name}
                      </h3>
                      {isPayg ? (
                        <span className="text-xs font-medium text-primary">
                          Available now
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-muted-foreground">
                          Coming soon
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1.5 min-h-10 leading-relaxed">
                      {plan.tagline}
                    </p>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-3xl font-semibold tabular-nums text-foreground tracking-tight">
                        {plan.id === "payg" ? "₹20" : formatINR(price)}
                      </span>
                      <span className="text-xs text-muted-foreground font-normal">
                        {plan.id === "payg" ? "/ reconciliation" : "/ year"}
                      </span>
                    </div>

                    {plan.id === "payg" ? (
                      <p className="text-xs text-muted-foreground font-medium mt-1 tabular-nums">
                        1 credit = ₹1 · Prepaid wallet
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground font-medium mt-1 tabular-nums">
                        Equivalent to {formatINR(monthlyEquivalent)}/mo
                      </p>
                    )}

                    {/* Capacity Pills */}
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

                  {/* Features List */}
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

                {/* Card Action Area */}
                <div className="mt-8 space-y-3">
                  {plan.valueMath && (
                    <div className="p-2.5 rounded-lg bg-muted/40 text-[10px] text-muted-foreground font-medium border-l-2 border-primary/50 leading-relaxed">
                      {plan.valueMath}
                    </div>
                  )}

                  {plan.id === "payg" ? (
                    <Link
                      href="/checkout?mode=credits"
                      className="w-full flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium rounded-lg transition-colors duration-150 cursor-pointer bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <span>Buy Credits</span>
                      <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPlansSoonModal(true)}
                      className="w-full flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium rounded-lg transition-colors duration-150 cursor-pointer border border-border bg-card hover:bg-muted text-muted-foreground"
                    >
                      <span>Coming Soon</span>
                      <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {/* Add-ons Available at Checkout Showcase */}
        {/* <div className="mt-14 border border-border/80 bg-card rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" />
                <h3 className="text-base font-bold text-foreground">
                  Flexible Add-ons (Customizable at Checkout)
                </h3>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Outgrowing your plan? Add GSTIN slots, invoice recharges, or
                WhatsApp credits directly in your checkout cart.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline self-start md:self-auto"
            >
              See full comparison matrix <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {PRICING_ADDONS.map((addon) => (
              <div
                key={addon.id}
                className="p-5 rounded-xl border border-border bg-muted/20 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded">
                    {addon.badge}
                  </span>
                  <span className="text-sm font-extrabold text-foreground">
                    {formatINR(addon.priceAnnual)}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-foreground mt-2">
                  {addon.name}
                </h4>
                <p className="text-[11px] text-muted-foreground mt-1.5 leading-relaxed">
                  {addon.description}
                </p>
                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground font-medium">
                    Unit: {addon.unit}
                  </span>
                  <span className="text-primary font-bold text-[10px]">
                    + Add in Checkout
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
      <PlansComingSoonModal
        open={showPlansSoonModal}
        onClose={() => setShowPlansSoonModal(false)}
        onBuyCredits={() => {
          setShowPlansSoonModal(false);
          router.push("/checkout?mode=credits");
        }}
      />
    </section>
  );
}
