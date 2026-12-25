"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import TaxSolverLogo from "../logos/v1";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();

  // Hide the marketing footer on dashboard workspace and auth pages
  if (
    pathname?.startsWith("/dashboard") ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/onboarding"
  ) {
    return null;
  }

  return (
    <footer className="bg-card border-t border-border mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">

          {/* Logo & Compliance Info */}
          <div className="space-y-3 max-w-sm text-left">
            <Link href="/" className="flex items-center gap-2 font-mono font-semibold tracking-tight text-foreground hover:opacity-90 transition-opacity">
              <TaxSolverLogo size={28} />
            </Link>
            <p className="text-[10px] text-muted-foreground leading-normal">
              An enterprise-grade reconciliation utility for Chartered Accountants, corporate tax teams, and SMEs. Reconcile invoices, track vendor filing history, and prevent ITC tax leakage.
            </p>
            <div className="flex items-center gap-1 text-[9px] text-muted-foreground font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-success shrink-0" />
              <span>Partnered with Sandbox.co.in / MasterGST licensed GSPs.</span>
            </div>
          </div>

          {/* Links Grid */}
          <div className="flex flex-wrap gap-8 md:gap-12">
            <div className="space-y-2 text-left">
              <h5 className="text-[10px] font-bold uppercase tracking-wider text-foreground">Services</h5>
              <ul className="space-y-1.5 text-[10px]">
                <li><Link href="/services" className="text-muted-foreground hover:text-foreground transition-colors font-semibold text-primary">All Services</Link></li>
                <li><Link href="/services/gst" className="text-muted-foreground hover:text-foreground transition-colors">GST Services</Link></li>
                <li><Link href="/services/income-tax" className="text-muted-foreground hover:text-foreground transition-colors">Income Tax Services</Link></li>
                <li><Link href="/services/business-registration" className="text-muted-foreground hover:text-foreground transition-colors">Business Registration</Link></li>
                <li><Link href="/services/licences" className="text-muted-foreground hover:text-foreground transition-colors">Licences &amp; Registrations</Link></li>
                <li><Link href="/services/accounting" className="text-muted-foreground hover:text-foreground transition-colors">Accounting &amp; Compliance</Link></li>
              </ul>
            </div>

            <div className="space-y-2 text-left">
              <h5 className="text-[10px] font-bold uppercase tracking-wider text-foreground">Product</h5>
              <ul className="space-y-1.5 text-[10px]">
                <li><Link href="/gst-reconciliation-software" className="text-muted-foreground hover:text-foreground transition-colors">Software Features</Link></li>
                <li><Link href="/free-tools/offline-reconciliation" className="text-muted-foreground hover:text-foreground transition-colors">Free Offline Recon</Link></li>
                <li><Link href="/free-tools/itc-calculator" className="text-muted-foreground hover:text-foreground transition-colors">ITC Penalty Calculator</Link></li>
                <li><Link href="/gst-due-date-calendar" className="text-muted-foreground hover:text-foreground transition-colors">Due Date Calendar</Link></li>
                <li><Link href="/gst-late-fee-calculator" className="text-muted-foreground hover:text-foreground transition-colors">Late Fee Calculator</Link></li>
                <li><Link href="/invoice-generator" className="text-muted-foreground hover:text-foreground transition-colors">Free Invoice Generator</Link></li>
                <li><Link href="/free-tools" className="text-muted-foreground hover:text-foreground transition-colors">All Free GST Tools</Link></li>
                <li><Link href="/integrations" className="text-muted-foreground hover:text-foreground transition-colors">ERP Integrations</Link></li>
                <li><Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div className="space-y-2 text-left">
              <h5 className="text-[10px] font-bold uppercase tracking-wider text-foreground">Compare</h5>
              <ul className="space-y-1.5 text-[10px]">
                <li><Link href="/compare/cleartax-vs-taxsolver" className="text-muted-foreground hover:text-foreground transition-colors">ClearTax vs TaxSolver</Link></li>
                <li><Link href="/compare/expressgst-vs-taxsolver" className="text-muted-foreground hover:text-foreground transition-colors">ExpressGST vs TaxSolver</Link></li>
                <li><Link href="/compare/ledgers-vs-taxsolver" className="text-muted-foreground hover:text-foreground transition-colors">LEDGERS vs TaxSolver</Link></li>
              </ul>
            </div>

            <div className="space-y-2 text-left">
              <h5 className="text-[10px] font-bold uppercase tracking-wider text-foreground">Resources</h5>
              <ul className="space-y-1.5 text-[10px]">
                <li><Link href="/reports/gst-reconciliation-benchmark-2026" className="text-muted-foreground hover:text-foreground transition-colors font-semibold text-primary">2026 Benchmark Report</Link></li>
                <li><Link href="/gstr-2b-reconciliation" className="text-muted-foreground hover:text-foreground transition-colors">GSTR-2B Guide</Link></li>
                <li><Link href="/drc-01c-notice" className="text-muted-foreground hover:text-foreground transition-colors">DRC-01C Notice Reply</Link></li>
                <li><Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">Tax Blog</Link></li>
              </ul>
            </div>

            <div className="space-y-2 text-left">
              <h5 className="text-[10px] font-bold uppercase tracking-wider text-foreground">Company</h5>
              <ul className="space-y-1.5 text-[10px]">
                <li><Link href="/about-us" className="text-muted-foreground hover:text-foreground transition-colors">About Us</Link></li>
                <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms-of-service" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link></li>
                <li><Link href="/contact-us" className="text-muted-foreground hover:text-foreground transition-colors">Contact Us</Link></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Copyright divider */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[9px] text-muted-foreground">
          <span>&copy; {currentYear} TaxSolver. All rights reserved.</span>
          <span>Made for Indian tax professionals. Secure, reliable, and compliant.</span>
        </div>
      </div>
    </footer>
  );
}
