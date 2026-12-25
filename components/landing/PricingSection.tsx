"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PlansComingSoonModal from "@/components/billing/PlansComingSoonModal";
import { Check, ArrowRight } from "lucide-react";
import { PRICING_PLANS, formatINR } from "@/lib/pricing-plans";

export default function PricingSection() {
  const router = useRouter();
  const [showPlansSoonModal, setShowPlansSoonModal] = useState(false);

  return (
    <section
      id="pricing"
      className="py-16 lg:py-20 border-b border-border bg-surface-subtle transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            Transparent pricing
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-foreground tracking-[-0.02em]">
            Pay only when you reconcile
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
            Start with Pay-As-You-Use credits (1 credit = ₹1). No monthly
            lock-in — pay per GSTR-2B fetch and 3-tier reconciliation run.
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
                className={`rounded-2xl border flex flex-col justify-between p-6 sm:p-7 relative transition-colors duration-150 bg-card ${
                  isPayg
                    ? "border-brand-border shadow-[var(--shadow-md)]"
                    : "border-border shadow-[var(--shadow-xs)]"
                }`}
              >
                <div>
                  {/* Plan Header */}
                  <div className="pb-5 border-b border-border">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-medium text-foreground">
                        {plan.name}
                      </h3>
                      {isPayg ? (
                        <span className="text-xs font-mono font-medium text-brand bg-brand-soft border border-brand-border px-2 py-0.5 rounded-md">
                          Available
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-muted-foreground bg-surface-subtle border border-border px-2 py-0.5 rounded-md">
                          Coming soon
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-muted-foreground mt-2 min-h-10 leading-relaxed">
                      {plan.tagline}
                    </p>

                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-3xl font-medium ts-num text-foreground tracking-[-0.02em]">
                        {isPayg ? "₹20" : formatINR(price)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {isPayg ? "/ reconciliation" : "/ year"}
                      </span>
                    </div>

                    {isPayg ? (
                      <p className="text-xs text-muted-foreground font-mono mt-1.5 ts-num">
                        1 credit = ₹1 &middot; Prepaid wallet
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground font-mono mt-1.5 ts-num">
                        Equivalent to {formatINR(monthlyEquivalent)}/mo
                      </p>
                    )}

                    {/* Capacity Rows */}
                    <div className="mt-5 pt-4 border-t border-border grid grid-cols-2 gap-2 text-xs font-medium text-text-secondary ts-num">
                      <div className="bg-surface-subtle px-3 py-2 rounded-lg border border-border">
                        {plan.gstinDisplay}
                      </div>
                      <div className="bg-surface-subtle px-3 py-2 rounded-lg border border-border">
                        {plan.seatsDisplay}
                      </div>
                      <div className="col-span-2 bg-surface-subtle px-3 py-2 rounded-lg border border-border truncate">
                        {plan.invoiceDisplay}
                      </div>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2.5 text-[13px] text-text-secondary leading-snug"
                      >
                        <Check className="h-4 w-4 stroke-[1.75] text-brand shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Area */}
                <div className="mt-8 space-y-3">
                  {plan.valueMath && (
                    <div className="p-3 rounded-lg bg-surface-subtle text-xs text-muted-foreground border-l-2 border-brand-border leading-relaxed">
                      {plan.valueMath}
                    </div>
                  )}

                  {isPayg ? (
                    <Link
                      href="/checkout?mode=credits"
                      className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 text-sm font-medium rounded-lg transition-opacity duration-150 cursor-pointer bg-primary hover:opacity-90 text-primary-foreground"
                    >
                      <span>Buy credits</span>
                      <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPlansSoonModal(true)}
                      className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer border border-border-strong bg-background hover:bg-muted text-foreground"
                    >
                      <span>Notify me</span>
                      <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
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
