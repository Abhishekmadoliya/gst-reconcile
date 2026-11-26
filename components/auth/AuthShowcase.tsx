import {
  ShieldCheck,
  Database,
  Layers,
  Lock,
} from "lucide-react";
import Link from "next/link";
import TaxSolverLogo from "../logos/v1";

export default function AuthShowcase() {
  return (
    <div className="hidden lg:flex lg:col-span-6 flex-col justify-between p-12 bg-muted/30 border-r border-border h-full relative transition-colors duration-200">
      {/* 1. Header Area with Logo */}
      <div className="space-y-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono font-semibold tracking-tight text-lg text-foreground hover:opacity-90 transition-opacity w-fit"
        >
          <TaxSolverLogo size={28} />
        </Link>
        <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
          GSTR-2B reconciliation workspace for Indian Chartered Accountants,
          corporate finance leads, and tax practitioners.
        </p>
      </div>

      {/* 2. Architecture & Compliance Overview Card */}
      <div className="my-8 max-w-md border border-border bg-card rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-foreground/75" />
            <span className="text-xs font-bold text-foreground">
              Workspace Architecture Overview
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border bg-muted/40 text-[9px] font-semibold text-foreground/80">
            <span className="h-1 w-1 rounded-full bg-emerald-500 shrink-0" />
            GSP Ready
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="p-2.5 border border-border bg-muted/20 rounded-lg text-center">
            <div className="text-[10px] text-muted-foreground uppercase font-semibold">
              Matching
            </div>
            <div className="text-xs font-bold text-foreground mt-1">3-Tier Engine</div>
          </div>
          <div className="p-2.5 border border-border bg-muted/20 rounded-lg text-center">
            <div className="text-[10px] text-muted-foreground uppercase font-semibold">
              Compliance
            </div>
            <div className="text-xs font-bold text-foreground mt-1">Rule 88D</div>
          </div>
          <div className="p-2.5 border border-border bg-muted/20 rounded-lg text-center">
            <div className="text-[10px] text-muted-foreground uppercase font-semibold">
              Blocked ITC
            </div>
            <div className="text-xs font-bold text-foreground mt-1">Sec 17(5)</div>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              GSTR-2B Retrieval
            </span>
            <span className="font-mono text-foreground font-semibold">
              Licensed GSP Handshake
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-primary" />
              Credential Protection
            </span>
            <span className="font-mono text-foreground font-semibold">
              AES-256 Encrypted
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-primary" />
              ERP Formats
            </span>
            <span className="font-mono text-foreground font-semibold">
              Tally / Zoho / Busy / SAP
            </span>
          </div>
        </div>
      </div>

      {/* 3. Statutory Scope Note */}
      <div className="space-y-2 max-w-md border-l-2 border-primary/30 pl-4">
        <p className="text-xs font-semibold text-foreground">
          Built Around CGST Statutory Filing Cycles
        </p>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          Reconcile monthly GSTR-2B statements generated after the 14th against
          purchase registers, track supplier GSTR-1 non-filers, and review GSTR-3B
          Table 4 schedules prior to the 20th deadline.
        </p>
      </div>
    </div>
  );
}
