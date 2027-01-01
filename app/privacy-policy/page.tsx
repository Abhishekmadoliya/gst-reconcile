import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Mail, MapPin, Clock, FileCheck2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy & DPDP Act Notice | TaxSolver",
  description:
    "Privacy Policy and Section 5 Notice under India's Digital Personal Data Protection Act, 2023 (DPDP Act) for TaxSolver GST Reconciliation Software.",
  alternates: {
    canonical: "https://www.taxsolver.in/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy & DPDP Act Notice | TaxSolver",
    description:
      "How TaxSolver collects, processes, protects, and deletes personal data in alignment with India's DPDP Act, 2023.",
    type: "website",
    url: "https://www.taxsolver.in/privacy-policy",
    images: ["/og-image.jpg"],
  },
};

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>DPDP Act, 2023 Notice</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium font-sans tracking-[-0.03em] text-foreground leading-[1.08]">
            Privacy Policy
          </h1>
          <p className="text-sm text-text-secondary mt-4 leading-relaxed max-w-2xl">
            This Privacy Policy also serves as an itemized privacy notice under{" "}
            <strong className="font-medium text-foreground">
              Section 5 of India&apos;s Digital Personal Data Protection Act,
              2023 (DPDP Act)
            </strong>{" "}
            and applicable DPDP Rules, explaining how TaxSolver collects, uses,
            retains, protects, and erases personal data.
          </p>
          <p className="text-xs font-mono text-muted-foreground mt-4">
            Last updated: December 25, 2026 &middot; Version 2.0 (DPDP Act
            Aligned)
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16 w-full">
        <article className="blog-content space-y-10">
          {/* 1. Data Fiduciary Identity */}
          <section className="space-y-3">
            <h2>1. Identity of the Data Fiduciary &amp; Scope</h2>
            <p>
              <strong>TaxSolver</strong> (&quot;we&quot;, &quot;our&quot;, or
              &quot;us&quot;), operating from Badarpur, New Delhi 110044, India,
              acts as a <strong>Data Fiduciary</strong> under the DPDP Act, 2023
              for personal data collected directly from visitors, account
              holders, and enquiry submitters on <strong>taxsolver.in</strong>.
            </p>
            <p>
              When a Chartered Accountant (CA) firm, tax practitioner, or
              business uploads purchase registers, supplier contact details, or
              client GSTIN records into the cloud workspace, the firm/business
              acts as the <strong>Data Fiduciary</strong> for its clients&apos;
              and vendors&apos; personal data, and TaxSolver acts as a{" "}
              <strong>Data Processor</strong> processing that data strictly on
              the firm&apos;s documented instructions.
            </p>
          </section>

          {/* 2. Itemized Data & Purpose */}
          <section className="space-y-4">
            <h2>2. Itemized Personal Data Collected &amp; Specific Purposes</h2>
            <p>
              In accordance with Section 5 and Section 6 of the DPDP Act, we
              collect only the personal data necessary for the specific purposes
              listed below:
            </p>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="!my-0">
                <thead>
                  <tr>
                    <th>Category of Data</th>
                    <th>Examples</th>
                    <th>Specific Purpose</th>
                    <th>Basis</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Account &amp; identity data</td>
                    <td>
                      Name, email address, phone number, firm/company name,
                      hashed password
                    </td>
                    <td>
                      Account creation, authentication, workspace management,
                      and service notifications
                    </td>
                    <td>Consent / Contract necessity</td>
                  </tr>
                  <tr>
                    <td>GST &amp; reconciliation data (Cloud)</td>
                    <td>
                      GSTIN, GSTR-2B/1/3B JSONs, purchase registers, supplier
                      names, contact details for follow-ups
                    </td>
                    <td>
                      Automated GSTR-2B matching, ITC discrepancy reports, and
                      user-initiated vendor reminders
                    </td>
                    <td>User instruction (Processor) / Authorized GSP OTP</td>
                  </tr>
                  <tr>
                    <td>Free offline &amp; browser utilities</td>
                    <td>
                      Uploaded Excel/CSV/JSON in Offline Recon; drafts in
                      Invoice Generator / calculators
                    </td>
                    <td>
                      Stateless in-memory reconciliation or client-side
                      calculation only (zero DB storage)
                    </td>
                    <td>Explicit action by user</td>
                  </tr>
                  <tr>
                    <td>Billing &amp; payment records</td>
                    <td>
                      Order ID, GST billing details, credit ledger history
                      (card/UPI handled by Razorpay)
                    </td>
                    <td>
                      Credit/subscription fulfillment, GST tax invoicing, and
                      statutory accounting
                    </td>
                    <td>Legal obligation &amp; contract</td>
                  </tr>
                  <tr>
                    <td>Consultation &amp; support enquiries</td>
                    <td>
                      Name, email, phone, service category, message submitted
                      via contact/service forms
                    </td>
                    <td>
                      Responding to consultation requests and customer support
                      tickets
                    </td>
                    <td>Voluntary consent</td>
                  </tr>
                  <tr>
                    <td>Technical telemetry &amp; cookies</td>
                    <td>
                      IP address (truncated/processed per vendor settings),
                      device/browser type, pages visited
                    </td>
                    <td>
                      Security, uptime monitoring, analytics (Google Analytics),
                      and ad delivery (if consented)
                    </td>
                    <td>
                      Consent (for non-essential/ads) &amp; legitimate security
                      use
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Consent & Withdrawal */}
          <section className="space-y-3">
            <h2>3. Consent &amp; How to Withdraw Consent</h2>
            <p>
              Where processing is based on your consent (for example, account
              registration, marketing communications, consultation enquiries, or
              non-essential advertising cookies), you provide free, specific,
              informed, unconditional, and unambiguous consent through an
              affirmative action.
            </p>
            <ul>
              <li>
                <strong>Cookie &amp; Ad Preferences:</strong> You may decline or
                change advertising cookie preferences at any time via our cookie
                banner or through{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Ads Settings
                </a>{" "}
                and{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.aboutads.info/choices
                </a>
                .
              </li>
              <li>
                <strong>Email / WhatsApp Preferences:</strong> You may opt out
                of promotional communications using the unsubscribe link or by
                writing to us.
              </li>
              <li>
                <strong>Account &amp; Workspace Consent Withdrawal:</strong> You
                may withdraw consent for processing your account data by writing
                to{" "}
                <a href="mailto:contact@taxsolver.in">contact@taxsolver.in</a>{" "}
                with your registered email. Withdrawal is as straightforward as
                giving consent, and does not affect the lawfulness of processing
                performed before withdrawal. Withdrawing essential consent may
                prevent us from continuing to provide your cloud workspace.
              </li>
            </ul>
          </section>

          {/* 4. Data Retention & Erasure */}
          <section className="space-y-3">
            <h2>4. Data Retention &amp; Erasure Policy</h2>
            <p>
              Under Section 8(7) of the DPDP Act, we retain personal data only
              for as long as it is necessary to fulfill the stated purpose or as
              required by applicable Indian law:
            </p>
            <ul>
              <li>
                <strong>Free Offline Reconciliation Tool:</strong> Uploaded
                files are processed statelessly in volatile server memory and
                discarded immediately after generating your downloadable report.
              </li>
              <li>
                <strong>
                  Browser-Only Calculators &amp; Invoice Generator:
                </strong>{" "}
                Stored only in your browser&apos;s local storage until you clear
                it.
              </li>
              <li>
                <strong>
                  Cloud Workspace Account &amp; Reconciliation History:
                </strong>{" "}
                Retained while your account remains active and deleted or
                anonymized within <strong>30 days</strong> of a verified
                deletion/erasure request (unless longer retention is required by
                law).
              </li>
              <li>
                <strong>Billing, Tax Invoices &amp; Audit Logs:</strong>{" "}
                Retained for up to <strong>8 years</strong> or as mandated under
                the CGST Act, 2017, Income Tax Act, 1961, and applicable
                record-keeping laws.
              </li>
              <li>
                <strong>GSP Session OTP Tokens:</strong> Automatically expire
                and are revoked according to GSTN/GSP session policies.
              </li>
            </ul>
          </section>

          {/* 5. Data Sharing & Cross-Border */}
          <section className="space-y-3">
            <h2>5. Data Processors, Sharing &amp; Cross-Border Transfers</h2>
            <p>
              We do <strong>not</strong> sell, rent, or trade your personal data
              or uploaded purchase registers to data brokers or marketers. We
              engage vetted Data Processors strictly under contractual
              confidentiality and security obligations:
            </p>
            <ul>
              <li>
                <strong>Licensed GSPs (Sandbox.co.in / MasterGST):</strong> Used
                strictly to execute user-authorized GST portal OTP handshakes
                and fetch GSTR-2B/1/3B data.
              </li>
              <li>
                <strong>Payment Gateway (Razorpay):</strong> Processes prepaid
                credit and subscription payments securely. TaxSolver does not
                store raw card numbers or UPI PINs.
              </li>
              <li>
                <strong>Cloud Infrastructure &amp; Email Delivery:</strong> Used
                to host the application, encrypted databases, and transactional
                emails.
              </li>
              <li>
                <strong>
                  Analytics &amp; Advertising (Google Analytics / Google
                  AdSense):
                </strong>{" "}
                Third-party vendors including Google may use cookies to serve
                ads based on prior visits when permitted by your cookie
                preferences.
              </li>
              <li>
                <strong>Legal &amp; Regulatory Disclosures:</strong> Disclosed
                only when mandated by applicable law, court order, or valid
                governmental direction.
              </li>
            </ul>
            <p>
              Any transfer of personal data outside India (for example, by
              global cloud or analytics providers) is conducted in compliance
              with <strong>Section 16 of the DPDP Act, 2023</strong> and
              applicable Government of India restrictions.
            </p>
          </section>

          {/* 6. Security Safeguards & Breach Notification */}
          <section className="space-y-3">
            <h2>6. Security Safeguards &amp; Personal Data Breach Notice</h2>
            <p>
              In accordance with Section 8(5) and Section 8(6) of the DPDP Act,
              we maintain reasonable technical and organizational safeguards:
            </p>
            <ul>
              <li>
                <strong>Encryption:</strong> TLS 1.2+ (HTTPS) in transit and
                AES-256 encryption at rest for sensitive tokens and credentials.
              </li>
              <li>
                <strong>Access Control &amp; Isolation:</strong> Multi-tenant
                workspace isolation, role-based access controls, and
                authenticated API guards.
              </li>
              <li>
                <strong>Breach Notification:</strong> In the unlikely event of a
                personal data breach affecting your data, we will take immediate
                containment measures and notify both the{" "}
                <strong>Data Protection Board of India (DPBI)</strong> and each
                affected Data Principal in the manner and timeframe prescribed
                by law.
              </li>
            </ul>
          </section>

          {/* 7. Children's Personal Data */}
          <section className="space-y-3">
            <h2>7. Children&apos;s Personal Data</h2>
            <p>
              TaxSolver is a B2B and professional tax compliance platform
              intended solely for individuals aged{" "}
              <strong>18 years and above</strong>. We do not knowingly collect,
              track, or target personal data of children under Section 9 of the
              DPDP Act. If you believe a minor has submitted personal data to
              us, contact{" "}
              <a href="mailto:contact@taxsolver.in">contact@taxsolver.in</a> for
              prompt deletion.
            </p>
          </section>

          {/* 8. Your Rights as a Data Principal */}
          <section className="space-y-3">
            <h2>8. Your Rights as a Data Principal (Sections 11–14)</h2>
            <p>
              Under the DPDP Act, 2023, you have the following rights regarding
              your personal data:
            </p>
            <div className="grid sm:grid-cols-2 gap-3 not-prose pt-2">
              {[
                {
                  title: "Right to access & download (Sec 11)",
                  desc: "Request a summary of personal data processed, processing activities, and a machine-readable export of your account and workspace records.",
                },
                {
                  title: "Right to correction & erasure (Sec 12)",
                  desc: "Request correction, completion, or updating of inaccurate data, and erasure of personal data no longer needed for the stated purpose.",
                },
                {
                  title: "Right to withdraw consent (Sec 6)",
                  desc: "Withdraw your consent at any time for consent-based processing, marketing emails, or non-essential cookies.",
                },
                {
                  title: "Right to grievance redressal (Sec 13)",
                  desc: "Submit a privacy complaint to our Grievance Officer and escalate to the Data Protection Board of India (DPBI) if unresolved.",
                },
                {
                  title: "Right to nominate (Sec 14)",
                  desc: "Nominate another individual to exercise your DPDP Act rights in the event of your death or incapacity.",
                },
                {
                  title: "How to exercise these rights",
                  desc: "Email contact@taxsolver.in from your registered address with your request type. We verify identity before acting on any request.",
                },
              ].map((right) => (
                <div
                  key={right.title}
                  className="p-4 rounded-xl border border-border bg-card shadow-[var(--shadow-xs)]"
                >
                  <p className="text-sm font-medium text-foreground">
                    {right.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                    {right.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 9. Grievance Officer */}
          <section className="space-y-4">
            <h2>9. Grievance Officer &amp; Contact Information</h2>
            <p>
              To exercise your rights, withdraw consent, submit a nomination, or
              raise a grievance under the DPDP Act, 2023, contact our designated
              Grievance Officer:
            </p>
            <div className="not-prose rounded-2xl border border-brand-border bg-card p-6 space-y-4 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-xs font-medium text-brand">
                <FileCheck2 className="h-4 w-4 stroke-[1.5]" />
                <span>Designated Grievance Officer</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <p className="font-medium text-foreground">
                    Abhishek Madoliya
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Grievance Officer &amp; Privacy Contact, TaxSolver
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-text-secondary pt-1">
                    <MapPin className="h-3.5 w-3.5 stroke-[1.5] text-brand shrink-0" />
                    <span>Badarpur, New Delhi 110044, India</span>
                  </p>
                </div>
                <div className="space-y-2 text-xs">
                  <p className="flex items-center gap-2 text-foreground">
                    <Mail className="h-3.5 w-3.5 stroke-[1.5] text-brand shrink-0" />
                    <a
                      href="mailto:contact@taxsolver.in"
                      className="font-mono hover:text-brand underline underline-offset-4"
                    >
                      contact@taxsolver.in
                    </a>
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 stroke-[1.5] text-brand shrink-0" />
                    <span>
                      Acknowledgement within 48 hours; resolution within 30 days
                      (or earlier as prescribed under DPDP Rules)
                    </span>
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground pt-3 border-t border-border">
                General support:{" "}
                <a
                  href="mailto:contact@taxsolver.in"
                  className="text-foreground hover:text-brand underline underline-offset-4"
                >
                  contact@taxsolver.in
                </a>{" "}
                &middot; Contact page:{" "}
                <Link
                  href="/contact-us"
                  className="text-foreground hover:text-brand underline underline-offset-4"
                >
                  taxsolver.in/contact-us
                </Link>
              </p>
            </div>
            <p>
              We may revise this Privacy Policy to reflect regulatory updates or
              product changes. Material changes will be posted on this page with
              an updated date, and where required, notified to registered users.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
