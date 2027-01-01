"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { MEGA_MENU_GROUPS } from "@/lib/services";
import TaxSolverLogo from "../logos/v1";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();

  if (
    pathname?.startsWith("/dashboard") ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/onboarding"
  ) {
    return null;
  }

  const columns = [
    {
      title: "Services",
      links: [
        { label: "All services", href: "/services", highlight: true },
        { label: "GST services", href: "/services/gst" },
        { label: "Income tax", href: "/services/income-tax" },
        { label: "Business registration", href: "/services/business-registration" },
        { label: "Licences", href: "/services/licences" },
        { label: "Accounting", href: "/services/accounting" },
      ],
    },
    {
      title: "Product",
      links: [
        { label: "Software features", href: "/gst-reconciliation-software" },
        { label: "Offline reconciliation", href: "/free-tools/offline-reconciliation" },
        { label: "ITC penalty calculator", href: "/free-tools/itc-calculator" },
        { label: "Due date calendar", href: "/gst-due-date-calendar" },
        { label: "Late fee calculator", href: "/gst-late-fee-calculator" },
        { label: "Invoice generator", href: "/invoice-generator" },
        { label: "ERP integrations", href: "/integrations" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Compare",
      links: [
        { label: "ClearTax vs TaxSolver", href: "/compare/cleartax-vs-taxsolver" },
        { label: "ExpressGST vs TaxSolver", href: "/compare/expressgst-vs-taxsolver" },
        { label: "LEDGERS vs TaxSolver", href: "/compare/ledgers-vs-taxsolver" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "2026 benchmark report", href: "/reports/gst-reconciliation-benchmark-2026", highlight: true },
        { label: "GSTR-2B guide", href: "/gstr-2b-reconciliation" },
        { label: "DRC-01C notice reply", href: "/drc-01c-notice" },
        { label: "Tax blog", href: "/blog" },
        { label: "All free tools", href: "/free-tools" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about-us" },
        { label: "Contact us", href: "/contact-us" },
        { label: "Privacy policy", href: "/privacy-policy" },
        { label: "Terms of service", href: "/terms-of-service" },
      ],
    },
  ];

  return (
    <footer className="bg-surface-subtle border-t border-border mt-auto transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center hover:opacity-85 transition-opacity duration-150"
            >
              <TaxSolverLogo size={24} />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              GSTR-2B reconciliation and statutory tax compliance workspace for Chartered Accountants, corporate finance teams, and SMEs across India.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 stroke-[1.5] text-brand shrink-0" />
              <span>Partnered with Sandbox.co.in and MasterGST licensed GSPs</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
            {columns.map((col) => (
              <div key={col.title} className="space-y-3">
                <h5 className="text-xs font-medium text-foreground">
                  {col.title}
                </h5>
                <ul className="space-y-2 text-[13px]">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`transition-colors duration-150 ${
                          link.highlight
                            ? "text-brand hover:underline underline-offset-4 font-medium"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Complete Services Directory for Discovery */}
        <div className="mt-10 pt-6 border-t border-border/70">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] text-muted-foreground">
            <Link
              href="/services"
              className="font-medium text-foreground hover:text-brand transition-colors mr-1"
            >
              Popular services:
            </Link>
            {MEGA_MENU_GROUPS.flatMap((group) => group.links).map((link, idx, arr) => (
              <span key={link.href} className="inline-flex items-center gap-3">
                <Link
                  href={link.href}
                  className="hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
                {idx < arr.length - 1 && (
                  <span aria-hidden="true" className="text-border">
                    &middot;
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted-foreground">
          <span>&copy; {currentYear} TaxSolver. All rights reserved.</span>
          <span className="font-mono">New Delhi, IN &middot; Built for Indian tax professionals</span>
        </div>
      </div>
    </footer>
  );
}
