import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getRelatedServices, getPriorityServices, type ServiceItem } from "@/lib/services";

interface RelatedServicesSectionProps {
  title?: string;
  subtitle?: string;
  serviceKeys?: string[];
  viewAllHref?: string;
  viewAllLabel?: string;
  compact?: boolean;
  className?: string;
}

export function getServiceKeysForBlog(meta: {
  slug?: string;
  category?: string;
  title?: string;
}): string[] {
  const hay = `${meta.slug || ""} ${meta.category || ""} ${meta.title || ""}`.toLowerCase();

  if (hay.includes("registration") || hay.includes("gstin")) {
    return [
      "gst/registration",
      "business-registration/private-limited",
      "business-registration/udyam",
      "licences/dsc",
    ];
  }

  if (
    hay.includes("drc") ||
    hay.includes("scn") ||
    hay.includes("notice") ||
    hay.includes("rule-142") ||
    hay.includes("mismatch")
  ) {
    return [
      "gst/notice-reply",
      "gst/return-filing",
      "gst/refund",
      "accounting/bookkeeping",
    ];
  }

  if (hay.includes("due-date") || hay.includes("qrmp") || hay.includes("gstr-3b")) {
    return [
      "gst/return-filing",
      "gst/notice-reply",
      "income-tax/tds-return",
      "accounting/pf-returns",
    ];
  }

  if (hay.includes("itc") || hay.includes("rejected") || hay.includes("refund")) {
    return [
      "gst/refund",
      "gst/notice-reply",
      "gst/return-filing",
      "accounting/bookkeeping",
    ];
  }

  return [
    "gst/return-filing",
    "gst/notice-reply",
    "gst/registration",
    "accounting/bookkeeping",
  ];
}

export default function RelatedServicesSection({
  title = "CA-Assisted Tax & Compliance Services",
  subtitle = "Prefer expert handling? Explore TaxSolver's guided registration, return filing, refund, and notice reply services.",
  serviceKeys,
  viewAllHref = "/services",
  viewAllLabel = "View all services",
  compact = false,
  className = "",
}: RelatedServicesSectionProps) {
  const services: ServiceItem[] = serviceKeys?.length
    ? getRelatedServices(serviceKeys)
    : getPriorityServices(8);

  if (services.length === 0) return null;

  if (compact) {
    return (
      <section className={`border-t border-border/60 pt-10 text-left ${className}`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-foreground">{title}</h2>
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <Link
            href={viewAllHref}
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
          >
            {viewAllLabel} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {services.map((service) => (
            <Link
              key={`${service.category}/${service.slug}`}
              href={`/services/${service.category}/${service.slug}`}
              className="group p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.shortTitle}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                  {service.tagline}
                </p>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={`border-t border-border bg-muted/20 py-14 sm:py-16 text-left ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold font-sans tracking-tight text-foreground">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              {subtitle}
            </p>
          </div>
          <Link
            href={viewAllHref}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-card hover:border-primary/40 px-4 text-xs font-semibold text-foreground hover:text-primary transition-colors gap-1.5 shrink-0"
          >
            {viewAllLabel} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <Link
              key={`${service.category}/${service.slug}`}
              href={`/services/${service.category}/${service.slug}`}
              className="group p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.shortTitle}
                </h3>
                <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                  {service.tagline}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                Explore service <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
