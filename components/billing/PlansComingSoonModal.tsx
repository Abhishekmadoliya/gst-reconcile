"use client";

import { X, Sparkles, Coins, CheckCircle2 } from "lucide-react";

interface PlansComingSoonModalProps {
  open: boolean;
  onClose: () => void;
  onBuyCredits?: () => void;
}

export default function PlansComingSoonModal({
  open,
  onClose,
  onBuyCredits,
}: PlansComingSoonModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plans-coming-soon-title"
    >
      <div className="bg-background text-foreground w-full max-w-[400px] rounded-2xl shadow-2xl border border-border/60 p-6 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Top centered icon */}
        <div className="h-12 w-12 rounded-xl bg-muted/60 border border-border/60 shadow-xs mx-auto flex items-center justify-center">
          <Sparkles className="h-5 w-5 text-foreground" />
        </div>

        {/* Title & subtitle */}
        <h3
          id="plans-coming-soon-title"
          className="text-lg font-bold tracking-tight text-center mt-4 text-foreground"
        >
          Taxsolver Plans coming soon
        </h3>
        <p className="text-xs text-muted-foreground text-center mt-1.5 leading-relaxed max-w-[300px] mx-auto">
          Subscription plans are not enabled for purchase yet. You can still buy Pay-As-You-Use credits anytime.
        </p>

        {/* Preview card */}
        <div className="mt-5 rounded-xl bg-muted/40 border border-border/50 p-4 space-y-2">
          <div className="rounded-lg bg-foreground text-background px-3.5 py-2.5 flex items-center gap-3 shadow-xs">
            <div className="h-7 w-7 rounded-md bg-background/15 flex items-center justify-center shrink-0">
              <Coins className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="truncate">Pay-As-You-Use Credits</span>
                <span className="font-mono text-[10px] opacity-80 shrink-0">1 Credit = ₹1</span>
              </div>
              <p className="text-[11px] opacity-80 truncate">
                Available now for GSTR-2B fetch &amp; reconciliation
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-background/80 border border-border/60 px-3.5 py-2 flex items-center gap-2.5 text-[11px] text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>No subscription lock-in · Top up only what you need</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-border bg-background hover:bg-muted text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
          {onBuyCredits && (
            <button
              type="button"
              onClick={onBuyCredits}
              className="px-5 py-2 rounded-lg bg-foreground text-background hover:opacity-90 text-xs font-semibold transition-opacity cursor-pointer"
            >
              Buy Credits Instead
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
