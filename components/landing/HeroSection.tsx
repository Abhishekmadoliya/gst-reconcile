import HeroAuditSheet from "./HeroAuditSheet";
import Link from "next/link";
import {
  ShieldCheck,
  Zap,
  Database,
  ArrowRight,
  Check,
} from "lucide-react";

export default function HeroSection() {
  const infraBadges = [
    "Sandbox.co.in API",
    "MasterGST Node",
    "AES-256-GCM",
    "GSTIN Validation",
  ];

  return (
    <section className="relative w-full py-12 sm:py-16 lg:py-20 border-b border-border bg-background ledger-grid-bg transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center ts-enter">
            {/* Quiet context line */}
            <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
              <span>GSTR-2B reconciliation engine &middot; FY 2026-27</span>
            </div>

            {/* Headline: calm weight, tight display tracking */}
            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-medium font-sans text-foreground tracking-[-0.03em] leading-[1.08]">
              GSTR-2B reconciliation built for Indian CA firms
            </h1>

            {/* Subhead */}
            <p className="text-sm sm:text-base text-text-secondary mt-5 leading-relaxed max-w-xl">
              Match purchase registers against GST portal GSTR-2B data without
              VLOOKUP errors. Spot ITC mismatches, estimate Rule 88D DRC-01C
              and Section 50 exposure, and coordinate supplier follow-ups.
            </p>

            {/* Core capabilities list */}
            <ul className="mt-7 space-y-3 border-t border-border pt-6">
              <li className="flex items-start gap-3 text-[13px] text-text-secondary leading-snug">
                <ShieldCheck className="h-4 w-4 stroke-[1.5] text-brand shrink-0 mt-0.5" />
                <span>
                  <span className="font-medium text-foreground">Authorized GSP fetch:</span>{" "}
                  Live OTP and direct JSON return handshake via Sandbox.co.in and MasterGST
                </span>
              </li>
              <li className="flex items-start gap-3 text-[13px] text-text-secondary leading-snug">
                <Database className="h-4 w-4 stroke-[1.5] text-brand shrink-0 mt-0.5" />
                <span>
                  <span className="font-medium text-foreground">ERP normalization:</span>{" "}
                  Import Tally Prime, Busy, Zoho Books, SAP, and Excel purchase registers
                </span>
              </li>
              <li className="flex items-start gap-3 text-[13px] text-text-secondary leading-snug">
                <Zap className="h-4 w-4 stroke-[1.5] text-brand shrink-0 mt-0.5" />
                <span>
                  <span className="font-medium text-foreground">Section 16(2)(aa) follow-ups:</span>{" "}
                  Draft discrepancy schedules and dispatch email or WhatsApp reminders
                </span>
              </li>
            </ul>

            {/* Actions: one primary, one secondary */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/register"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity duration-150 gap-2"
                >
                  <span>Start reconciling</span>
                  <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-border-strong bg-card px-5 text-sm font-medium text-foreground hover:bg-muted transition-colors duration-150"
                >
                  View pricing
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 stroke-[1.5] text-brand" />
                  Pay-as-you-use credits
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 stroke-[1.5] text-brand" />
                  No monthly lock-in
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 stroke-[1.5] text-brand" />
                  Instant setup
                </span>
              </div>
            </div>

            {/* Technical Infrastructure strip */}
            <div className="mt-8 pt-5 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2.5">
                Licensed GSP network and security infrastructure
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {infraBadges.map((badge) => (
                  <span
                    key={badge}
                    className="text-xs font-mono border border-border px-2.5 py-1 rounded-md bg-card text-text-secondary"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editorial Audit Sheet Column (Hero Moment) */}
          <div className="lg:col-span-7 w-full min-w-0 lg:pt-2">
            <HeroAuditSheet />
          </div>
        </div>
      </div>
    </section>
  );
}
