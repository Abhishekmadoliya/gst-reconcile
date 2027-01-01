import type { Metadata } from "next";
import Link from "next/link";
import ContactUsClient from "./ContactUsClient";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RelatedServicesSection from "@/components/seo/RelatedServicesSection";

export const metadata: Metadata = {
  title: "Contact Us - Support & Sales | TaxSolver",
  description:
    "Get in touch with the TaxSolver team for integration support, GSP onboarding, CA firm licensing, or assistance with GSTR-2B reconciliation.",
  keywords: [
    "contact TaxSolver",
    "CA tax software support",
    "GST reconciliation help",
    "enterprise GSP sales",
    "TaxSolver Delhi support",
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/contact-us",
  },
  openGraph: {
    title: "Contact Us - Support & Sales | TaxSolver",
    description:
      "Get in touch with the TaxSolver team for integration support, GSP onboarding, CA firm licensing, or assistance with GSTR-2B reconciliation.",
    type: "website",
    url: "https://www.taxsolver.in/contact-us",
    images: ["/og-image.jpg"],
  },
};

export default function ContactUsPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact TaxSolver Support & Sales",
    description:
      "Official contact page for TaxSolver GST reconciliation software support, sales, and enterprise licensing.",
    url: "https://www.taxsolver.in/contact-us",
    mainEntity: {
      "@type": "Organization",
      name: "TaxSolver",
      url: "https://www.taxsolver.in",
      telephone: "+91-9310069214",
      email: "contact@taxsolver.in",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Badarpur",
        addressLocality: "New Delhi",
        postalCode: "110044",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9310069214",
        contactType: "customer service",
        email: "contact@taxsolver.in",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.taxsolver.in" },
          { name: "Contact Us", url: "https://www.taxsolver.in/contact-us" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <main className="flex-1">
        <ContactUsClient />

        <section className="border-t border-border bg-muted/20 py-14 text-left">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl">
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                Support Channels, Response Expectations &amp; Self-Serve
                Resources
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                Queries submitted via the form or emailed to{" "}
                <strong>contact@taxsolver.in</strong> are reviewed Monday
                through Saturday between 9:00 AM and 7:00 PM IST. For privacy,
                data deletion, or legal inquiries, please write to{" "}
                <strong>contact@taxsolver.in</strong> or{" "}
                <strong>legal@taxsolver.in</strong>.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              <Link
                href="/free-tools/offline-reconciliation"
                className="p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors space-y-1"
              >
                <p className="font-bold text-foreground">
                  Free GSTR-2B Tool Help &rarr;
                </p>
                <p className="text-muted-foreground">
                  Upload Tally, Zoho, Busy, Marg, or SAP exports without logging
                  in.
                </p>
              </Link>
              <Link
                href="/drc-01c-notice"
                className="p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors space-y-1"
              >
                <p className="font-bold text-foreground">
                  DRC-01C Notice Reference &rarr;
                </p>
                <p className="text-muted-foreground">
                  Review Rule 88D Part B response steps and Section 50(3)
                  interest calculations.
                </p>
              </Link>
              <Link
                href="/privacy-policy"
                className="p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors space-y-1"
              >
                <p className="font-bold text-foreground">
                  Data &amp; Privacy Policy &rarr;
                </p>
                <p className="text-muted-foreground">
                  Inspect stateless file handling, encryption standards, and
                  cookie preferences.
                </p>
              </Link>
            </div>

            <RelatedServicesSection
              compact
              title="Popular Services You Can Enquire About"
              subtitle="Reach out directly for pricing and document checklists on any GST, income tax, registration, or accounting service."
              serviceKeys={[
                "gst/registration",
                "gst/notice-reply",
                "income-tax/itr-filing",
                "business-registration/llp",
              ]}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
