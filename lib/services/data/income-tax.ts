import type { ServiceItem } from "../types";

export const INCOME_TAX_SERVICES: ServiceItem[] = [
  {
    slug: "itr-filing",
    category: "income-tax",
    title: "Income Tax Return (ITR) Filing",
    shortTitle: "ITR Filing",
    priority: 5,
    icon: "Calculator",
    tagline:
      "Accurate ITR-1 to ITR-6 filing with Form 26AS, AIS, and TIS reconciliation for individuals, professionals, and businesses.",
    metaTitle: "Income Tax Return (ITR) Filing Services in India | TaxSolver",
    metaDescription:
      "Expert ITR filing services for salaried employees, freelancers, capital gains earners, firms, LLPs, and companies. Accurate AIS/TIS reconciliation included.",
    keywords: [
      "ITR filing services",
      "income tax return filing online",
      "business ITR filing",
      "capital gains ITR",
      "AIS TIS reconciliation",
    ],
    overview: {
      heading: "What is Income Tax Return (ITR) Filing?",
      paragraphs: [
        "An Income Tax Return (ITR) is the annual statutory declaration filed with the Income Tax Department reporting your income, eligible deductions, taxes paid (TDS/TCS/Advance Tax), and any tax payable or refundable for a financial year.",
        "Choosing the right ITR form (ITR-1 through ITR-6) and reconciling figures with your Annual Information Statement (AIS), Taxpayer Information Summary (TIS), and Form 26AS helps prevent defective return or mismatch notices.",
      ],
      highlights: [
        "Covers salaried, freelancer/business, capital gains, and entity returns",
        "Pre-filing comparison of Old vs New Tax Regime (where applicable)",
        "Complete Form 26AS, AIS, and TIS cross-verification",
        "Timely e-Filing and e-Verification guidance",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs ITR Filing Services?",
      intro:
        "Filing is mandatory when income crosses the basic exemption limit or specific statutory conditions apply, and beneficial even when claiming a refund:",
      items: [
        "Salaried individuals with Form 16, multiple employers, or HRA/deduction claims.",
        "Freelancers, consultants, doctors, and professionals opting for presumptive taxation (Section 44ADA) or regular books.",
        "Business owners, proprietorships, partnership firms, LLPs, and private limited companies.",
        "Investors with equity, mutual fund, F&O, crypto/VDA, or property capital gains.",
        "Individuals seeking a refund of excess TDS deducted or needing ITR acknowledgements for loans and visas.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro:
        "The correct ITR form and filing due date depend on your taxpayer category and income sources:",
      items: [
        "Valid PAN linked with Aadhaar and registered on the Income Tax e-Filing portal.",
        "Complete disclosure of all active bank accounts, domestic/foreign assets (if applicable), and income streams.",
        "Tax audit applicability check if business turnover or professional receipts cross prescribed thresholds.",
        "Selection of the appropriate tax regime (New vs Old) before submitting the return.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro:
        "Keep the following documents ready based on your income profile:",
      groups: [
        {
          label: "Individuals & Salaried",
          items: [
            "PAN, Aadhaar, and bank account details (for refund)",
            "Form 16 / salary slips from all employers",
            "Interest certificates, Form 26AS, AIS, and TIS",
            "Proof of eligible deductions (80C, 80D, NPS, home loan interest — if opting for Old Regime)",
          ],
        },
        {
          label: "Business, Professionals & Investors",
          items: [
            "Profit & Loss statement, Balance Sheet, or turnover summary (for 44AD/44ADA)",
            "Broker capital gains statements (stocks, mutual funds, F&O)",
            "Property sale/purchase deeds and improvement bills (if applicable)",
            "Advance tax / self-assessment tax challans",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step ITR filing process",
      intro:
        "We make annual tax filing structured and transparent:",
      steps: [
        {
          title: "Profile & Form Selection",
          description:
            "We review your income sources to identify the correct ITR form and confirm whether a tax audit is required.",
        },
        {
          title: "AIS, TIS & Form 26AS Reconciliation",
          description:
            "We cross-check your declared income and TDS credits against Income Tax portal records to catch missing entries.",
        },
        {
          title: "Tax Computation & Regime Comparison",
          description:
            "We prepare a draft computation comparing eligible regimes and deductions so you review exact tax payable or refund due.",
        },
        {
          title: "Return Filing & e-Verification",
          description:
            "After your approval, we submit the return on the e-Filing portal and guide you through Aadhaar OTP or net-banking e-Verification.",
        },
        {
          title: "Acknowledgement & Records",
          description:
            "You receive the filed ITR-V acknowledgement and final computation sheet for your financial records.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on ITR form type and income complexity",
      governmentFeeNote:
        "₹0 government filing fee for timely returns. Late fee under Section 234F and interest under Sections 234A/B/C apply to belated returns or unpaid tax.",
      expectedTimeline:
        "Draft computation typically within 2–4 working days of receiving complete documents.",
      disclaimer:
        "Confirm final fee based on your ITR form (salary, capital gains, business, or company). Returns must be filed by statutory due dates notified by CBDT.",
    },
    faqs: [
      {
        question: "Which ITR form applies to me?",
        answer:
          "ITR-1 generally covers resident salaried individuals with simple income up to ₹50 lakh; ITR-2 covers capital gains or multiple properties; ITR-3 is for business/professional income with books; ITR-4 is for presumptive taxation (44AD/44ADA); ITR-5 is for firms/LLPs; and ITR-6 is for companies.",
      },
      {
        question: "Why should I reconcile AIS and TIS before filing?",
        answer:
          "The Income Tax Department matches your return against AIS/TIS data. Unreported interest, dividends, or share sales commonly trigger compliance notices or adjustments under Section 143(1).",
      },
      {
        question: "What happens if I miss the e-Verification step?",
        answer:
          "An unverified ITR is treated as invalid after the statutory verification window (currently 30 days from filing). Always complete e-Verification immediately after submission.",
      },
      {
        question: "Can I file a belated or updated return (ITR-U)?",
        answer:
          "Yes, subject to Income Tax Act time limits, additional taxes, and late fees. Share your details so we can assess eligibility for belated or ITR-U filing.",
      },
    ],
    related: [
      "income-tax/refund",
      "income-tax/notice-reply",
      "income-tax/tds-return",
      "accounting/bookkeeping",
    ],
  },
  {
    slug: "refund",
    category: "income-tax",
    title: "Income Tax Refund Assistance",
    shortTitle: "Income Tax Refund",
    priority: 12,
    icon: "RotateCcw",
    tagline:
      "Track pending income tax refunds, resolve bank validation failures, and file refund reissue or rectification requests.",
    metaTitle: "Income Tax Refund Assistance & Tracking Services | TaxSolver",
    metaDescription:
      "Delayed or failed income tax refund? Get help resolving bank validation issues, Section 143(1) adjustments, and filing refund reissue or rectification requests.",
    keywords: [
      "income tax refund help",
      "ITR refund pending",
      "refund reissue request",
      "Section 154 rectification",
      "ITR refund bank validation failed",
    ],
    overview: {
      heading: "What is Income Tax Refund Assistance?",
      paragraphs: [
        "When the total tax paid through TDS, TCS, advance tax, or self-assessment tax exceeds your actual income tax liability for a financial year, you are eligible for an income tax refund after your ITR is processed by CPC.",
        "Refunds can get delayed due to unverified returns, unvalidated bank accounts, name mismatches, outstanding demands from earlier years, or TDS mismatches in Form 26AS.",
      ],
      highlights: [
        "Diagnosis of stuck, failed, or adjusted ITR refunds",
        "Bank account pre-validation and refund reissue support",
        "Section 154 rectification or revised return assistance",
        "Handling of outstanding demand adjustments under Section 245",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs Income Tax Refund Assistance?",
      intro:
        "This service is helpful if your refund has not been credited or was reduced during CPC processing:",
      items: [
        "Taxpayers whose ITR is processed but the refund status shows 'Failed' or 'Expired'.",
        "Individuals whose refund was adjusted against an old demand notice under Section 245.",
        "Taxpayers who received a smaller refund than claimed due to TDS/26AS mismatches.",
        "Salaried employees or businesses waiting on pending refunds for prior assessment years.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro:
        "To claim and receive a refund smoothly, the following conditions must be met:",
      items: [
        "The ITR must be filed and successfully e-Verified on the Income Tax portal.",
        "A pre-validated bank account linked with your PAN (with matching name and active IFSC) must be nominated for refund.",
        "TDS/TCS credits claimed must accurately reflect in Form 26AS.",
        "Any genuine outstanding demand must be verified and resolved or responded to online.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Share these items so we can quickly diagnose the hold-up:",
      groups: [
        {
          label: "Portal & Filing Records",
          items: [
            "Filed ITR acknowledgement (ITR-V) and computation for the relevant assessment year",
            "Intimation order under Section 143(1) (if issued)",
            "Form 26AS, AIS, and TIS PDFs",
            "Screenshot of current refund status or pending demand",
          ],
        },
        {
          label: "Banking & Proof",
          items: [
            "Active bank account details (account number, IFSC, matching PAN name)",
            "Form 16 / Form 16A or tax challans where TDS credit was missed",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step refund resolution process",
      intro: "We identify the exact blocker and execute the right corrective action:",
      steps: [
        {
          title: "Status & Intimation Review",
          description:
            "We examine your e-Filing dashboard, CPC intimation (143(1)), and Form 26AS to pinpoint why the refund is held.",
        },
        {
          title: "Bank / PAN Validation Fix",
          description:
            "We guide you through pre-validating an active bank account and checking PAN–bank name alignment.",
        },
        {
          title: "Rectification / Demand Response / Reissue",
          description:
            "Depending on the cause, we file a Refund Reissue request, a Section 154 rectification, or a Section 245 demand response.",
        },
        {
          title: "Follow-up & Grievance Support",
          description:
            "Where required, we help raise an e-Nivaran grievance on the portal with supporting annexures until resolution.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on issue type (reissue vs rectification/demand)",
      governmentFeeNote:
        "₹0 government fee for refund reissue, rectification, or e-Nivaran submissions.",
      expectedTimeline:
        "Diagnostic review within 1–2 working days. Final credit timeline depends on CPC processing and SBI refund banker settlement.",
      disclaimer:
        "Final fee is confirmed after reviewing the 143(1) intimation or refund status. Refund release is governed by CPC/Income Tax Department timelines.",
    },
    faqs: [
      {
        question: "Why did my income tax refund fail?",
        answer:
          "The most common reasons are an inactive/closed bank account, invalid IFSC, bank account not pre-validated on the portal, or a name mismatch between PAN and the bank record.",
      },
      {
        question: "What if CPC issued a lower refund than what I claimed?",
        answer:
          "Check the Section 143(1) intimation comparing 'As Provided by Taxpayer' vs 'As Computed under 143(1)'. If there is a mistake apparent from record, a Section 154 rectification can be filed.",
      },
      {
        question: "Does the department pay interest on delayed refunds?",
        answer:
          "Under Section 244A of the Income Tax Act, simple interest may be payable on eligible refunds subject to statutory conditions and threshold limits.",
      },
      {
        question: "Can a refund be credited to a joint bank account?",
        answer:
          "Generally yes, provided you are the primary holder and the account is pre-validated and linked with your PAN on the e-Filing portal.",
      },
    ],
    related: [
      "income-tax/itr-filing",
      "income-tax/notice-reply",
      "income-tax/tds-return",
      "licences/pan",
    ],
  },
  {
    slug: "notice-reply",
    category: "income-tax",
    title: "Income Tax Notice Reply",
    shortTitle: "Income Tax Notice Reply",
    priority: 11,
    icon: "ShieldAlert",
    tagline:
      "Structured analysis and response drafting for Section 139(9), 143(1), 142(1), 245, and compliance portal notices.",
    metaTitle: "Income Tax Notice Reply Services in India | TaxSolver",
    metaDescription:
      "Received an income tax notice? Get professional help responding to Section 139(9), 143(1), 142(1), 148A, 245, and AIS compliance portal inquiries.",
    keywords: [
      "income tax notice reply",
      "section 139(9) defective return",
      "section 143(1) response",
      "AIS compliance portal response",
      "section 142(1) notice reply",
    ],
    overview: {
      heading: "What is an Income Tax Notice Reply?",
      paragraphs: [
        "The Income Tax Department issues electronic notices and intimations when discrepancies are noticed between your filed ITR and third-party data (AIS/TIS/SFT), when a return is found defective, or when further information is sought during verification or scrutiny.",
        "Submitting a well-documented, factual response online within the specified deadline helps close proceedings cleanly and prevents ex-parte assessments or penalties.",
      ],
      highlights: [
        "Covers 139(9) defective return, 143(1), 245, and AIS compliance inquiries",
        "Assistance with formal replies for 142(1), 148A, and scrutiny notices",
        "Reconciliation of bank statements, SFT transactions, and Form 26AS",
        "Submission tracked directly on the Income Tax e-Proceedings portal",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs Income Tax Notice Reply Services?",
      intro:
        "Seek timely assistance if you receive any alert by email, SMS, or inside the e-Proceedings tab:",
      items: [
        "Taxpayers notified under Section 139(9) that their filed ITR is defective.",
        "Individuals or businesses flagged on the Compliance Portal for high-value cash deposits, property deals, or securities trades.",
        "Taxpayers receiving Section 143(1)(a) adjustment intimations or Section 245 demand adjustments.",
        "Assessees receiving Section 142(1) inquiry or Section 148A reassessment notices.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Keep the following details ready to ensure a timely, accurate reply:",
      items: [
        "Full notice PDF with DIN (Document Identification Number) and response deadline.",
        "Access to the Income Tax e-Filing portal (or authorisation) to inspect e-Proceedings.",
        "Copies of previously filed ITRs and computations for the relevant assessment year.",
        "Supporting financial proofs relevant to the transaction flagged in the notice.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Required evidence varies by notice section, commonly including:",
      groups: [
        {
          label: "Notice & Tax Filings",
          items: [
            "Copy of notice / intimation / compliance portal alert",
            "Filed ITR, ITR-V, and detailed computation for the relevant year",
            "Form 26AS, AIS, and TIS statements",
          ],
        },
        {
          label: "Transaction Proofs",
          items: [
            "Bank statements highlighting explained receipts or deposits",
            "Sale/purchase deeds, broker statements, loan agreements, or gift deeds (as applicable)",
            "Financial statements (P&L and Balance Sheet) for business taxpayers",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step notice reply process",
      intro: "We handle every response methodically before the due date:",
      steps: [
        {
          title: "Notice Verification & Deadline Review",
          description:
            "We verify the notice authenticity (DIN), section invoked, assessment year, and statutory deadline.",
        },
        {
          title: "Fact-Finding & Reconciliation",
          description:
            "We match the flagged items against your books, bank statements, AIS/TIS, and prior filings.",
        },
        {
          title: "Reply Drafting & Annexures",
          description:
            "A clear written submission explaining facts, calculations, and supporting documents is prepared for your review.",
        },
        {
          title: "e-Proceedings Filing",
          description:
            "Once approved, we submit the response online via the e-Filing / Compliance Portal and save the acknowledgement.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on notice section, complexity & assessment year",
      governmentFeeNote:
        "₹0 government fee for submitting replies on the e-Filing portal.",
      expectedTimeline:
        "Initial assessment within 24 working hours. Drafting takes 2–5 working days depending on documentation and notice deadline.",
      disclaimer:
        "Final fee is quoted after reviewing the notice copy. Resolution depends on facts, supporting documents, and Assessing Officer / Faceless Assessment review.",
    },
    faqs: [
      {
        question: "How do I know if an income tax notice is genuine?",
        answer:
          "Every genuine notice carries a unique Document Identification Number (DIN) and appears directly under Pending Actions → e-Proceedings on the official Income Tax e-Filing portal.",
      },
      {
        question: "What happens if I miss a Section 139(9) defective return deadline?",
        answer:
          "If not rectified within the allowed time (typically 15 days, or as extended), the return may be treated as invalid — as if it was never filed.",
      },
      {
        question: "Should I reply to a Section 143(1)(a) adjustment alert?",
        answer:
          "Yes. Reviewing and responding within 30 days lets you agree or disagree (with reasons) before the adjustment is finalised in the intimation order.",
      },
      {
        question: "Can you assist with faceless assessment submissions?",
        answer:
          "Yes. We help prepare structured written responses and supporting annexures for online submission through the e-Proceedings interface.",
      },
    ],
    related: [
      "income-tax/itr-filing",
      "income-tax/refund",
      "gst/notice-reply",
      "income-tax/tds-return",
    ],
  },
  {
    slug: "tds-return",
    category: "income-tax",
    title: "TDS Return Filing Services",
    shortTitle: "TDS Return Filing",
    priority: 8,
    icon: "Receipt",
    tagline:
      "Quarterly TDS return filing (Forms 24Q, 26Q, 27Q), challan matching, and Form 16/16A certificate generation.",
    metaTitle: "TDS Return Filing Services - 24Q, 26Q & 27Q | TaxSolver",
    metaDescription:
      "Accurate quarterly TDS return filing services in India for Forms 24Q, 26Q, and 27Q. Includes challan reconciliation, revision support, and Form 16/16A guidance.",
    keywords: [
      "TDS return filing",
      "Form 24Q filing",
      "Form 26Q filing",
      "Form 27Q filing",
      "quarterly TDS compliance",
    ],
    overview: {
      heading: "What is TDS Return Filing?",
      paragraphs: [
        "Tax Deducted at Source (TDS) requires eligible payers to deduct tax while making specified payments (such as salaries, contractor bills, rent, professional fees, or commission) and deposit it with the government.",
        "Quarterly TDS statements must be filed on time using Form 24Q (salaries), Form 26Q (non-salary payments to residents), or Form 27Q (payments to non-residents) so deductees receive accurate credit in Form 26AS.",
      ],
      highlights: [
        "Covers Forms 24Q, 26Q, and 27Q plus correction statements",
        "PAN validation and lower/nil deduction certificate checks",
        "Challan reconciliation before FVU generation",
        "Guidance on downloading Form 16 and Form 16A from TRACES",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs TDS Return Filing Services?",
      intro:
        "Any entity or individual holding a TAN and deducting TDS during a financial year must file quarterly TDS returns:",
      items: [
        "Private Limited Companies, LLPs, and Partnership Firms paying salaries or vendor fees.",
        "Proprietorships and professionals subject to tax audit who are required to deduct TDS.",
        "Startups making payments to contractors (194C), professionals (194J), or landlords (194I).",
        "Businesses making eligible payments to non-residents requiring Form 27Q.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Ensure the following prerequisites are in place before quarterly filing:",
      items: [
        "Active TAN (Tax Deduction and Collection Account Number) and TRACES registration.",
        "All TDS deductions deposited via challan (ITNS 281) before the monthly due date (generally 7th of the next month).",
        "Valid PANs for all deductees to avoid higher deduction rates under Section 206AA.",
        "Digital Signature Certificate (DSC) or EVC readiness for uploading returns online.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Share these details for each quarter:",
      groups: [
        {
          label: "Deduction & Deductee Data",
          items: [
            "Excel/Tally TDS working showing deductee name, PAN, section code, payment date, amount, and TDS deducted",
            "Lower/nil deduction certificate numbers (Section 197), if applicable",
          ],
        },
        {
          label: "Deposit & Prior Records",
          items: [
            "TDS payment challan copies (BSR code, challan serial number, deposit date, amount)",
            "Previous quarter's acknowledgement receipt (PRN/token number)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step TDS return filing process",
      intro: "We verify challans and PAN details before submission to prevent TRACES defaults:",
      steps: [
        {
          title: "Data & Section Review",
          description:
            "We verify TDS sections, rates, PAN validity, and payment dates to catch short deductions or wrong sections.",
        },
        {
          title: "Challan Matching",
          description:
            "Every deduction entry is mapped accurately to its corresponding paid challan (BSR code and serial number).",
        },
        {
          title: "Return Preparation & FVU Validation",
          description:
            "We prepare the quarterly statement (24Q/26Q/27Q) and validate it through the official File Validation Utility (FVU).",
        },
        {
          title: "Portal Upload & Acknowledgement",
          description:
            "The validated return is filed on the Income Tax e-Filing portal and the receipt (PRN) is shared with you.",
        },
        {
          title: "TRACES Follow-up & Certificates",
          description:
            "Once processed, we assist with checking default status and downloading Form 16 / Form 16A certificates.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quarterly quote based on form count and deductee entries",
      governmentFeeNote:
        "No filing fee for timely returns. Section 234E late fee (₹200/day, capped at TDS amount) applies to delayed filings.",
      expectedTimeline:
        "Typically 2–4 working days after receiving complete deduction data and challans.",
      disclaimer:
        "Confirm quarterly retainer pricing based on number of forms (24Q/26Q/27Q) and entry volume.",
    },
    faqs: [
      {
        question: "What are the quarterly due dates for TDS returns?",
        answer:
          "Generally, quarterly TDS returns are due on July 31 (Q1), October 31 (Q2), January 31 (Q3), and May 31 (Q4) — subject to any CBDT extensions.",
      },
      {
        question: "What is the penalty for late TDS return filing?",
        answer:
          "Under Section 234E, a mandatory late fee of ₹200 per day applies until the return is filed, capped at the total TDS amount for that quarter. Additional penalties under Section 271H may also apply for extended delays.",
      },
      {
        question: "Can errors in a filed TDS return be corrected?",
        answer:
          "Yes. Errors in PAN, challan mapping, or deduction amounts can be fixed by filing a correction statement through TRACES/e-Filing portal.",
      },
      {
        question: "Do I need a TAN to file TDS returns?",
        answer:
          "Yes. A valid TAN is required for filing Forms 24Q, 26Q, and 27Q. If you don't have one yet, we can assist with TAN registration.",
      },
    ],
    related: [
      "income-tax/tcs-return",
      "licences/tan",
      "income-tax/itr-filing",
      "accounting/bookkeeping",
    ],
  },
  {
    slug: "tcs-return",
    category: "income-tax",
    title: "TCS Return Filing Services",
    shortTitle: "TCS Return Filing",
    priority: 13,
    icon: "Percent",
    tagline:
      "Quarterly Form 27EQ preparation, challan reconciliation, and Form 27D certificate support for TCS collectors.",
    metaTitle: "TCS Return Filing Services - Form 27EQ Filing | TaxSolver",
    metaDescription:
      "Professional quarterly TCS return filing services in India using Form 27EQ. Ensure accurate challan matching, timely filing, and Form 27D compliance.",
    keywords: [
      "TCS return filing",
      "Form 27EQ filing",
      "TCS compliance India",
      "Form 27D certificate",
      "quarterly TCS return",
    ],
    overview: {
      heading: "What is TCS Return Filing?",
      paragraphs: [
        "Tax Collected at Source (TCS) applies to specified sellers and operators who collect tax from buyers at the time of debiting or receiving payment for designated goods or transactions (such as scrap, motor vehicles above notified limits, overseas tour packages, or LRS remittances).",
        "Collected tax must be deposited monthly and reported quarterly in Form 27EQ so buyers can claim accurate tax credit in Form 26AS.",
      ],
      highlights: [
        "Quarterly Form 27EQ preparation and FVU validation",
        "Buyer PAN verification and collection code mapping",
        "Challan reconciliation and timely portal filing",
        "Assistance with correction statements and Form 27D",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs TCS Return Filing Services?",
      intro: "Form 27EQ filing applies to businesses and entities required to collect TCS under Section 206C:",
      items: [
        "Dealers selling specified goods such as scrap, timber, minerals, tendu leaves, or motor vehicles above notified thresholds.",
        "Authorised dealers or tour operators handling overseas tour packages or applicable remittances.",
        "Any TAN holder who collected TCS during a quarter and needs to report it to the Income Tax Department.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Before filing Form 27EQ, confirm the following:",
      items: [
        "Active TAN registered on the Income Tax e-Filing portal and TRACES.",
        "TCS amounts deposited on time via challan ITNS 281 (generally by the 7th of the following month).",
        "Accurate buyer PAN, invoice/collection dates, and applicable Section 206C collection codes.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Prepare the following data for quarterly filing:",
      groups: [
        {
          label: "Collection Details",
          items: [
            "Buyer-wise TCS register (name, PAN, collection code, sale value, TCS rate & amount)",
            "Collection date and invoice details",
          ],
        },
        {
          label: "Challans & Prior Filings",
          items: [
            "ITNS 281 challan receipts (BSR code, date, serial number, amount)",
            "Previous quarter's Form 27EQ acknowledgement (if filed)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step TCS return filing process",
      intro: "Our structured workflow ensures accurate quarterly reporting:",
      steps: [
        {
          title: "Applicability & Code Verification",
          description:
            "We verify the correct Section 206C collection codes, rates, and buyer PANs for every transaction.",
        },
        {
          title: "Challan Reconciliation",
          description:
            "All collected TCS entries are reconciled against deposited ITNS 281 challans.",
        },
        {
          title: "Form 27EQ Preparation & Validation",
          description:
            "We generate Form 27EQ and run FVU checks to ensure zero formatting or structural errors.",
        },
        {
          title: "Submission & Form 27D Guidance",
          description:
            "The return is filed online, acknowledgement shared, and guidance provided for issuing Form 27D certificates via TRACES.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quarterly quote based on transaction volume",
      governmentFeeNote:
        "No filing fee for timely returns. Late fees under Section 234E apply if due dates are missed.",
      expectedTimeline:
        "Typically 2–4 working days after receiving complete data and challans.",
      disclaimer:
        "Confirm final quarterly pricing based on your TCS transaction volume and revision needs.",
    },
    faqs: [
      {
        question: "What are the due dates for filing Form 27EQ?",
        answer:
          "Generally, Form 27EQ is due on July 15 (Q1), October 15 (Q2), January 15 (Q3), and May 15 (Q4), subject to any CBDT notifications.",
      },
      {
        question: "Can Form 27EQ be revised if a buyer PAN was entered wrongly?",
        answer:
          "Yes. Errors can be corrected by filing a TCS correction statement using the original token number and TRACES conso file.",
      },
      {
        question: "What is Form 27D?",
        answer:
          "Form 27D is the TCS certificate issued by the collector to the buyer after Form 27EQ is processed, proving the tax collected and deposited.",
      },
      {
        question: "Is Form 27EQ different from GST TCS?",
        answer:
          "Yes. Form 27EQ is for Income Tax TCS under Section 206C. GST TCS collected by e-commerce operators is reported separately in GSTR-8.",
      },
    ],
    related: [
      "income-tax/tds-return",
      "licences/tan",
      "income-tax/itr-filing",
      "accounting/bookkeeping",
    ],
  },
];
