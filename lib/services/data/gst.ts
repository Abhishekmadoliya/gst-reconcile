import type { ServiceItem } from "../types";

export const GST_SERVICES: ServiceItem[] = [
  {
    slug: "registration",
    category: "gst",
    title: "GST Registration Services",
    shortTitle: "GST Registration",
    priority: 1,
    icon: "FileCheck2",
    tagline:
      "Get assistance with GST registration, document preparation, and GST REG-01 application filing.",
    metaTitle: "GST Registration Services Online in India | TaxSolver",
    metaDescription:
      "Get expert assistance with GST registration in India. Complete document checklist, HSN/SAC selection, GST REG-01 filing, and clarification handling.",
    keywords: [
      "GST registration",
      "GST registration services",
      "apply for GSTIN online",
      "GST REG-01 filing",
      "GST registration documents required",
    ],
    overview: {
      heading: "What is GST Registration?",
      paragraphs: [
        "GST (Goods and Services Tax) Registration is the statutory process of obtaining a unique 15-digit Goods and Services Tax Identification Number (GSTIN) from the tax authorities. Once registered, a business is legally authorised to collect GST from customers and claim Input Tax Credit (ITC) on eligible business purchases.",
        "Registration is conducted online through the GST Common Portal using Form GST REG-01, followed by Aadhaar authentication or physical verification where applicable.",
      ],
      highlights: [
        "Unique 15-digit PAN-based GSTIN for interstate and intrastate trade",
        "Enables legal collection of GST and passing on of Input Tax Credit",
        "Mandatory prerequisite for selling on most e-commerce marketplaces",
        "Improves business credibility with corporate buyers and vendors",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs GST Registration?",
      intro:
        "GST registration may be mandatory based on your annual turnover, business model, or state of operation, or opted for voluntarily to claim ITC.",
      items: [
        "Businesses supplying goods with aggregate annual turnover above ₹40 lakh (₹20 lakh in specified special category states, subject to CBIC notifications).",
        "Service providers with aggregate annual turnover exceeding ₹20 lakh (₹10 lakh in specified special category states).",
        "Interstate suppliers of goods and certain notified services, regardless of turnover.",
        "E-commerce sellers and operators required to collect TCS under the GST Act.",
        "Casual taxable persons, non-resident taxable persons, and businesses liable under Reverse Charge Mechanism (RCM).",
        "New businesses or startups opting for voluntary registration to claim ITC on capital goods and expenses.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro:
        "Before submitting Form GST REG-01, applicants should confirm the following statutory prerequisites:",
      items: [
        "A valid PAN card for the business entity or proprietor (except non-resident taxable persons).",
        "An active Indian mobile number and email address for OTP verification.",
        "A clearly defined principal place of business within the state of registration with valid proof of ownership, lease, or consent.",
        "Accurate HSN (for goods) or SAC (for services) codes describing the core business activities.",
        "Aadhaar authentication readiness for the proprietor, partners, or authorised signatory to avoid avoidable physical verification delays.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro:
        "Exact documentation depends on your constitution of business. Below is the standard checklist:",
      groups: [
        {
          label: "Proprietorship / Individual",
          items: [
            "PAN Card and Aadhaar Card of the proprietor",
            "Passport-size photograph",
            "Bank account details (cancelled cheque, bank statement, or passbook first page)",
            "Proof of principal place of business (electricity bill/property tax receipt + rent agreement/NOC if rented)",
          ],
        },
        {
          label: "Partnership / LLP / Company",
          items: [
            "PAN Card of the firm, LLP, or company",
            "Certificate of Incorporation / LLP Agreement / Partnership Deed",
            "PAN, Aadhaar, and photograph of all partners or directors",
            "Authorisation letter or Board Resolution appointing the primary authorised signatory",
            "Registered office address proof (utility bill + rent agreement/NOC if applicable)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step registration process",
      intro:
        "Our guided workflow takes you from document verification to GSTIN allotment:",
      steps: [
        {
          title: "Consultation & Applicability Check",
          description:
            "We review your business model, turnover, and state rules to determine whether Regular, Composition, or voluntary registration fits best.",
        },
        {
          title: "Document Collection & Review",
          description:
            "Share soft copies of your KYC, entity, and premises documents. We verify legibility, address consistency, and name alignment to prevent rejections.",
        },
        {
          title: "Application Preparation (GST REG-01)",
          description:
            "We prepare Part A (TRN generation) and Part B of Form GST REG-01 with the correct HSN/SAC codes and jurisdiction details.",
        },
        {
          title: "Aadhaar Authentication & ARN",
          description:
            "Complete the OTP-based Aadhaar authentication link sent by the GST portal to receive your Application Reference Number (ARN).",
        },
        {
          title: "Clarification Handling & GSTIN Allotment",
          description:
            "If the officer issues a query (Form GST REG-03), we help draft the reply. Upon approval, your GSTIN and REG-06 certificate are issued.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on entity type & number of states",
      governmentFeeNote:
        "₹0 government fee — GST registration on the official portal carries no statutory filing fee.",
      expectedTimeline:
        "Typically 3–7 working days after Aadhaar authentication when no clarification notice is issued (up to 30 days if physical verification is required).",
      disclaimer:
        "Confirm final professional fee and current jurisdiction timelines during consultation. Timelines depend on GST department verification.",
    },
    faqs: [
      {
        question: "Is there any government fee for GST registration?",
        answer:
          "No. The GST Common Portal does not charge a government fee for applying for a new GSTIN. Professional fees apply only for consultation, document verification, and application filing assistance.",
      },
      {
        question: "Can I register for GST using a residential address?",
        answer:
          "Yes, a residential address can generally be used as a principal place of business if supported by a recent utility bill and a signed No Objection Certificate (NOC) or rent agreement from the property owner.",
      },
      {
        question: "Is bank account proof mandatory at the time of application?",
        answer:
          "Under GST rules, bank account details can be furnished within 30 days of GSTIN grant or before filing the first GSTR-1/IFF, whichever is earlier. However, keeping it ready helps streamline onboarding.",
      },
      {
        question: "What happens if the GST officer raises a query (REG-03)?",
        answer:
          "If clarification is requested via Form GST REG-03, a reply must be filed in Form GST REG-04 within 7 working days. We help prepare supporting documents and respond promptly.",
      },
    ],
    related: [
      "gst/return-filing",
      "gst/notice-reply",
      "business-registration/udyam",
      "licences/pan",
    ],
  },
  {
    slug: "return-filing",
    category: "gst",
    title: "GST Return Filing Services",
    shortTitle: "GST Return Filing",
    priority: 2,
    icon: "FileText",
    tagline:
      "Accurate, reconciliation-backed GSTR-1, GSTR-3B, and annual GST return filing to protect your ITC and avoid late fees.",
    metaTitle: "GST Return Filing Services - GSTR-1, GSTR-3B & Annual Returns | TaxSolver",
    metaDescription:
      "Reliable GST return filing services for Indian businesses. Reconcile purchase registers with GSTR-2B before filing GSTR-1, GSTR-3B, CMP-08, and GSTR-9.",
    keywords: [
      "GST return filing",
      "GSTR-1 filing service",
      "GSTR-3B filing service",
      "QRMP return filing",
      "GSTR-9 annual return",
    ],
    overview: {
      heading: "What is GST Return Filing?",
      paragraphs: [
        "Every registered taxpayer under GST is required to periodically report outward supplies (sales), inward supplies (purchases), Input Tax Credit (ITC) claimed, and tax liability paid using prescribed GST return forms.",
        "Regular taxpayers typically file GSTR-1 and GSTR-3B monthly (or quarterly under the QRMP scheme), while Composition dealers file CMP-08 quarterly and GSTR-4 annually. Annual reconciliation is reported in GSTR-9 and GSTR-9C where applicable.",
      ],
      highlights: [
        "Purchase register matched against GSTR-2B before claiming ITC",
        "Timely filing to avoid late fees and 18% p.a. Section 50 interest",
        "Support for Regular (Monthly/QRMP) and Composition schemes",
        "Nil return filing support to keep your GSTIN active and compliant",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs GST Return Filing?",
      intro:
        "All active GSTIN holders must file returns for every tax period — even if there were zero sales or purchases during the month.",
      items: [
        "Proprietorships, Partnership Firms, LLPs, and Private Limited Companies holding a regular GSTIN.",
        "Small taxpayers opted into the QRMP scheme (turnover up to ₹5 crore).",
        "Composition scheme dealers filing quarterly CMP-08 and annual GSTR-4.",
        "E-commerce sellers and service exporters reporting zero-rated supplies.",
        "Businesses with inactive periods needing timely Nil returns to prevent cancellation or late fees.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro:
        "To ensure accurate filings that withstand automated scrutiny notices (like DRC-01C and ASMT-10), keep the following ready:",
      items: [
        "Active GSTIN login credentials (and DSC where mandatory for companies/LLPs).",
        "Complete sales register including B2B invoices, B2C summaries, credit/debit notes, and HSN summary.",
        "Purchase register exported from Tally, Zoho Books, Busy, Marg, SAP, or Excel.",
        "Electronic cash/credit ledger balances and prior-period return acknowledgements.",
        "Details of reverse charge (RCM) liabilities and any ineligible ITC under Section 17(5).",
      ],
    },
    documents: {
      heading: "Documents required",
      intro:
        "Share the following data before the monthly or quarterly cutoff date:",
      groups: [
        {
          label: "Outward Supplies (Sales)",
          items: [
            "Sales invoices (B2B and B2C) with GSTIN, HSN/SAC, taxable value, and tax rates",
            "Credit notes, debit notes, and export/SEZ shipping bill details (if applicable)",
            "Advance receipt and adjustment details",
          ],
        },
        {
          label: "Inward Supplies (Purchases & Tax)",
          items: [
            "Purchase register / vendor bills for GSTR-2B reconciliation",
            "Details of imports (Bill of Entry) and RCM expenses",
            "Bank statement summary for payment reconciliation (where needed)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step filing process",
      intro:
        "Our filing workflow integrates directly with TaxSolver's GSTR-2B reconciliation engine:",
      steps: [
        {
          title: "Data Collection & Validation",
          description:
            "We collect your sales and purchase registers and check invoice formatting, GSTIN validity, and HSN/SAC codes.",
        },
        {
          title: "GSTR-1 Preparation & Filing",
          description:
            "Outward supply details are uploaded, reviewed with you, and filed on the portal so your customers receive ITC on time.",
        },
        {
          title: "GSTR-2B Reconciliation",
          description:
            "Your purchase register is reconciled against auto-drafted GSTR-2B to identify matched, mismatched, and missing vendor invoices.",
        },
        {
          title: "GSTR-3B Summary & Tax Liability",
          description:
            "We prepare the GSTR-3B summary, compute eligible ITC and net cash payable, and share it for your confirmation.",
        },
        {
          title: "Challan Payment & Return Submission",
          description:
            "Once approved and any tax challan is paid, we file GSTR-3B and share the acknowledgement copies.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom monthly/quarterly retainer based on invoice volume",
      governmentFeeNote:
        "No filing fee for timely returns. Late fees and Section 50 interest apply only if statutory due dates are missed.",
      expectedTimeline:
        "Returns are prepared within 2–3 working days of receiving complete data and filed before the applicable GST due dates (11th/13th for GSTR-1/IFF and 20th/22nd/24th for GSTR-3B).",
      disclaimer:
        "Verify exact retainer pricing based on monthly invoice count, GSTINs, and reconciliation complexity.",
    },
    faqs: [
      {
        question: "Do I need to file a GST return if I have no sales this month?",
        answer:
          "Yes. Even with zero sales and purchases, registered taxpayers must file a Nil GSTR-1 and Nil GSTR-3B to avoid late fees and potential GSTIN suspension.",
      },
      {
        question: "Why is GSTR-2B reconciliation important before filing GSTR-3B?",
        answer:
          "Claiming more ITC in GSTR-3B than what appears in GSTR-2B can trigger automated Form DRC-01C notices under Rule 88D along with interest liabilities.",
      },
      {
        question: "What is the difference between Monthly and QRMP filing?",
        answer:
          "Under QRMP (Quarterly Return Monthly Payment), eligible taxpayers with turnover up to ₹5 crore file GSTR-1 and GSTR-3B quarterly while paying tax monthly via PMT-06.",
      },
      {
        question: "Can TaxSolver help file pending/overdue GST returns?",
        answer:
          "Yes. We help calculate applicable late fees and interest, reconcile past periods, and file pending returns sequentially.",
      },
    ],
    related: [
      "gst/registration",
      "gst/refund",
      "gst/notice-reply",
      "accounting/bookkeeping",
    ],
  },
  {
    slug: "refund",
    category: "gst",
    title: "GST Refund Services",
    shortTitle: "GST Refund",
    priority: 4,
    icon: "RotateCcw",
    tagline:
      "Structured documentation and Form GST RFD-01 filing assistance to recover excess cash ledger balances and accumulated ITC.",
    metaTitle: "GST Refund Services - Form RFD-01 Filing Assistance | TaxSolver",
    metaDescription:
      "Get expert help with GST refund applications in Form GST RFD-01 for exports, inverted duty structure, excess cash ledger balance, and deemed exports.",
    keywords: [
      "GST refund service",
      "GST RFD-01 filing",
      "export GST refund",
      "inverted duty structure refund",
      "excess GST cash ledger refund",
    ],
    overview: {
      heading: "What is a GST Refund?",
      paragraphs: [
        "When a business pays excess GST, exports goods/services without payment of tax under LUT, or accumulates unutilised Input Tax Credit due to an inverted duty structure (higher tax on inputs than outputs), it can claim a refund from the GST department.",
        "Refund claims are submitted online via Form GST RFD-01 accompanied by prescribed statements, reconciliations, and supporting documentary proof within statutory time limits (generally 2 years from the relevant date).",
      ],
      highlights: [
        "Covers exports (with or without LUT), SEZ supplies, and inverted duty claims",
        "Assistance with excess electronic cash ledger balance refunds",
        "Invoice-level reconciliation with GSTR-1, GSTR-2B, and GSTR-3B",
        "End-to-end handling of deficiency memos (RFD-03) and clarifications",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs GST Refund Services?",
      intro:
        "Refund applications are commonly required by businesses with blocked working capital in the GST system:",
      items: [
        "Exporters of goods or services supplying under a Letter of Undertaking (LUT) without paying IGST.",
        "Exporters seeking IGST refund on zero-rated supplies made with payment of tax.",
        "Manufacturers and traders facing an inverted duty structure where input GST rates exceed output GST rates.",
        "Suppliers to Special Economic Zone (SEZ) units or developers.",
        "Taxpayers with excess balance in the Electronic Cash Ledger or tax paid wrongly under the wrong head.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro:
        "To prevent deficiency memos or rejection, refund claims must satisfy key conditions:",
      items: [
        "Claim must be filed within the prescribed limitation period (generally 2 years from the relevant date under Section 54).",
        "All applicable GSTR-1 and GSTR-3B returns for the relevant period must be filed.",
        "ITC claimed for refund must match eligible invoices reflected in GSTR-2B.",
        "For service exports, payment must be received in convertible foreign exchange (or permitted INR) supported by FIRC/e-BRC.",
        "No pending tax demands blocking refund sanction under Section 54(10).",
      ],
    },
    documents: {
      heading: "Documents required",
      intro:
        "Documentation varies by refund category. Typical requirements include:",
      groups: [
        {
          label: "Core Compliance Records",
          items: [
            "Copies of filed GSTR-1, GSTR-3B, and GSTR-2B statements for the refund period",
            "Reconciliation statement matching books, GSTR-2B, and refund claim",
            "LUT copy (for zero-rated supplies without payment of tax)",
            "Bank account details and cancelled cheque for refund credit",
          ],
        },
        {
          label: "Category-Specific Proofs",
          items: [
            "Export invoices, shipping bills / EGM (goods), or FIRC / BRC (services)",
            "CA certificate / undertaking of unjust enrichment where applicable",
            "Annexure-B / statement of invoices uploaded in Form RFD-01",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step refund process",
      intro:
        "We prepare watertight refund dossiers to minimise back-and-forth with the department:",
      steps: [
        {
          title: "Eligibility & Amount Verification",
          description:
            "We review your ledger balances, export realizations, or inverted duty formula to compute the accurate refundable amount.",
        },
        {
          title: "GSTR-2B & Books Reconciliation",
          description:
            "Every invoice included in the refund statement is cross-checked against GSTR-2B and GSTR-1 to catch mismatches early.",
        },
        {
          title: "Form GST RFD-01 Filing",
          description:
            "We prepare the required statements (e.g., Statement 1A/2/3/5), upload supporting PDFs, and file Form RFD-01.",
        },
        {
          title: "Deficiency Memo / Query Handling",
          description:
            "If the officer issues RFD-03 (deficiency memo) or RFD-08 (show cause notice), we assist with the required documentation and reply.",
        },
        {
          title: "Sanction Order & Bank Credit",
          description:
            "We track the application through RFD-06 (refund sanction order) and RFD-05 (payment order) until credit reflects in your bank account.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on refund category and claim volume",
      governmentFeeNote: "₹0 government fee for filing Form GST RFD-01.",
      expectedTimeline:
        "Filing preparation typically takes 5–7 working days after complete data receipt. Statutory processing by the GST department is generally 60 days from the date of complete application (RFD-02 acknowledgement).",
      disclaimer:
        "Confirm applicable professional fees during consultation. Final refund sanction timeline depends on department scrutiny.",
    },
    faqs: [
      {
        question: "What is the time limit to file a GST refund?",
        answer:
          "Under Section 54 of the CGST Act, a GST refund application is generally required to be filed within 2 years from the relevant date (which varies by refund type).",
      },
      {
        question: "Can I claim a refund of unutilised ITC if I am a trader?",
        answer:
          "Yes, if the unutilised ITC arises from zero-rated supplies (exports/SEZ) or an inverted duty structure (subject to notified exclusions).",
      },
      {
        question: "Why do GST refund applications get stuck with deficiency memos?",
        answer:
          "Common reasons include mismatched invoice totals between GSTR-1 and RFD-01 statements, missing FIRC/e-BRC, ineligible ITC in GSTR-2B, or incomplete supporting documents.",
      },
      {
        question: "Do you handle provisional refund claims for exports?",
        answer:
          "Yes. For eligible zero-rated supply claims, taxpayers can request provisional refund processing as permitted under Section 54(6) of the CGST Act.",
      },
    ],
    related: [
      "gst/return-filing",
      "gst/notice-reply",
      "licences/iec",
      "accounting/bookkeeping",
    ],
  },
  {
    slug: "notice-reply",
    category: "gst",
    title: "GST Notice Reply Services",
    shortTitle: "GST Notice Reply",
    priority: 3,
    icon: "ShieldAlert",
    tagline:
      "Clear, fact-backed drafting and filing support for DRC-01C, ASMT-10, DRC-01, GSTR-3A, and cancellation notices.",
    metaTitle: "GST Notice Reply Services - DRC-01C, ASMT-10 & DRC-01 | TaxSolver",
    metaDescription:
      "Received a GST notice? Get expert help reconciling mismatches and drafting replies for DRC-01C, ASMT-10, DRC-01, GSTR-3A, and REG-17 notices.",
    keywords: [
      "GST notice reply",
      "DRC-01C notice reply",
      "ASMT-10 reply",
      "DRC-01 show cause notice",
      "GST cancellation notice reply",
    ],
    overview: {
      heading: "What is a GST Notice Reply?",
      paragraphs: [
        "GST authorities issue notices and intimations electronically on the GST portal when automated checks or officer scrutiny detect return discrepancies, ITC mismatches, non-filing, or compliance irregularities.",
        "Responding accurately within the prescribed deadline — supported by reconciliations, invoices, and legal citations — is essential to close proceedings without avoidable tax demands, penalties, or GSTIN cancellation.",
      ],
      highlights: [
        "Covers DRC-01B, DRC-01C, ASMT-10, DRC-01, GSTR-3A, and REG-17",
        "Line-item reconciliation between books, GSTR-1, GSTR-2B, and GSTR-3B",
        "Drafting of formal replies, DRC-03 workings, and annexures",
        "Focused on meeting strict statutory response windows (7 to 30 days)",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs GST Notice Reply Services?",
      intro:
        "You should seek professional review immediately if your GST portal dashboard shows any active notice or intimation:",
      items: [
        "Businesses receiving DRC-01C for excess ITC claimed in GSTR-3B compared to GSTR-2B (Rule 88D).",
        "Taxpayers issued DRC-01B for differences between GSTR-1 and GSTR-3B tax liability (Rule 88C).",
        "Firms facing ASMT-10 scrutiny notices seeking explanation for return discrepancies.",
        "Taxpayers receiving Show Cause Notices (DRC-01) or demand orders.",
        "Registered persons whose GSTIN received a REG-17 notice for proposed cancellation.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro:
        "To prepare an effective, defensible reply, act promptly and keep the following ready:",
      items: [
        "Copy of the notice/intimation downloaded from the GST portal along with its Reference Number and issue date.",
        "Confirmation of the response due date (for example, DRC-01C generally requires a reply within 7 days).",
        "Complete GST returns and purchase/sales registers for the financial year(s) mentioned in the notice.",
        "Any prior correspondence, DRC-03 payment challans, or earlier orders for the same period.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro:
        "Exact annexures depend on the specific section/rule invoked in the notice:",
      groups: [
        {
          label: "Notice & Return Records",
          items: [
            "Notice PDF (ASMT-10 / DRC-01C / DRC-01 / REG-17) and portal screenshot",
            "GSTR-1, GSTR-2B / 2A, GSTR-3B, and GSTR-9 (if filed) for the relevant period",
            "Purchase and sales registers matching the notice period",
          ],
        },
        {
          label: "Supporting Evidence",
          items: [
            "Sample or disputed vendor invoices, e-way bills, and bank payment proofs",
            "Reconciliation table explaining timing differences or clerical errors",
            "DRC-03 voluntary payment challan (where tax reversal or interest payment is required)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step notice reply process",
      intro:
        "We follow a structured review and submission process so deadlines are never missed:",
      steps: [
        {
          title: "Notice Analysis & Deadline Check",
          description:
            "We inspect the notice type, legal provisions cited, financial year covered, and response deadline.",
        },
        {
          title: "Data Reconciliation",
          description:
            "Using TaxSolver's reconciliation workflow, we quantify exact differences across GSTR-1, GSTR-2B, GSTR-3B, and your accounting books.",
        },
        {
          title: "Liability vs. Defence Assessment",
          description:
            "We separate explainable timing/clerical differences from genuine short-payments or ineligible ITC.",
        },
        {
          title: "Reply Drafting & Review",
          description:
            "A clear, point-wise written reply with supporting reconciliation annexures (and DRC-03 computation if needed) is drafted and shared for your approval.",
        },
        {
          title: "Portal Submission & Acknowledgement",
          description:
            "We submit the response on the GST portal (ASMT-11 / DRC-01C Part B / DRC-06) and share the filed acknowledgement.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on notice complexity, years covered & tax demand",
      governmentFeeNote:
        "₹0 government fee for filing replies. Any admitted tax, interest, or penalty is paid directly by the taxpayer via GST challan / DRC-03.",
      expectedTimeline:
        "Initial notice review within 24 working hours. Reply drafting typically takes 2–5 working days, prioritised according to the statutory notice deadline.",
      disclaimer:
        "Confirm final fee after sharing the notice copy. Outcome depends on facts, supporting evidence, and adjudication by the GST officer.",
    },
    faqs: [
      {
        question: "How many days do I have to reply to a DRC-01C notice?",
        answer:
          "Under Rule 88D, a taxpayer is required to respond in Part B of Form DRC-01C (explaining the difference or paying via DRC-03) within 7 days of issuance.",
      },
      {
        question: "What happens if I ignore a GST notice?",
        answer:
          "Ignoring notices can lead to blocking of GSTR-1 filing (in cases like DRC-01B/DRC-01C), ex-parte demand orders under Section 73/74, interest, penalties, or GSTIN suspension/cancellation.",
      },
      {
        question: "Can I claim missed ITC from a previous period while replying?",
        answer:
          "ITC claims are subject to statutory time limits under Section 16(4) and reflection in GSTR-2B. We evaluate eligibility carefully before including any defence.",
      },
      {
        question: "Do you help draft DRC-03 calculations if tax needs to be reversed?",
        answer:
          "Yes. If our reconciliation shows a genuine short-payment or excess ITC claim, we help compute the tax and applicable interest before voluntary payment via DRC-03.",
      },
    ],
    related: [
      "gst/return-filing",
      "gst/refund",
      "gst/registration",
      "income-tax/notice-reply",
    ],
  },
];
