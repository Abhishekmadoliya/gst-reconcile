import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  IndianRupee,
  Info,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import type { ServiceCategory, ServiceItem } from "@/lib/services/types";
import { getWhatsAppLink } from "@/lib/services";
import ServiceIcon from "./ServiceIcon";
import ServiceFaqAccordion from "./ServiceFaqAccordion";
import ConsultationEnquiryForm from "./ConsultationEnquiryForm";

interface ServicePageTemplateProps {
  service: ServiceItem;
  category: ServiceCategory;
  relatedServices: ServiceItem[];
}

const SECTION_LINKS = [
  { id: "overview", num: "01", label: "Overview" },
  { id: "who-needs", num: "02", label: "Who needs it" },
  { id: "eligibility", num: "03", label: "Eligibility" },
  { id: "documents", num: "04", label: "Documents" },
  { id: "process", num: "05", label: "Process" },
  { id: "fees-timeline", num: "06", label: "Fees & timeline" },
  { id: "faqs", num: "07", label: "FAQs" },
  { id: "related", num: "08", label: "Related" },
  { id: "consult", num: "09", label: "Contact" },
];

export default function ServicePageTemplate({
  service,
  category,
  relatedServices,
}: ServicePageTemplateProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative border-b border-border bg-surface-subtle ledger-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-14">
          {/* Breadcrumb */}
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
            <Link
              href={`/services/${category.slug}`}
              className="hover:text-foreground transition-colors"
            >
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 stroke-[1.5] shrink-0" />
            <span className="font-medium text-foreground">
              {service.shortTitle}
            </span>
          </nav>

          <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-12 items-start">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-border bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
                <ServiceIcon name={service.icon} className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>{category.name}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-foreground leading-[1.08]">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
                {service.tagline}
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
                  href={getWhatsAppLink(service.shortTitle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-brand-border bg-card px-6 text-sm font-medium text-brand hover:bg-brand-soft transition-colors duration-150"
                >
                  <MessageCircle className="h-4 w-4 stroke-[1.5]" />
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>

            {/* Quick Summary Card */}
            <aside className="rounded-2xl border border-border-strong bg-card p-6 space-y-5 shadow-[var(--shadow-sm)]">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <ShieldCheck className="h-4 w-4 stroke-[1.5] text-brand shrink-0" />
                <span>At a glance</span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <IndianRupee className="h-4 w-4 stroke-[1.5] text-brand shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Professional fee
                    </p>
                    <p className="font-medium text-foreground leading-snug">
                      {service.feesAndTimeline.professionalFee}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-4 border-t border-border">
                  <Clock className="h-4 w-4 stroke-[1.5] text-brand shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Typical timeline
                    </p>
                    <p className="font-medium text-foreground leading-snug">
                      {service.feesAndTimeline.expectedTimeline}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="#documents"
                className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface-subtle text-xs font-medium text-foreground hover:bg-muted transition-colors duration-150"
              >
                <FileText className="h-3.5 w-3.5 stroke-[1.5] text-muted-foreground" />
                <span>Check documents required</span>
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* Horizontal Section Jump Bar */}
      <div className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-2.5 no-scrollbar">
            {SECTION_LINKS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors shrink-0"
              >
                <span className="font-mono text-[11px] text-brand font-medium ts-num">
                  {sec.num}
                </span>
                <span>{sec.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Sections 01 - 09 */}
      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14 sm:space-y-16">
        {/* 01 Overview */}
        <section id="overview" className="scroll-mt-32 space-y-5">
          <SectionHeading number="01" title={service.overview.heading} />
          <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
            {service.overview.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {service.overview.highlights && (
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {service.overview.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm text-foreground shadow-[var(--shadow-xs)]"
                >
                  <CheckCircle2 className="h-4 w-4 stroke-[1.75] text-brand shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 02 Who Needs It */}
        <section id="who-needs" className="scroll-mt-32 space-y-5">
          <SectionHeading number="02" title={service.whoNeedsIt.heading} />
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {service.whoNeedsIt.intro}
          </p>
          <ul className="space-y-2.5">
            {service.whoNeedsIt.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-sm text-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0 mt-2" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 03 Eligibility and requirements */}
        <section id="eligibility" className="scroll-mt-32 space-y-5">
          <SectionHeading number="03" title={service.eligibility.heading} />
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {service.eligibility.intro}
          </p>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-xs)]">
            <ul className="space-y-3.5">
              {service.eligibility.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-foreground leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 stroke-[1.75] text-brand shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 Documents required */}
        <section id="documents" className="scroll-mt-32 space-y-5">
          <SectionHeading number="04" title={service.documents.heading} />
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {service.documents.intro}
          </p>
          <div
            className={`grid gap-5 ${
              service.documents.groups.length > 1
                ? "md:grid-cols-2"
                : "grid-cols-1"
            }`}
          >
            {service.documents.groups.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl border border-border bg-card p-6 space-y-4 shadow-[var(--shadow-xs)]"
              >
                <h3 className="text-sm font-medium text-foreground border-b border-border pb-3">
                  {group.label}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 text-sm text-foreground leading-relaxed"
                    >
                      <FileText className="h-4 w-4 stroke-[1.5] text-brand shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 05 Step-by-step process */}
        <section id="process" className="scroll-mt-32 space-y-5">
          <SectionHeading number="05" title={service.process.heading} />
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {service.process.intro}
          </p>
          <div className="space-y-3.5">
            {service.process.steps.map((step, index) => (
              <div
                key={step.title}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-xs)]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft border border-brand-border font-mono text-xs font-medium text-brand ts-num">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-medium text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06 Fees and expected timeline */}
        <section id="fees-timeline" className="scroll-mt-32 space-y-5">
          <SectionHeading number="06" title="Fees and expected timeline" />
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <IndianRupee className="h-4 w-4 stroke-[1.5] text-brand" />
                <span>Professional and government fees</span>
              </div>
              <p className="text-base font-medium text-foreground pt-1">
                {service.feesAndTimeline.professionalFee}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                {service.feesAndTimeline.governmentFeeNote}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <Clock className="h-4 w-4 stroke-[1.5] text-brand" />
                <span>Expected processing timeline</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-foreground leading-relaxed pt-1">
                {service.feesAndTimeline.expectedTimeline}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 rounded-xl border border-warn/25 bg-warn-bg px-4 py-3 text-xs text-foreground">
            <Info className="h-4 w-4 stroke-[1.5] text-warn shrink-0 mt-0.5" />
            <span className="leading-relaxed">{service.feesAndTimeline.disclaimer}</span>
          </div>
        </section>

        {/* 07 Frequently asked questions */}
        <section id="faqs" className="scroll-mt-32 space-y-5">
          <SectionHeading number="07" title="Frequently asked questions" />
          <ServiceFaqAccordion faqs={service.faqs} />
        </section>

        {/* 08 Related services */}
        {relatedServices.length > 0 && (
          <section id="related" className="scroll-mt-32 space-y-5">
            <SectionHeading number="08" title="Related services" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={`${rel.category}/${rel.slug}`}
                  href={`/services/${rel.category}/${rel.slug}`}
                  className="group rounded-xl border border-border bg-card p-4 flex flex-col justify-between gap-3 hover:border-border-strong transition-colors shadow-[var(--shadow-xs)]"
                >
                  <div className="space-y-2.5">
                    <div className="h-9 w-9 rounded-lg bg-brand-soft border border-brand-border flex items-center justify-center text-brand">
                      <ServiceIcon name={rel.icon} className="h-4 w-4 stroke-[1.5]" />
                    </div>
                    <h3 className="text-sm font-medium text-foreground group-hover:text-brand transition-colors">
                      {rel.shortTitle}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-brand">
                    <span>Learn more</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 09 Contact a tax professional */}
        <section id="consult" className="scroll-mt-32 space-y-5 pt-2">
          <SectionHeading number="09" title="Contact a tax professional" />
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Have questions about{" "}
            <span className="font-medium text-foreground">
              {service.shortTitle}
            </span>
            ? Share your details below for a consultation call or message us on WhatsApp.
          </p>
          <ConsultationEnquiryForm defaultService={service.shortTitle} />
        </section>
      </main>
    </div>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-7 items-center rounded-md bg-brand-soft border border-brand-border px-2.5 font-mono text-xs font-medium text-brand ts-num shrink-0">
        {number}
      </span>
      <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
        {title}
      </h2>
    </div>
  );
}
