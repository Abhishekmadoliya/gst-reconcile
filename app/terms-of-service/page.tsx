import Link from "next/link";
import type { Metadata } from "next";
import { Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | TaxSolver",
  description:
    "Terms and conditions for using TaxSolver's GST reconciliation software, free tools, and DPDP Act data processing responsibilities.",
  alternates: {
    canonical: "https://www.taxsolver.in/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | TaxSolver",
    description:
      "Terms and conditions for using TaxSolver's GST reconciliation software and free tools.",
    type: "website",
    url: "https://www.taxsolver.in/terms-of-service",
    images: ["/og-image.jpg"],
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-150">
      {/* Header Band */}
      <section className="border-b border-border bg-surface-subtle ledger-grid-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16 w-full">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            &larr; Back to home
          </Link>

          <div className="inline-flex items-center gap-2 rounded-md border border-brand-border bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand mb-4 ml-3">
            <Scale className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Terms &amp; DPDP Responsibilities</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium font-sans tracking-[-0.03em] text-foreground leading-[1.08]">
            Terms of Service
          </h1>
          <p className="text-sm text-text-secondary mt-4 leading-relaxed max-w-2xl">
            These Terms govern your access to and use of TaxSolver, including
            cloud GST reconciliation, free utilities, billing, and data
            protection obligations under Indian law.
          </p>
          <p className="text-xs font-mono text-muted-foreground mt-4">
            Last updated: December 25, 2026 &middot; Version 2.0
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16 w-full">
        <article className="blog-content space-y-10">
          <p>
            Please read these Terms of Service (&quot;Terms&quot;) carefully
            before using the TaxSolver website and software services (the
            &quot;Service&quot;) operated by TaxSolver (&quot;us&quot;,
            &quot;we&quot;, or &quot;our&quot;) from New Delhi, India. By
            accessing or using the Service, you confirm that you are at least{" "}
            <strong>18 years of age</strong>, legally capable of entering into a
            binding contract, and agree to be bound by these Terms and our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>.
          </p>

          <section className="space-y-3">
            <h2>1. Use of the Service &amp; Account Security</h2>
            <p>
              TaxSolver provides software utilities to assist Indian businesses,
              finance teams, and Chartered Accountants in reconciling Input Tax
              Credit (ITC) against GSTR-2B data. You are responsible for
              maintaining the confidentiality of your login credentials and all
              activities conducted under your account.
            </p>
          </section>

          <section className="space-y-3">
            <h2>2. Data Protection &amp; DPDP Act Roles</h2>
            <p>
              Our handling of personal data is governed by our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link> and the{" "}
              <strong>
                Digital Personal Data Protection Act, 2023 (DPDP Act)
              </strong>
              :
            </p>
            <ul>
              <li>
                <strong>Your Role for Third-Party Client/Vendor Data:</strong>{" "}
                When you upload purchase registers, supplier phone/email
                contacts, or client GSTINs to TaxSolver, or connect a client
                GSTIN via GSP OTP, you represent and warrant that you are the
                lawful <strong>Data Fiduciary</strong> (or an authorized
                representative of one) and have provided any required notice and
                obtained valid authorization/consent under the DPDP Act before
                sharing that data with us.
              </li>
              <li>
                <strong>TaxSolver&apos;s Role as Data Processor:</strong> We
                process uploaded workspace records strictly on your instructions
                to perform reconciliation, reporting, and user-initiated
                follow-up drafting. We do not sell your uploaded accounting data
                or use it for unrelated marketing.
              </li>
              <li>
                <strong>Data Export &amp; Deletion:</strong> You may request an
                export of your personal/workspace data or account erasure at any
                time as detailed in our{" "}
                <Link href="/privacy-policy">Privacy Policy</Link>.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2>3. Duties of Users (DPDP Act, Section 15)</h2>
            <p>When using the Service, you agree not to:</p>
            <ul>
              <li>
                Submit false, misleading, or unauthorized personal data or
                impersonate another individual or business entity.
              </li>
              <li>
                Upload files containing unlawful material, malware, or data
                obtained in violation of applicable law.
              </li>
              <li>
                Suppress material information when requesting access,
                correction, or erasure, or register false or frivolous
                grievances.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2>4. No Tax or Legal Advice</h2>
            <p>
              The content, calculators, compliance guides, and reconciliation
              outputs provided by TaxSolver are for informational and software
              utility purposes only.{" "}
              <strong>
                We do not provide tax, legal, or accounting advice.
              </strong>{" "}
              Final responsibility for verifying ITC eligibility, filing
              accurate GST returns, and replying to statutory notices (such as
              DRC-01C) rests solely with the taxpayer and their authorized
              representatives.
            </p>
          </section>

          <section className="space-y-3">
            <h2>5. Limitation of Liability</h2>
            <p>
              TaxSolver uses deterministic and fuzzy-matching rules; however, we
              do not guarantee 100% accuracy where source data (ERP exports or
              portal JSONs) contains errors or formatting inconsistencies. To
              the fullest extent permitted by applicable law, TaxSolver shall
              not be liable for indirect, incidental, special, consequential, or
              punitive damages, including:
            </p>
            <ul>
              <li>
                Penalties, late fees, or Section 50 interest assessed by any tax
                authority.
              </li>
              <li>Loss or reversal of Input Tax Credit (ITC).</li>
              <li>
                Business interruption or losses resulting from reliance on
                unverified automated outputs.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2>6. Reliance on the GST Portal &amp; Licensed GSPs</h2>
            <p>
              API integrations and parsing tools rely on the uptime and return
              schemas of the official GSTN portal (gst.gov.in) and licensed GST
              Suvidha Providers. TaxSolver is not responsible for portal
              downtime, OTP delays, API rate limits, or unannounced schema
              changes by GSTN.
            </p>
          </section>

          <section className="space-y-3">
            <h2>7. Pay-As-You-Use Credits &amp; Subscriptions</h2>
            <p>
              TaxSolver offers prepaid Pay-As-You-Use reconciliation credits (1
              credit = ₹1) as well as optional recurring plans as published on{" "}
              <Link href="/pricing">taxsolver.in/pricing</Link>. Payments are
              processed via Razorpay. Applicable GST is charged on invoices as
              required by law.
            </p>
            <p>
              Where a free trial is offered, your workspace pauses at the end of
              the trial unless credits or a paid plan are added. Unused credits
              and billing disputes are handled via{" "}
              <a href="mailto:contact@taxsolver.in">contact@taxsolver.in</a>.
            </p>
          </section>

          <section className="space-y-3">
            <h2>8. Free Utilities &amp; Local Storage</h2>
            <p>
              For the free offline reconciliation utility, files are processed
              statelessly in memory without database persistence. For browser
              calculators and the Invoice Generator, drafts remain in your
              browser&apos;s local storage. You are responsible for safeguarding
              any files downloaded to or stored on your local device.
            </p>
          </section>

          <section className="space-y-3">
            <h2>9. Termination &amp; Survival</h2>
            <p>
              We may suspend or terminate access if these Terms are breached or
              as required by law. Upon termination, account data is handled in
              accordance with the retention and erasure schedules in our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>. Provisions
              relating to intellectual property, disclaimers, confidentiality,
              and limitation of liability survive termination.
            </p>
          </section>

          <section className="space-y-3">
            <h2>10. Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms are governed by the laws of India. Any disputes
              arising out of or relating to these Terms shall be subject to the
              exclusive jurisdiction of the competent courts in New Delhi,
              India.
            </p>
          </section>

          <section className="space-y-3">
            <h2>11. Contact &amp; Legal Notices</h2>
            <p>
              For legal notices, Terms inquiries, or privacy escalations:
              <br />
              <strong>Legal Inquiries:</strong>{" "}
              <a href="mailto:legal@taxsolver.in">legal@taxsolver.in</a>
              <br />
              <strong>Privacy &amp; DPDP Grievance Officer:</strong>{" "}
              <a href="mailto:contact@taxsolver.in">contact@taxsolver.in</a>
              <br />
              <strong>Address:</strong> Badarpur, New Delhi 110044, India
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
