"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "../ThemeToggle";
import { useAuthStore } from "@/store/useAuthStore";
import { useState, useRef, useEffect } from "react";
import {
  LogOut,
  ArrowRight,
  ChevronDown,
  Wrench,
  Calculator,
  Calendar,
  FileSpreadsheet,
  FileText,
  Scale,
  Menu,
  X,
  Headset,
  BookOpen,
  BarChart3,
  Layers,
  GitCompareArrows,
} from "lucide-react";
import TaxSolverLogo from "../logos/v1";
import ServiceIcon from "../services/ServiceIcon";
import { MEGA_MENU_GROUPS } from "@/lib/services";

type OpenMenu = "software" | "services" | "resources" | null;

export default function Header() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<OpenMenu>(null);
  const [mobileServiceCat, setMobileServiceCat] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (
    pathname?.startsWith("/dashboard") ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/onboarding"
  ) {
    return null;
  }

  const softwareItems = [
    {
      title: "GSTR-2B Engine",
      description: "Automated invoice matching and ITC protection",
      href: "/gstr-2b-reconciliation",
      icon: Layers,
    },
    {
      title: "Offline Reconciliation",
      description: "Stateless zero-DB GSTR-2B matcher",
      href: "/free-tools/offline-reconciliation",
      icon: FileSpreadsheet,
    },
    {
      title: "ITC Mismatch Calculator",
      description: "Calculate Section 50 interest exposure",
      href: "/free-tools/itc-calculator",
      icon: Calculator,
    },
    {
      title: "GST Due Date Calendar",
      description: "FY 2026-27 compliance cutoffs and reminders",
      href: "/gst-due-date-calendar",
      icon: Calendar,
    },
    {
      title: "Late Fee Calculator",
      description: "CGST/SGST late fees and 18% p.a. interest",
      href: "/gst-late-fee-calculator",
      icon: Scale,
    },
    {
      title: "GST Invoice Generator",
      description: "Generate compliant tax invoices and print PDF",
      href: "/invoice-generator",
      icon: FileText,
    },
    {
      title: "Compare TaxSolver",
      description: "vs ClearTax, ExpressGST and LEDGERS",
      href: "/compare/cleartax-vs-taxsolver",
      icon: GitCompareArrows,
    },
  ];

  const resourceItems = [
    {
      title: "Tax Blog",
      description: "GST, Income Tax and compliance guides",
      href: "/blog",
      icon: BookOpen,
    },
    {
      title: "DRC-01C Notice Guide",
      description: "Rule 88D 7-day reply procedure and DRC-03",
      href: "/drc-01c-notice",
      icon: Wrench,
    },
    {
      title: "2026 Benchmark Report",
      description: "GST reconciliation trends and insights",
      href: "/reports/gst-reconciliation-benchmark-2026",
      icon: BarChart3,
    },
    {
      title: "All Free GST Tools",
      description: "Calculators, templates and offline utilities",
      href: "/free-tools",
      icon: FileSpreadsheet,
    },
  ];

  const toggleMenu = (menu: OpenMenu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const isSoftwareActive =
    pathname === "/gstr-2b-reconciliation" ||
    pathname === "/gst-reconciliation-software" ||
    pathname?.startsWith("/free-tools") ||
    pathname === "/gst-due-date-calendar" ||
    pathname === "/gst-late-fee-calculator" ||
    pathname === "/invoice-generator" ||
    pathname?.startsWith("/compare");

  const isServicesActive = pathname?.startsWith("/services");
  const isResourcesActive =
    pathname?.startsWith("/blog") ||
    pathname?.startsWith("/reports") ||
    pathname === "/drc-01c-notice";

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/85 transition-colors duration-150">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 relative"
      >
        {/* Logo + Desktop Nav */}
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center shrink-0 hover:opacity-85 transition-opacity duration-150"
          >
            <TaxSolverLogo size={24} />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            <Link
              href="/"
              onClick={closeAll}
              className={`h-9 px-3 inline-flex items-center rounded-lg text-[13px] font-medium transition-colors duration-150 hover:bg-muted/80 hover:text-foreground ${
                pathname === "/" ? "text-foreground bg-muted/60" : "text-muted-foreground"
              }`}
            >
              Home
            </Link>

            {/* Software Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("software")}
                aria-expanded={openMenu === "software"}
                className={`h-9 px-3 inline-flex items-center gap-1 rounded-lg text-[13px] font-medium transition-colors duration-150 hover:bg-muted/80 hover:text-foreground cursor-pointer ${
                  isSoftwareActive || openMenu === "software"
                    ? "text-foreground bg-muted/60"
                    : "text-muted-foreground"
                }`}
              >
                <span>Software</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 stroke-[1.5] transition-transform duration-150 ${
                    openMenu === "software" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "software" && (
                <div className="absolute top-full left-0 mt-2 w-[340px] rounded-xl border border-border-strong bg-popover p-2 shadow-[var(--shadow-lg)] z-50 ts-enter">
                  <div className="grid grid-cols-1 gap-0.5">
                    {softwareItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-muted transition-colors duration-150 group"
                        >
                          <div className="h-8 w-8 rounded-md bg-muted border border-border flex items-center justify-center shrink-0 text-muted-foreground group-hover:text-brand group-hover:border-brand-border transition-colors duration-150">
                            <Icon className="h-4 w-4 stroke-[1.5]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-foreground group-hover:text-brand transition-colors duration-150">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground leading-snug mt-0.5">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Services Mega Menu */}
            <div>
              <button
                type="button"
                onClick={() => toggleMenu("services")}
                aria-expanded={openMenu === "services"}
                className={`h-9 px-3 inline-flex items-center gap-1 rounded-lg text-[13px] font-medium transition-colors duration-150 hover:bg-muted/80 hover:text-foreground cursor-pointer ${
                  isServicesActive || openMenu === "services"
                    ? "text-foreground bg-muted/60"
                    : "text-muted-foreground"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 stroke-[1.5] transition-transform duration-150 ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "services" && (
                <div className="absolute top-full left-4 right-4 mt-2 rounded-2xl border border-border-strong bg-popover shadow-[var(--shadow-lg)] z-50 p-6 ts-enter">
                  <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                    {MEGA_MENU_GROUPS.map((group) => (
                      <div key={group.category.slug} className="space-y-2.5">
                        <Link
                          href={`/services/${group.category.slug}`}
                          onClick={closeAll}
                          className="inline-flex items-center gap-2 text-[13px] font-medium text-foreground hover:text-brand transition-colors duration-150"
                        >
                          <ServiceIcon
                            name={group.category.icon}
                            className="h-4 w-4 stroke-[1.5] text-brand shrink-0"
                          />
                          <span>{group.category.shortName}</span>
                        </Link>
                        <ul className="space-y-1">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={closeAll}
                                className="block text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150 py-1"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    <div className="rounded-xl border border-border bg-surface-subtle p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="h-9 w-9 rounded-lg bg-brand-soft border border-brand-border flex items-center justify-center text-brand">
                          <Headset className="h-4 w-4 stroke-[1.5]" />
                        </div>
                        <h4 className="text-sm font-medium text-foreground">
                          Need assistance?
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Discuss your tax or business compliance requirements with a specialist.
                        </p>
                      </div>
                      <Link
                        href="/services#consult"
                        onClick={closeAll}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline underline-offset-4"
                      >
                        <span>Contact an expert</span>
                        <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu("resources")}
                aria-expanded={openMenu === "resources"}
                className={`h-9 px-3 inline-flex items-center gap-1 rounded-lg text-[13px] font-medium transition-colors duration-150 hover:bg-muted/80 hover:text-foreground cursor-pointer ${
                  isResourcesActive || openMenu === "resources"
                    ? "text-foreground bg-muted/60"
                    : "text-muted-foreground"
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 stroke-[1.5] transition-transform duration-150 ${
                    openMenu === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "resources" && (
                <div className="absolute top-full left-0 mt-2 w-80 rounded-xl border border-border-strong bg-popover p-2 shadow-[var(--shadow-lg)] z-50 ts-enter">
                  <div className="grid grid-cols-1 gap-0.5">
                    {resourceItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-muted transition-colors duration-150 group"
                        >
                          <div className="h-8 w-8 rounded-md bg-muted border border-border flex items-center justify-center shrink-0 text-muted-foreground group-hover:text-brand group-hover:border-brand-border transition-colors duration-150">
                            <Icon className="h-4 w-4 stroke-[1.5]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-foreground group-hover:text-brand transition-colors duration-150">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground leading-snug mt-0.5">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              onClick={closeAll}
              className={`h-9 px-3 inline-flex items-center gap-2 rounded-lg text-[13px] font-medium transition-colors duration-150 hover:bg-muted/80 hover:text-foreground ${
                pathname === "/pricing" ? "text-foreground bg-muted/60" : "text-muted-foreground"
              }`}
            >
              <span>Pricing</span>
              <span className="text-[11px] font-mono font-medium px-1.5 py-0.5 rounded bg-brand-soft text-brand border border-brand-border leading-none">
                PayG
              </span>
            </Link>

            <Link
              href="/contact-us"
              onClick={closeAll}
              className={`h-9 px-3 inline-flex items-center rounded-lg text-[13px] font-medium transition-colors duration-150 hover:bg-muted/80 hover:text-foreground ${
                pathname === "/contact-us" ? "text-foreground bg-muted/60" : "text-muted-foreground"
              }`}
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Right Actions Panel */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <ThemeToggle />

          {isAuthenticated && user ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-[13px] font-medium text-primary-foreground hover:opacity-90 transition-opacity duration-150 cursor-pointer"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={() => logout()}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors duration-150 cursor-pointer"
                title="Sign Out"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex h-9 items-center justify-center rounded-lg px-3 text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors duration-150"
              >
                Sign in
              </Link>
              <Link
                href="/services#consult"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-[13px] font-medium text-primary-foreground hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
              >
                <span>Book consultation</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4 stroke-[1.5]" />
            ) : (
              <Menu className="h-4 w-4 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Drawer (rendered outside <header> so backdrop-filter doesn't trap position: fixed) */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-background border-t border-border overflow-y-auto">
          <div className="max-w-lg mx-auto px-4 py-5 space-y-2 pb-16">
            <Link
              href="/"
              onClick={closeAll}
              className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors duration-150"
            >
              Home
            </Link>

            {/* Mobile Software Accordion */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === "software" ? null : "software"))
                }
                aria-expanded={mobileSection === "software"}
                className="w-full min-h-[44px] flex items-center justify-between px-4 text-sm font-medium text-foreground cursor-pointer"
              >
                <span>Software</span>
                <ChevronDown
                  className={`h-4 w-4 stroke-[1.5] text-muted-foreground transition-transform duration-150 ${
                    mobileSection === "software" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "software" && (
                <div className="border-t border-border p-2 space-y-1 bg-surface-subtle">
                  {softwareItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="flex min-h-[40px] items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium text-foreground hover:bg-muted transition-colors duration-150"
                      >
                        <Icon className="h-4 w-4 stroke-[1.5] text-muted-foreground shrink-0" />
                        <span>{item.title}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Services Accordion */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === "services" ? null : "services"))
                }
                aria-expanded={mobileSection === "services"}
                className="w-full min-h-[44px] flex items-center justify-between px-4 text-sm font-medium text-foreground cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 stroke-[1.5] text-muted-foreground transition-transform duration-150 ${
                    mobileSection === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "services" && (
                <div className="border-t border-border divide-y divide-border bg-surface-subtle">
                  <Link
                    href="/services"
                    onClick={closeAll}
                    className="flex min-h-[44px] items-center justify-between px-4 text-[13px] font-medium text-brand"
                  >
                    <span>View all services</span>
                    <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                  </Link>

                  {MEGA_MENU_GROUPS.map((group) => {
                    const isCatOpen = mobileServiceCat === group.category.slug;
                    return (
                      <div key={group.category.slug}>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileServiceCat(isCatOpen ? null : group.category.slug)
                          }
                          aria-expanded={isCatOpen}
                          className="w-full min-h-[44px] flex items-center justify-between px-4 text-[13px] font-medium text-foreground cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <ServiceIcon
                              name={group.category.icon}
                              className="h-4 w-4 stroke-[1.5] text-brand"
                            />
                            {group.category.shortName}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 stroke-[1.5] text-muted-foreground transition-transform duration-150 ${
                              isCatOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isCatOpen && (
                          <div className="pl-10 pr-4 pb-3 space-y-1">
                            <Link
                              href={`/services/${group.category.slug}`}
                              onClick={closeAll}
                              className="block py-1.5 text-[13px] font-medium text-brand"
                            >
                              {group.category.name} overview
                            </Link>
                            {group.links.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeAll}
                                className="block py-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Resources Accordion */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === "resources" ? null : "resources"))
                }
                aria-expanded={mobileSection === "resources"}
                className="w-full min-h-[44px] flex items-center justify-between px-4 text-sm font-medium text-foreground cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-4 w-4 stroke-[1.5] text-muted-foreground transition-transform duration-150 ${
                    mobileSection === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "resources" && (
                <div className="border-t border-border p-2 space-y-1 bg-surface-subtle">
                  {resourceItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="flex min-h-[40px] items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium text-foreground hover:bg-muted transition-colors duration-150"
                      >
                        <Icon className="h-4 w-4 stroke-[1.5] text-muted-foreground shrink-0" />
                        <span>{item.title}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              onClick={closeAll}
              className="flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors duration-150"
            >
              <span>Pricing</span>
              <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-brand-soft text-brand border border-brand-border">
                PayG
              </span>
            </Link>

            <Link
              href="/contact-us"
              onClick={closeAll}
              className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors duration-150"
            >
              Contact
            </Link>

            <div className="pt-4 mt-2 border-t border-border space-y-2.5">
              <Link
                href="/services#consult"
                onClick={closeAll}
                className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground"
              >
                <span>Book consultation</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </Link>
              {isAuthenticated && user ? (
                <div className="flex gap-2">
                  <Link
                    href="/dashboard"
                    onClick={closeAll}
                    className="flex-1 inline-flex h-11 items-center justify-center rounded-xl border border-border bg-card text-sm font-medium text-foreground"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      closeAll();
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium text-foreground cursor-pointer"
                  >
                    <LogOut className="h-4 w-4 stroke-[1.5]" />
                    <span>Sign out</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={closeAll}
                    className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-card text-sm font-medium text-foreground"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    onClick={closeAll}
                    className="inline-flex h-11 items-center justify-center rounded-xl border border-brand-border bg-brand-soft text-sm font-medium text-brand"
                  >
                    Create account
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
