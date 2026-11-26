import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | TaxSolver",
  description: "Privacy policy for TaxSolver GST Reconciliation Software. Learn how we handle, process, and protect your GST data.",
  alternates: {
    canonical: "https://taxsolver.in/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | TaxSolver",
    description: "Privacy policy for TaxSolver GST Reconciliation Software. Learn how we handle, process, and protect your GST data.",
    type: "website",
    url: "https://taxsolver.in/privacy-policy",
    images: ["/og-image.jpg"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200">
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-20 w-full">
        <div className="mb-8">
          <Link href="/" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider">
            &larr; Back to Home
          </Link>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-black font-sans tracking-tight mb-6">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground mb-10">Last Updated: November 26, 2026</p>

        <article className="prose prose-sm md:prose-base dark:prose-invert prose-headings:font-sans prose-headings:font-bold prose-a:text-primary max-w-none">
          <p>
            Welcome to TaxSolver (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We respect your privacy and are committed to protecting your personal and financial data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit <strong>taxsolver.in</strong> or use our GST reconciliation software, compliance guides, and free utilities.
          </p>

          <h2>1. Information We Collect</h2>
          <ul>
            <li><strong>Account Information:</strong> When you register for our 14-day free trial or subscribe to our services, we collect your name, email address, phone number, and firm/company details.</li>
            <li><strong>GST Data (for Cloud Software Users):</strong> If you connect our software to the GST portal via licensed GST Suvidha Providers (Sandbox.co.in / MasterGST), we access your GSTR-2B, GSTR-1, GSTR-3B, and purchase register data strictly for reconciliation and return preparation purposes.</li>
            <li><strong>Free Reconciliation &amp; Client-Side Calculators:</strong> In our free reconciliation utility, uploaded spreadsheets and GSTR-2B JSON/Excel files are transmitted over encrypted HTTPS/TLS channels, matched statelessly in volatile server memory solely to generate your report, and immediately discarded without database storage. Our GST Invoice Generator, ITC Calculator, Late Fee Calculator, and Due Date Calendar run in your browser, with invoice drafts stored only in local browser storage.</li>
            <li><strong>Usage Data, Analytics &amp; Cookies:</strong> We collect standard technical telemetry such as browser type, device information, pages visited, and aggregate traffic metrics through Google Analytics to maintain reliability and improve site performance.</li>
          </ul>

          <h2>2. Google AdSense, Advertising Cookies &amp; Opt-Out Choices</h2>
          <p>
            To keep our educational GST guides, statutory calendars, and free reconciliation tools accessible at zero cost, TaxSolver displays advertisements served by <strong>Google AdSense</strong> and Google-certified third-party advertising partners:
          </p>
          <ul>
            <li><strong>Third-Party Vendors &amp; Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to <strong>taxsolver.in</strong> or other websites on the internet.</li>
            <li><strong>Personalized Advertising:</strong> Google&apos;s use of advertising cookies (such as the DoubleClick / NID / IDE cookies) enables Google and its partners to serve ads to users based on their visit to TaxSolver and other sites across the web.</li>
            <li><strong>How to Opt Out:</strong> You may opt out of personalized advertising at any time by visiting{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>,{" "}
              by choosing <em>Decline</em> in our cookie preference banner (which signals non-personalized ad delivery), or by visiting{" "}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info/choices</a>{" "}
              to opt out of third-party vendor cookies for personalized advertising.
            </li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>We use the collected information for the following purposes:</p>
          <ul>
            <li>To operate, maintain, and improve our GST reconciliation workflows and statutory compliance calculators.</li>
            <li>To manage your subscription, billing (via Razorpay), and customer support requests.</li>
            <li>To send account, reconciliation, and important GST compliance notifications.</li>
            <li>To comply with applicable Indian tax and data-protection obligations and prevent fraudulent or abusive traffic.</li>
          </ul>

          <h2>4. Data Sharing and Disclosure</h2>
          <p>We do not sell, rent, or trade your uploaded purchase registers or accounting data to marketers or data brokers. We share information only in these limited cases:</p>
          <ul>
            <li><strong>Authorized Infrastructure Partners:</strong> We share required API payloads with licensed GST Suvidha Providers (GSPs) strictly to establish user-authorized GSTN connections, and with payment/analytics/ad providers governed by their respective privacy policies.</li>
            <li><strong>Legal Requirements:</strong> We may disclose information when required by law, court order, or valid governmental/regulatory request.</li>
          </ul>

          <h2>5. Data Security</h2>
          <p>
            We implement strong technical safeguards to protect your data. All traffic is encrypted in transit using TLS 1.2+ (HTTPS), and stored cloud account tokens and workspace records are encrypted at rest using AES-256 encryption on secure cloud infrastructure.
          </p>

          <h2>6. Your Rights</h2>
          <p>Under applicable Indian data protection law (including the Digital Personal Data Protection Act, 2023) and other regional privacy rules, you may:</p>
          <ul>
            <li>Request access, correction, or deletion of personal account information we hold about you.</li>
            <li>Opt out of marketing emails or personalized advertising cookies at any time.</li>
            <li>Request an export of your workspace records or account closure.</li>
          </ul>

          <h2>7. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy periodically to reflect regulatory changes or platform updates. Material revisions will be posted on this page with an updated &quot;Last Updated&quot; date.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, cookie usage, or data handling, contact us at{" "}
            <Link href="/contact-us">taxsolver.in/contact-us</Link> or via email:
            <br />
            <strong>Privacy Inquiries:</strong> privacy@taxsolver.in
            <br />
            <strong>Support Desk:</strong> support@taxsolver.in
          </p>
        </article>
      </main>
    </div>
  );
}
