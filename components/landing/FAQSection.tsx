import { HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is GSTR-2B?",
    answer:
      "GSTR-2B is an auto-drafted ITC (Input Tax Credit) statement generated for every registered person based on the information furnished by their suppliers in GSTR-1, GSTR-5, or GSTR-6. It indicates whether the ITC is available or not available for a specific month.",
  },
  {
    question: "How to reconcile GSTR-2B with purchase register?",
    answer:
      "To reconcile GSTR-2B with your purchase register, you need to match each invoice's GSTIN, invoice number, date, and tax amounts. TaxSolver automates this by directly fetching GSTR-2B from the GST portal and comparing it against your ERP data (like Tally or Zoho) using structured matching rules, eliminating manual VLOOKUPs.",
  },
  {
    question: "What happens if ITC in 3B exceeds 2B?",
    answer:
      "If the Input Tax Credit claimed in GSTR-3B exceeds the eligible ITC available in GSTR-2B by more than the allowed margin, the GST portal will automatically issue a DRC-01C notice. You must reply within 7 days and either explain the difference or pay the excess ITC along with Section 50 interest.",
  },
  {
    question: "How does the connection to the GST portal work, and is it secure?",
    answer:
      "We integrate through government-certified GST Suvidha Providers (GSPs) including Sandbox.co.in. The connection uses standard two-factor OTP authentication. Access tokens generated from the OTP handshake are AES-256-GCM encrypted and automatically expire in compliance with GSTN security mandates.",
  },
  {
    question: "Which accounting ERP formats are supported for the Purchase Register upload?",
    answer:
      "Our parser handles Excel (.xlsx, .xls) and CSV files. It automatically maps over 30 common accounting column header configurations, including standard exports from Tally Prime, Zoho Books, Busy, SAP, and QuickBooks.",
  },
  {
    question: "What is the accuracy rate of the matching algorithm?",
    answer:
      "Primary reconciliation matching is deterministic (GSTIN + Invoice Number + Financial Period). For records with typos or delimiter variations, the engine falls back to fuzzy string matching on normalized keys and highlights those matches for human review.",
  },
  {
    question: "How does the system handle invoices filed by suppliers in subsequent months?",
    answer:
      "The reconciliation worker queries historical GSTR-2B data. If a supplier files an invoice late, the system flags it as Matched (Cross-Period) and suggests adjustments to prevent double-claiming.",
  },
  {
    question: "How does the GSTR-3B Table 4 pre-fill work?",
    answer:
      "After you approve a reconciliation job, the system compiles figures into the structure required for GSTR-3B Table 4 (Eligible ITC, Ineligible ITC, ITC Reversals) so you can review totals before filing.",
  },
  {
    question: "Can TaxSolver handle more than 10,000 invoices at once?",
    answer:
      "Yes. TaxSolver processes large purchase registers in the background, handling 100,000+ invoice rows without slowing down your browser.",
  },
  {
    question: "How do I follow up with suppliers who have not filed?",
    answer:
      "TaxSolver includes a follow-up module that groups missing invoices by supplier GSTIN and drafts WhatsApp messages or emails reminding vendors to file their returns.",
  },
  {
    question: "Is there a pay-as-you-use option?",
    answer:
      "Yes. You can purchase prepaid reconciliation credits (1 credit = ₹1) and pay only when you run a reconciliation, with no monthly subscription lock-in.",
  },
  {
    question: "Do I need to install any software on my computer?",
    answer:
      "No. TaxSolver is a cloud-based web platform accessible from any modern browser on Windows, macOS, Linux, tablet, or mobile.",
  },
];

export default function FAQSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-20 border-b border-border bg-surface-subtle transition-colors duration-150"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            Compliance reference
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-foreground tracking-[-0.02em]">
            Frequently asked technical questions
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
            Answers about GSP integrations, data security, matching rules, and
            billing.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="p-5 sm:p-6 border border-border bg-card rounded-xl flex gap-4 hover:border-border-strong transition-colors duration-150"
            >
              <HelpCircle className="h-4 w-4 text-muted-foreground shrink-0 mt-1 stroke-[1.5]" />
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-[15px] font-medium text-foreground leading-snug">
                  {faq.question}
                </h3>
                <p className="text-[13px] sm:text-sm text-text-secondary leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
