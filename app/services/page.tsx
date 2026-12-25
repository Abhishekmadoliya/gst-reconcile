import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  ChevronRight,
  MessageCircle,
  Sparkles,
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

export const metadata: Metadata = {
  title: "Tax, GST, Registration & Compliance Services | TaxSolver",
  description:
    "Explore TaxSolver's professional services across GST, Income Tax, Business Registration, Licences (Trademark, FSSAI, PAN, TAN, IEC, DSC), and Accounting & Compliance.",
  keywords: [
    "TaxSolver services",
    "GST registration services",
    "ITR filing India",
    "private limited company registration",
    "MSME Udyam registration",
    "PF ESI compliance",
  ],
  alternates: {
    canonical: "https://taxsolver.in/services",
  },
  openGraph: {
    title: "Tax, GST, Registration & Compliance Services | TaxSolver",
    description:
      "Professional consultation services for GST, Income Tax, Business Registration, Licences, and Accounting across India.",
    type: "website",
    url: "https://taxsolver.in/services",
    images: ["/og-image.jpg"],
  },
};

export default function ServicesHubPage() {
  const priorityServices = getPriorityServices(8);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://taxsolver.in" },
          { name: "Services", url: "https://taxsolver.in/services" },
        ]}
      />

      {/* Hero */}
      <section className="relative border-b border-border bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="font-medium text-foreground">Services</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Dedicated Tax &amp; Compliance Assistance</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
              Professional Tax, Registration &amp; Compliance Services
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Alongside our automated GST reconciliation software, our team helps Indian businesses, startups, and individuals with registrations, filings, refunds, notice replies, and monthly compliance.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#consult"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
              >
                <CalendarCheck className="h-4 w-4" />
                Book Consultation
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-6 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Most Requested / Priority Services */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Most Requested Services
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Start with our most popular GST, income tax, and business registration services.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {priorityServices.map((svc) => (
            <Link
              key={`${svc.category}/${svc.slug}`}
              href={`/services/${svc.category}/${svc.slug}`}
              className="group rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4 hover:border-emerald-500/40 hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <ServiceIcon name={svc.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {svc.shortTitle}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {svc.tagline}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                View details
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* All 5 Categories Directory */}
      <section className="border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Browse by Category
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Five dedicated practice areas covering your business lifecycle from registration to ongoing compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((category) => {
              const items = getServicesByCategory(category.slug);
              return (
                <div
                  key={category.slug}
                  className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <Link
                      href={`/services/${category.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                        <ServiceIcon name={category.icon} className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {category.name}
                      </h3>
                    </Link>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {category.description}
                    </p>
                    <ul className="space-y-2 border-t border-border pt-4">
                      {items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/services/${category.slug}/${item.slug}`}
                            className="flex items-center justify-between text-sm text-foreground hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors py-0.5"
                          >
                            <span>{item.shortTitle}</span>
                            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/services/${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline pt-2"
                  >
                    Explore all {category.shortName}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}

            {/* Need Assistance Card */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-foreground">
                  Not sure which service you need?
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Share your business type, turnover, or notice copy and our team will guide you on the exact registrations or filings required.
                </p>
              </div>
              <div className="space-y-2.5">
                <a
                  href="#consult"
                  className="w-full inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Book Free Consultation
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-card px-4 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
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
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Book a Consultation
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Tell us what you need help with and a tax professional will get in touch.
          </p>
        </div>
        <ConsultationEnquiryForm defaultService="GST Registration" />
      </section>
    </div>
  );
}
