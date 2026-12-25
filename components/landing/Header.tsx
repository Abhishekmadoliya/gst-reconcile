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

  // Lock body scroll when mobile drawer is open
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

  // Hide the marketing header on dashboard workspace and auth pages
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
      description: "Automated invoice matching & ITC protection",
      href: "/gstr-2b-reconciliation",
      icon: <Layers className="h-4 w-4 text-emerald-500" />,
    },
    {
      title: "Offline Reconciliation",
      description: "Stateless zero-DB GSTR-2B matcher",
      href: "/free-tools/offline-reconciliation",
      icon: <FileSpreadsheet className="h-4 w-4 text-primary" />,
    },
    {
      title: "ITC Mismatch Calculator",
      description: "Calculate Section 50 interest exposure",
      href: "/free-tools/itc-calculator",
      icon: <Calculator className="h-4 w-4 text-emerald-500" />,
    },
    {
      title: "GST Due Date Calendar",
      description: "FY 2026-27 compliance cutoffs & reminders",
      href: "/gst-due-date-calendar",
      icon: <Calendar className="h-4 w-4 text-indigo-500" />,
    },
    {
      title: "Late Fee & Interest Calculator",
      description: "CGST/SGST late fees & 18% p.a. interest",
      href: "/gst-late-fee-calculator",
      icon: <Scale className="h-4 w-4 text-amber-500" />,
    },
    {
      title: "GST Invoice Generator",
      description: "Generate compliant tax invoices & print PDF",
      href: "/invoice-generator",
      icon: <FileText className="h-4 w-4 text-blue-500" />,
    },
    {
      title: "Compare TaxSolver",
      description: "vs ClearTax, ExpressGST & LEDGERS",
      href: "/compare/cleartax-vs-taxsolver",
      icon: <GitCompareArrows className="h-4 w-4 text-purple-500" />,
    },
  ];

  const resourceItems = [
    {
      title: "Tax Blog",
      description: "Latest GST, Income Tax & compliance guides",
      href: "/blog",
      icon: <BookOpen className="h-4 w-4 text-emerald-500" />,
    },
    {
      title: "DRC-01C Notice Guide",
      description: "Rule 88D 7-day reply procedure & DRC-03",
      href: "/drc-01c-notice",
      icon: <Wrench className="h-4 w-4 text-purple-500" />,
    },
    {
      title: "2026 Benchmark Report",
      description: "GST reconciliation trends & insights",
      href: "/reports/gst-reconciliation-benchmark-2026",
      icon: <BarChart3 className="h-4 w-4 text-blue-500" />,
    },
    {
      title: "All Free GST Tools",
      description: "Calculators, templates & offline utilities",
      href: "/free-tools",
      icon: <FileSpreadsheet className="h-4 w-4 text-amber-500" />,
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
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 transition-colors duration-200">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 relative"
      >
        {/* Logo + Desktop Nav */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center gap-2 font-mono font-semibold tracking-tight text-lg text-foreground hover:opacity-95 transition-opacity shrink-0"
          >
            <TaxSolverLogo size={28} />
          </Link>

          <nav className="hidden lg:flex items-center gap-5">
            <Link
              href="/"
              onClick={closeAll}
              className={`text-xs font-medium transition-colors hover:text-foreground py-1 ${
                pathname === "/"
                  ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                  : "text-muted-foreground"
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
                className={`text-xs font-medium transition-colors hover:text-foreground inline-flex items-center gap-1 py-1 cursor-pointer ${
                  isSoftwareActive
                    ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                <span>Software</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-150 ${
                    openMenu === "software" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "software" && (
                <div className="absolute top-full left-0 mt-3 w-[340px] rounded-2xl border border-border bg-card p-2.5 shadow-2xl z-50 animate-in fade-in-50 zoom-in-95">
                  <div className="grid grid-cols-1 gap-0.5">
                    {softwareItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-muted/70 transition-colors group"
                      >
                        <div className="h-8 w-8 rounded-lg bg-muted/80 border border-border/60 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-emerald-500/30">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services 5-Category Mega Menu */}
            <div>
              <button
                type="button"
                onClick={() => toggleMenu("services")}
                aria-expanded={openMenu === "services"}
                className={`text-xs font-medium transition-colors hover:text-foreground inline-flex items-center gap-1 py-1 cursor-pointer ${
                  isServicesActive
                    ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-150 ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "services" && (
                <div className="absolute top-full left-4 right-4 mt-2 rounded-2xl border border-border bg-card shadow-2xl z-50 p-6 animate-in fade-in-50 zoom-in-95">
                  <div className="grid grid-cols-3 gap-x-8 gap-y-7">
                    {MEGA_MENU_GROUPS.map((group) => (
                      <div key={group.category.slug} className="space-y-3">
                        <Link
                          href={`/services/${group.category.slug}`}
                          onClick={closeAll}
                          className="inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                        >
                          <ServiceIcon
                            name={group.category.icon}
                            className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                          />
                          <span>{group.category.shortName}</span>
                        </Link>
                        <ul className="space-y-1.5">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={closeAll}
                                className="block text-[13px] text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors py-0.5"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {/* Need assistance? card (matching desktop mega menu design) */}
                    <div className="rounded-2xl border border-border bg-muted/60 dark:bg-zinc-900/90 p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                          <Headset className="h-5 w-5" />
                        </div>
                        <h4 className="text-base font-bold text-foreground">
                          Need assistance?
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Discuss your tax or business compliance requirements.
                        </p>
                      </div>
                      <Link
                        href="/services#consult"
                        onClick={closeAll}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                      >
                        <span>Contact an expert</span>
                        <ArrowRight className="h-3.5 w-3.5" />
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
                className={`text-xs font-medium transition-colors hover:text-foreground inline-flex items-center gap-1 py-1 cursor-pointer ${
                  isResourcesActive
                    ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-150 ${
                    openMenu === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "resources" && (
                <div className="absolute top-full left-0 mt-3 w-80 rounded-2xl border border-border bg-card p-2.5 shadow-2xl z-50 animate-in fade-in-50 zoom-in-95">
                  <div className="grid grid-cols-1 gap-0.5">
                    {resourceItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-muted/70 transition-colors group"
                      >
                        <div className="h-8 w-8 rounded-lg bg-muted/80 border border-border/60 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-emerald-500/30">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              onClick={closeAll}
              className={`text-xs font-medium transition-colors hover:text-foreground py-1 ${
                pathname === "/pricing"
                  ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              Pricing
              <span className="ml-1.5 inline-block text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.2 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                14d Free
              </span>
            </Link>

            <Link
              href="/contact-us"
              onClick={closeAll}
              className={`text-xs font-medium transition-colors hover:text-foreground py-1 ${
                pathname === "/contact-us"
                  ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Right Actions Panel */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          {isAuthenticated && user ? (
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="hidden xl:flex flex-col text-right">
                <span className="text-[10px] font-bold text-foreground truncate max-w-[130px]">
                  {user.name}
                </span>
                <span className="text-[9px] text-muted-foreground truncate max-w-[130px]">
                  {user.firmName || "CA Firm"}
                </span>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors cursor-pointer"
              >
                Dashboard
              </Link>
              <button
                onClick={() => logout()}
                className="inline-flex h-9 w-9 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-lg border border-border bg-card hover:bg-muted text-foreground text-xs font-semibold transition-colors cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/services#consult"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors whitespace-nowrap"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Accordion Sections */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-background/98 backdrop-blur-md border-t border-border overflow-y-auto">
          <div className="max-w-lg mx-auto px-4 py-5 space-y-2 pb-16">
            <Link
              href="/"
              onClick={closeAll}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Home
            </Link>

            {/* Mobile Software Accordion */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) =>
                    prev === "software" ? null : "software"
                  )
                }
                aria-expanded={mobileSection === "software"}
                className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold text-foreground cursor-pointer"
              >
                <span>Software</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    mobileSection === "software" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "software" && (
                <div className="border-t border-border px-2 py-2 space-y-1 bg-muted/20">
                  {softwareItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Services Nested Accordion (5 categories) */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) =>
                    prev === "services" ? null : "services"
                  )
                }
                aria-expanded={mobileSection === "services"}
                className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold text-foreground cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    mobileSection === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "services" && (
                <div className="border-t border-border divide-y divide-border bg-muted/20">
                  <Link
                    href="/services"
                    onClick={closeAll}
                    className="flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-emerald-600 dark:text-emerald-400"
                  >
                    <span>View All Services</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {MEGA_MENU_GROUPS.map((group) => {
                    const isCatOpen = mobileServiceCat === group.category.slug;
                    return (
                      <div key={group.category.slug}>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileServiceCat(
                              isCatOpen ? null : group.category.slug
                            )
                          }
                          aria-expanded={isCatOpen}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-foreground cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2">
                            <ServiceIcon
                              name={group.category.icon}
                              className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                            />
                            {group.category.shortName}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${
                              isCatOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isCatOpen && (
                          <div className="pl-8 pr-3 pb-2.5 space-y-1.5">
                            <Link
                              href={`/services/${group.category.slug}`}
                              onClick={closeAll}
                              className="block py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400"
                            >
                              {group.category.name} Overview →
                            </Link>
                            {group.links.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeAll}
                                className="block py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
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
                  setMobileSection((prev) =>
                    prev === "resources" ? null : "resources"
                  )
                }
                aria-expanded={mobileSection === "resources"}
                className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold text-foreground cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    mobileSection === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "resources" && (
                <div className="border-t border-border px-2 py-2 space-y-1 bg-muted/20">
                  {resourceItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              onClick={closeAll}
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              <span>Pricing</span>
              <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                14d Free
              </span>
            </Link>

            <Link
              href="/contact-us"
              onClick={closeAll}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Contact
            </Link>

            {/* Mobile CTAs */}
            <div className="pt-4 border-t border-border space-y-2.5">
              <Link
                href="/services#consult"
                onClick={closeAll}
                className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {isAuthenticated && user ? (
                <div className="flex gap-2">
                  <Link
                    href="/dashboard"
                    onClick={closeAll}
                    className="flex-1 inline-flex h-10 items-center justify-center rounded-xl border border-border bg-card text-xs font-semibold text-foreground"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      closeAll();
                    }}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={closeAll}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-card text-xs font-semibold text-foreground"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={closeAll}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    Try 14d Free
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
