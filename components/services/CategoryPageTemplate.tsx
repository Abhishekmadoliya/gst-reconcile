import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  CalendarCheck,
} from "lucide-react";
import type { ServiceCategory, ServiceItem } from "@/lib/services/types";
import { getWhatsAppLink } from "@/lib/services";
import ServiceIcon from "./ServiceIcon";
import ConsultationEnquiryForm from "./ConsultationEnquiryForm";

interface CategoryPageTemplateProps {
  category: ServiceCategory;
  services: ServiceItem[];
  otherCategories: ServiceCategory[];
}

export default function CategoryPageTemplate({
  category,
  services,
  otherCategories,
}: CategoryPageTemplateProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Breadcrumb & Hero */}
      <section className="relative border-b border-border bg-surface-subtle ledger-grid-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground mb-7"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 stroke-[1.5] shrink-0" />
            <Link
              href="/services"
              className="hover:text-foreground transition-colors"
            >
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 stroke-[1.5] shrink-0" />
            <span className="font-medium text-foreground">{category.name}</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-md border border-brand-border bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
              <ServiceIcon name={category.icon} className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Tax and compliance services</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-foreground leading-[1.08]">
              {category.name}
            </h1>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
              {category.tagline}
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
                href={getWhatsAppLink(category.name)}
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

      {/* Services Grid */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Explore {category.name}
          </h2>
          <p className="text-sm sm:text-base text-text-secondary">
            Select a service below to view eligibility, documents required, step-by-step process, and FAQs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${category.slug}/${service.slug}`}
              className="group rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-4 hover:border-border-strong transition-colors shadow-[var(--shadow-xs)]"
            >
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-lg bg-brand-soft border border-brand-border flex items-center justify-center text-brand">
                  <ServiceIcon name={service.icon} className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-medium text-foreground group-hover:text-brand transition-colors">
                  {service.shortTitle}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {service.tagline}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-brand">
                <span>View details</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Overview & Highlights */}
      <section className="border-y border-border bg-surface-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Why choose TaxSolver for {category.shortName}?
            </h2>
            {category.overview.map((para) => (
              <p
                key={para}
                className="text-sm sm:text-base text-text-secondary leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4 shadow-[var(--shadow-xs)]">
            <h3 className="text-xs font-medium text-muted-foreground">
              What&apos;s included
            </h3>
            <ul className="space-y-3">
              {category.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <CheckCircle2 className="h-4 w-4 stroke-[1.75] text-brand shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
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
            Contact a tax professional
          </h2>
          <p className="text-sm sm:text-base text-text-secondary">
            {category.ctaText}
          </p>
        </div>
        <ConsultationEnquiryForm
          defaultService={services[0]?.shortTitle ?? "General Tax Consultation"}
        />
      </section>

      {/* Other Categories */}
      <section className="border-t border-border bg-surface-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">
          <h2 className="text-sm font-medium text-foreground">
            Other service categories
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:border-border-strong hover:text-brand transition-colors"
              >
                <ServiceIcon name={other.icon} className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>{other.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
