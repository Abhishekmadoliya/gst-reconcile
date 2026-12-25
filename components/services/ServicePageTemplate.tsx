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
  { id: "who-needs", num: "02", label: "Who Needs It" },
  { id: "eligibility", num: "03", label: "Eligibility" },
  { id: "documents", num: "04", label: "Documents" },
  { id: "process", num: "05", label: "Process" },
  { id: "fees-timeline", num: "06", label: "Fees & Timeline" },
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
      <section className="relative border-b border-border bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-14">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground mb-6"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <Link
              href="/services"
              className="hover:text-foreground transition-colors"
            >
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <Link
              href={`/services/${category.slug}`}
              className="hover:text-foreground transition-colors"
            >
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="font-medium text-foreground">
              {service.shortTitle}
            </span>
          </nav>

          <div className="grid lg:grid-cols-[1fr_340px] gap-8 lg:gap-12 items-start">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <ServiceIcon name={service.icon} className="h-3.5 w-3.5" />
                <span>{category.name}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {service.tagline}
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
                  href={getWhatsAppLink(service.shortTitle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-6 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Quick Summary Card */}
            <aside className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>At a Glance</span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <IndianRupee className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-medium text-muted-foreground">
                      Professional Fee
                    </p>
                    <p className="font-semibold text-foreground leading-snug">
                      {service.feesAndTimeline.professionalFee}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-border">
                  <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-medium text-muted-foreground">
                      Typical Timeline
                    </p>
                    <p className="font-semibold text-foreground leading-snug">
                      {service.feesAndTimeline.expectedTimeline}
                    </p>
                  </div>
                </div>
              </div>
              <a
                href="#documents"
                className="w-full inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-muted/50 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                Check Documents Required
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
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors shrink-0"
              >
                <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                  {sec.num}
                </span>
                <span>{sec.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Sections 01 - 09 */}
      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14 sm:space-y-16">
        {/* 01 Overview */}
        <section id="overview" className="scroll-mt-32 space-y-5">
          <SectionHeading number="01" title={service.overview.heading} />
          <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {service.overview.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {service.overview.highlights && (
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {service.overview.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-card p-4 text-sm text-foreground"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 02 Who Needs It */}
        <section id="who-needs" className="scroll-mt-32 space-y-5">
          <SectionHeading number="02" title={service.whoNeedsIt.heading} />
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {service.whoNeedsIt.intro}
          </p>
          <ul className="space-y-3">
            {service.whoNeedsIt.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 px-4 py-3.5 text-sm text-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 03 Eligibility and requirements */}
        <section id="eligibility" className="scroll-mt-32 space-y-5">
          <SectionHeading number="03" title={service.eligibility.heading} />
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {service.eligibility.intro}
          </p>
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <ul className="space-y-3.5">
              {service.eligibility.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-foreground leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 Documents required */}
        <section id="documents" className="scroll-mt-32 space-y-5">
          <SectionHeading number="04" title={service.documents.heading} />
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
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
                className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-4"
              >
                <h3 className="text-sm font-bold text-foreground border-b border-border pb-3">
                  {group.label}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <FileText className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-foreground">{doc}</span>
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
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {service.process.intro}
          </p>
          <div className="space-y-4">
            {service.process.steps.map((step, index) => (
              <div
                key={step.title}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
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
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <IndianRupee className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Professional &amp; Government Fees</span>
              </div>
              <p className="text-base font-bold text-foreground pt-1">
                {service.feesAndTimeline.professionalFee}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.feesAndTimeline.governmentFeeNote}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Expected Processing Timeline</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-foreground leading-relaxed pt-1">
                {service.feesAndTimeline.expectedTimeline}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-xs text-muted-foreground">
            <Info className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <span>{service.feesAndTimeline.disclaimer}</span>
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
                  className="group rounded-xl border border-border bg-card p-4 flex flex-col justify-between gap-3 hover:border-emerald-500/40 transition-all"
                >
                  <div className="space-y-2">
                    <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <ServiceIcon name={rel.icon} className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {rel.shortTitle}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Learn more
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 09 Contact a tax professional */}
        <section id="consult" className="scroll-mt-32 space-y-5 pt-2">
          <SectionHeading number="09" title="Contact a tax professional" />
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Have questions about{" "}
            <span className="font-semibold text-foreground">
              {service.shortTitle}
            </span>
            ? Share your details below for a quick consultation call or message us on WhatsApp.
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
      <span className="inline-flex h-7 items-center rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
        {number}
      </span>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
    </div>
  );
}
