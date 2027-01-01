import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceIcon from "@/components/services/ServiceIcon";
import ConsultationEnquiryForm from "@/components/services/ConsultationEnquiryForm";
import {
  SERVICE_CATEGORIES,
  getPriorityServices,
  getServicesByCategory,
  getWhatsAppLink,
} from "@/lib/services";
import { buildOgImage, DEFAULT_OG_IMAGE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "GST Registration, ITR Filing, Company Registration & Compliance Services | TaxSolver",
  description:
    "CA-guided tax and compliance services in India: GST registration online (REG-01), GSTR-1/3B filing, DRC-01C notice reply, ITR filing FY 2026-27, Pvt Ltd & LLP incorporation, Trademark, FSSAI, PAN/TAN, IEC, DSC, and PF/ESI compliance.",
  keywords: [
    "TaxSolver services",
    "GST registration online India",
    "GST return filing service",
    "GST notice reply DRC-01C",
    "ITR filing online FY 2026-27",
    "CA assisted ITR filing",
    "private limited company registration India",
    "SPICe+ incorporation",
    "LLP registration online",
    "MSME Udyam registration",
    "trademark registration India",
    "FSSAI licence online",
    "PF ESI return filing service",
    "bookkeeping services India",
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/services",
  },
  openGraph: {
    title:
      "GST, Income Tax, Company Registration & Compliance Services | TaxSolver",
    description:
      "Professional consultation services for GST, Income Tax, Business Registration, Licences (Trademark, FSSAI, IEC, DSC), and Accounting & PF/ESI across India.",
    type: "website",
    url: "https://www.taxsolver.in/services",
    siteName: "TaxSolver",
    locale: "en_IN",
    images: [buildOgImage("TaxSolver — Tax, GST, Registration & Compliance Services")],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "GST, Income Tax, Company Registration & Compliance Services | TaxSolver",
    description:
      "Professional GST, ITR, Pvt Ltd/LLP registration, Trademark, FSSAI, and PF/ESI compliance services across India.",
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default function ServicesHubPage() {
  const priorityServices = getPriorityServices(8);

  const hubSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TaxSolver Tax, Registration & Compliance Services",
    description:
      "Five dedicated practice areas covering GST, Income Tax, Business Registration, Licences, and Accounting & Compliance in India.",
    url: "https://www.taxsolver.in/services",
    numberOfItems: SERVICE_CATEGORIES.length,
    itemListElement: SERVICE_CATEGORIES.map((cat, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: cat.name,
      url: `https://www.taxsolver.in/services/${cat.slug}`,
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Services", url: "https://www.taxsolver.in/services" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema) }}
      />

      {/* Hero */}
      <section className="relative border-b border-border bg-surface-subtle ledger-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-muted-foreground mb-7"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 stroke-[1.5] shrink-0" />
            <span className="font-medium text-foreground">Services</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-md border border-brand-border bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
              <ShieldCheck className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Dedicated tax &amp; compliance assistance</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-foreground leading-[1.08]">
              Tax, registration &amp; compliance services for Indian businesses
            </h1>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
              Alongside our GSTR-2B reconciliation software, our team assists
              businesses, startups, and individuals with GST registration,
              ITR and TDS/TCS filings, Pvt Ltd &amp; LLP incorporation,
              Trademark/FSSAI licences, and monthly PF/ESI compliance.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#consult"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity duration-150"
              >
                <CalendarCheck className="h-4 w-4 stroke-[1.5]" />
                <span>Book consultation</span>
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-brand-border bg-card px-6 text-sm font-medium text-brand hover:bg-brand-soft transition-colors duration-150"
              >
                <MessageCircle className="h-4 w-4 stroke-[1.5]" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Most Requested / Priority Services */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Most requested services
          </h2>
          <p className="text-sm sm:text-base text-text-secondary">
            Start with our most popular GST, income tax, and business registration services.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {priorityServices.map((svc) => (
            <Link
              key={`${svc.category}/${svc.slug}`}
              href={`/services/${svc.category}/${svc.slug}`}
              className="group rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4 hover:border-border-strong transition-colors shadow-[var(--shadow-xs)]"
            >
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-lg bg-brand-soft border border-brand-border flex items-center justify-center text-brand">
                  <ServiceIcon name={svc.icon} className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-medium text-foreground group-hover:text-brand transition-colors">
                  {svc.shortTitle}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed line-clamp-3">
                  {svc.tagline}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-brand">
                <span>View details</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* All 5 Categories Directory */}
      <section className="border-t border-border bg-surface-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
              Browse by practice area
            </h2>
            <p className="text-sm sm:text-base text-text-secondary">
              Five dedicated service categories covering your business lifecycle from registration to ongoing statutory compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((category) => {
              const items = getServicesByCategory(category.slug);
              return (
                <div
                  key={category.slug}
                  className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-5 shadow-[var(--shadow-xs)]"
                >
                  <div className="space-y-4">
                    <Link
                      href={`/services/${category.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="h-10 w-10 rounded-lg bg-brand-soft border border-brand-border flex items-center justify-center text-brand shrink-0">
                        <ServiceIcon name={category.icon} className="h-5 w-5 stroke-[1.5]" />
                      </div>
                      <h3 className="text-base font-medium text-foreground group-hover:text-brand transition-colors">
                        {category.name}
                      </h3>
                    </Link>
                    <p className="text-[13px] text-text-secondary leading-relaxed">
                      {category.description}
                    </p>
                    <ul className="space-y-2 border-t border-border pt-4">
                      {items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/services/${category.slug}/${item.slug}`}
                            className="flex items-center justify-between text-sm text-foreground hover:text-brand transition-colors py-0.5"
                          >
                            <span>{item.shortTitle}</span>
                            <ChevronRight className="h-3.5 w-3.5 stroke-[1.5] text-muted-foreground" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/services/${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline underline-offset-4 pt-2"
                  >
                    <span>Explore all {category.shortName}</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                  </Link>
                </div>
              );
            })}

            {/* Need Assistance Card */}
            <div className="rounded-2xl border border-brand-border bg-card p-6 flex flex-col justify-between gap-5 shadow-[var(--shadow-xs)]">
              <div className="space-y-3">
                <h3 className="text-base font-medium text-foreground">
                  Not sure which service you need?
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Share your business type, turnover, or notice copy and our team will guide you on the exact registrations or filings required.
                </p>
              </div>
              <div className="space-y-2.5">
                <a
                  href="#consult"
                  className="w-full inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Book free consultation
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-brand-border bg-card px-4 text-xs font-medium text-brand hover:bg-brand-soft transition-colors"
                >
                  <MessageCircle className="h-4 w-4 stroke-[1.5]" />
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section
        id="consult"
        className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6 scroll-mt-20"
      >
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Book a consultation
          </h2>
          <p className="text-sm sm:text-base text-text-secondary">
            Tell us what you need help with and a tax professional will get in touch.
          </p>
        </div>
        <ConsultationEnquiryForm defaultService="GST Registration" />
      </section>
    </div>
  );
}
