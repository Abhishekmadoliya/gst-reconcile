import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Calculator, FileSpreadsheet, BookOpen, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | TaxSolver",
  description: "The requested GST compliance page or article could not be found. Explore TaxSolver's GSTR-2B reconciliation tools and statutory guides.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-[70vh] px-4 py-16 text-center bg-background text-foreground">
      <div className="max-w-2xl w-full space-y-6">
        <span className="inline-block px-3 py-1 rounded-full border border-border bg-muted text-xs font-mono font-bold text-muted-foreground">
          404 • Page Not Found
        </span>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
          We couldn&apos;t find that compliance page
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
          The URL may have moved or been updated. Use one of our popular GSTR-2B reconciliation tools or statutory guides below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-4">
          <Link
            href="/free-tools/offline-reconciliation"
            className="p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex items-start gap-3"
          >
            <FileSpreadsheet className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-foreground">Free GSTR-2B Matcher</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Reconcile purchase books vs 2B JSON/Excel</p>
            </div>
          </Link>
          <Link
            href="/drc-01c-notice"
            className="p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex items-start gap-3"
          >
            <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-foreground">DRC-01C Notice Guide</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Rule 88D 7-day reply & Section 50 steps</p>
            </div>
          </Link>
          <Link
            href="/gst-due-date-calendar"
            className="p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex items-start gap-3"
          >
            <Calculator className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-foreground">GST Due Date Calendar</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">FY 2026-27 GSTR-1, 3B & QRMP cutoffs</p>
            </div>
          </Link>
          <Link
            href="/blog"
            className="p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex items-start gap-3"
          >
            <BookOpen className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-foreground">TaxSolver Blog</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">GST compliance walkthroughs & updates</p>
            </div>
          </Link>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to TaxSolver Home
          </Link>
        </div>
      </div>
    </main>
  );
}
