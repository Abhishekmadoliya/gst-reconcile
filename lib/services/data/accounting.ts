import type { ServiceItem } from "../types";

export const ACCOUNTING_SERVICES: ServiceItem[] = [
  {
    slug: "bookkeeping",
    category: "accounting",
    title: "Bookkeeping & Accounting Services",
    shortTitle: "Bookkeeping",
    priority: 10,
    icon: "Wallet",
    tagline:
      "Monthly ledger maintenance, bank & vendor reconciliation, and audit-ready financial statements for Indian SMEs.",
    metaTitle: "Bookkeeping Services India — Monthly Accounting | TaxSolver",
    metaDescription:
      "Monthly bookkeeping services in India for SMEs and startups. Tally Prime and Zoho Books maintenance, bank reconciliation, GST-ready ledgers, and P&L reporting.",
    keywords: [
      "bookkeeping services India",
      "monthly accounting services SME",
      "outsourced bookkeeping India",
      "Tally Prime bookkeeping service",
      "Zoho Books accounting service",
      "GST ready ledger maintenance",
    ],
    overview: {
      heading: "What is Bookkeeping?",
      paragraphs: [
        "Bookkeeping is the systematic recording and classification of every financial transaction — sales, purchases, expenses, receipts, payments, and bank transfers — inside your accounting software.",
        "Up-to-date books ensure accurate GST returns, smoother income tax filings, faster bank loan approvals, and clear monthly visibility into cash flow and profitability.",
      ],
      highlights: [
        "Monthly voucher entry in Tally Prime, Zoho Books, or Busy",
        "Bank, credit card, and payment gateway reconciliations",
        "Vendor & customer ledger matching aligned with GSTR-2B",
        "Monthly Profit & Loss and Balance Sheet summaries",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs Bookkeeping Services?",
      intro: "Structured bookkeeping saves founder time and prevents year-end audit surprises:",
      items: [
        "Growing SMEs, traders, and agencies without a full-time in-house accountant.",
        "Startups needing clean monthly MIS reports and investor-ready books.",
        "E-commerce sellers reconciling marketplace settlements, fees, and returns.",
        "Businesses preparing for statutory or tax audits at year end.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "To get started smoothly, we typically align on the following:",
      items: [
        "Choice of accounting software (Tally, Zoho Books, Busy, Marg, or cloud ERP).",
        "Consistent monthly sharing of bank statements, sales/purchase invoices, and expense bills.",
        "Access to prior-year closing trial balance (for migrating ongoing books).",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Share these records monthly (or weekly for high-volume businesses):",
      groups: [
        {
          label: "Transactions & Banking",
          items: [
            "Bank statements and credit card statements (PDF/Excel/CSV)",
            "Sales invoices, credit notes, and payment gateway settlement reports",
            "Purchase bills, vendor invoices, and expense receipts",
          ],
        },
        {
          label: "Statutory & Prior Data",
          items: [
            "Previous period closing Balance Sheet / Trial Balance",
            "Payroll summary, TDS/PF/ESI challans, and GST returns",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step bookkeeping process",
      intro: "A predictable monthly close calendar:",
      steps: [
        {
          title: "Chart of Accounts & Onboarding",
          description:
            "We review your existing software setup, GST ledgers, and opening balances.",
        },
        {
          title: "Transaction Entry & Categorisation",
          description:
            "Sales, purchases, receipts, payments, and journal entries are posted with proper GST/TDS tagging.",
        },
        {
          title: "Bank & GST Reconciliation",
          description:
            "We reconcile bank balances, vendor payables, and customer receivables — keeping books aligned with GSTR-2B.",
        },
        {
          title: "Monthly Reports & Review",
          description:
            "Receive clean Profit & Loss, Balance Sheet, and outstanding aging reports to support business decisions.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom monthly retainer based on transaction volume & software used",
      governmentFeeNote: "No government fee applies to internal bookkeeping services.",
      expectedTimeline:
        "Monthly books are typically closed within 5–7 working days after receiving all bank statements and bills.",
      disclaimer:
        "Confirm monthly transaction count, payroll integration, and inventory tracking scope during consultation.",
    },
    faqs: [
      {
        question: "Which accounting software do you support?",
        answer:
          "We commonly work with Tally Prime, Zoho Books, Busy Accounting, and Marg ERP, aligning smoothly with TaxSolver's GSTR-2B reconciliation exports.",
      },
      {
        question: "Can you clean up backlog accounts from previous months?",
        answer:
          "Yes. We help catch up pending backlog entries so your books are reconciled and ready for GST annual returns or tax audits.",
      },
      {
        question: "Is bookkeeping separate from statutory audit?",
        answer:
          "Yes. Bookkeeping prepares clean, reconciled financial records. Statutory/tax audits are conducted separately by a practising Chartered Accountant where applicable.",
      },
      {
        question: "Do you handle GST and TDS reconciliation as part of monthly bookkeeping?",
        answer:
          "Yes. Monthly closes include purchase register matching against GSTR-2B, bank statement reconciliation, and checking TDS deduction ledgers before quarterly return deadlines.",
      },
    ],
    related: [
      "gst/return-filing",
      "income-tax/tds-return",
      "income-tax/itr-filing",
      "accounting/pf-returns",
    ],
  },
  {
    slug: "pf-registration",
    category: "accounting",
    title: "PF (EPFO) Registration Services",
    shortTitle: "PF Registration",
    priority: 24,
    icon: "UserCheck",
    tagline:
      "EPFO establishment registration via Shram Suvidha portal to obtain your PF Code Number smoothly.",
    metaTitle: "PF Registration Online — EPFO Code Number India | TaxSolver",
    metaDescription:
      "Apply for PF registration online via the Shram Suvidha portal. Guided EPFO establishment registration to get your PF Code Number with documents checklist.",
    keywords: [
      "PF registration online",
      "EPFO registration India",
      "Shram Suvidha PF code",
      "provident fund registration documents",
      "EPFO establishment code allotment",
      "PF registration for private limited company",
    ],
    overview: {
      heading: "What is PF (EPFO) Registration?",
      paragraphs: [
        "Employees' Provident Fund (EPF) registration is the statutory enrolment of an employer with the Employees' Provident Fund Organisation (EPFO) under the EPF & Miscellaneous Provisions Act, 1952.",
        "Registration is completed online via the Ministry of Labour & Employment's Shram Suvidha portal and issues an Establishment PF Code Number enabling monthly employee/employer contributions.",
      ],
      highlights: [
        "Unified Shram Suvidha portal application filing",
        "Allotment of official EPFO Establishment Code",
        "Note: Pvt Ltd/OPC companies incorporated via SPICe+ generally receive PF allotment with incorporation",
        "Smooth transition to monthly ECR return filing",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs PF Registration?",
      intro: "Applies mandatorily upon reaching statutory employee thresholds, or voluntarily:",
      items: [
        "Establishments employing 20 or more persons (mandatory under the EPF Act).",
        "Smaller businesses with fewer than 20 employees opting for voluntary PF coverage.",
        "Growing startups preparing for enterprise client audits requiring statutory labour compliance.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Before applying on the Shram Suvidha portal, keep the following ready:",
      items: [
        "Active PAN card of the business entity and valid address proof.",
        "Active business current bank account details.",
        "Class 3 DSC of the authorised signatory (for digital verification on EPFO portal).",
        "Employee register with joining dates, salary breakup, and KYC details.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Standard documentation required for EPFO registration:",
      groups: [
        {
          label: "Establishment Records",
          items: [
            "Certificate of Incorporation / LLP Agreement / Partnership Deed / GST Certificate",
            "PAN Card of the business entity",
            "Premises address proof (utility bill, rent agreement, or ownership document)",
            "Cancelled cheque / bank statement of the business",
          ],
        },
        {
          label: "Signatory & Employee Data",
          items: [
            "PAN, Aadhaar, and contact details of directors/partners/proprietor",
            "List of employees with date of joining and monthly wages",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step PF registration process",
      intro: "We coordinate the complete registration workflow:",
      steps: [
        {
          title: "Applicability & Document Check",
          description:
            "We confirm mandatory vs voluntary applicability and verify entity and signatory documents.",
        },
        {
          title: "Shram Suvidha Filing",
          description:
            "We prepare and submit the common registration application on the Shram Suvidha portal.",
        },
        {
          title: "DSC Verification & Code Allotment",
          description:
            "Complete authentication to receive your EPFO Establishment Code Letter.",
        },
        {
          title: "EPFO Employer Portal Activation",
          description:
            "We help activate your Unified Employer Portal login and register the signatory DSC for future monthly ECR filings.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote for guided PF registration",
      governmentFeeNote: "₹0 government fee for EPFO establishment registration.",
      expectedTimeline:
        "Typically 5–10 working days after complete document submission and verification.",
      disclaimer:
        "Timelines depend on Shram Suvidha / EPFO portal processing.",
    },
    faqs: [
      {
        question: "Once registered, does PF apply even if employee count later drops below 20?",
        answer:
          "Yes. Under Section 1(5) of the EPF Act, an establishment once covered continues to remain covered even if headcount subsequently falls below 20.",
      },
      {
        question: "Is PF registration separate from ESI registration?",
        answer:
          "Yes. PF covers retirement savings (generally 20+ employees), while ESI covers medical/health insurance benefits (generally 10+ employees, subject to state rules and wage ceilings).",
      },
      {
        question: "What is the government fee for EPFO PF registration?",
        answer:
          "There is zero government fee for obtaining an EPFO Establishment Code through the Shram Suvidha portal. Only professional assistance fees apply if you engage a consultant.",
      },
      {
        question: "Do directors need a DSC to register for PF online?",
        answer:
          "Yes, a valid Class 3 Digital Signature Certificate (DSC) of the authorised signatory is typically required on the EPFO Unified Employer Portal to approve employee KYC and file monthly ECR returns.",
      },
    ],
    related: [
      "accounting/pf-returns",
      "accounting/esi-registration",
      "accounting/bookkeeping",
      "licences/dsc",
    ],
  },
  {
    slug: "pf-returns",
    category: "accounting",
    title: "PF Return Filing (Monthly ECR)",
    shortTitle: "PF Return Filing",
    priority: 25,
    icon: "FileCheck2",
    tagline:
      "Monthly EPFO ECR generation, UAN onboarding support, challan reconciliation, and timely PF return filing.",
    metaTitle: "PF Return Filing Services (Monthly EPFO ECR) | TaxSolver",
    metaDescription:
      "Stay compliant with monthly PF return filing (ECR) on the EPFO Unified Portal. Includes UAN mapping, wage sheet checks, and timely challan generation.",
    keywords: [
      "PF return filing",
      "monthly ECR filing EPFO",
      "EPFO return service India",
      "PF compliance monthly due date",
      "TRRN challan generation",
      "UAN onboarding support",
    ],
    overview: {
      heading: "What is PF Return Filing?",
      paragraphs: [
        "Every employer registered with EPFO must file a monthly Electronic Challan cum Return (ECR) reporting employee-wise wages and PF contributions (employee share, employer EPS/EPF share, EDLI, and admin charges).",
        "Timely ECR filing and challan payment prevents penal interest (Section 7Q) and damages (Section 14B) from EPFO.",
      ],
      highlights: [
        "Monthly ECR text file preparation and portal validation",
        "New joinee UAN generation and exit date marking",
        "Nil return filing when there are no active contributory employees",
        "Challan generation before the statutory monthly due date (15th)",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs PF Return Filing Services?",
      intro: "All active EPFO-registered establishments must file monthly:",
      items: [
        "SMEs and startups with an active PF code managing monthly payroll.",
        "Newly incorporated companies allotted a PF code via SPICe+ needing compliance tracking.",
        "Employers with pending/overdue PF ECR months seeking regularisation.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Keep the following ready every month:",
      items: [
        "Active EPFO Unified Employer Portal credentials.",
        "Updated employee wage register (Basic + DA + retaining allowance, NCP days).",
        "UAN and Aadhaar verification status for newly joined employees.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Monthly payroll inputs needed before the 10th of each month:",
      groups: [
        {
          label: "Monthly Payroll Data",
          items: [
            "Employee-wise monthly wage sheet with NCP (non-contributory period) days",
            "Details of new joinees (UAN, Aadhaar, joining date) and exited employees (exit date & reason)",
          ],
        },
        {
          label: "Portal & Prior Filings",
          items: [
            "EPFO establishment login credentials",
            "Previous month's ECR confirmation / payment receipt (TRRN)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step monthly PF filing process",
      intro: "Our structured workflow helps you meet the 15th deadline consistently:",
      steps: [
        {
          title: "Joinee / Exit Updates",
          description:
            "We update new member registrations (UAN) and record exit dates for departing employees.",
        },
        {
          title: "Wage Sheet Verification & ECR Upload",
          description:
            "We prepare the ECR file verifying wage ceilings and NCP days, then upload it to the EPFO portal.",
        },
        {
          title: "Challan Generation & Payment",
          description:
            "We generate the TRRN challan summary and share it for direct payment through your business bank portal.",
        },
        {
          title: "Acknowledgement Archiving",
          description:
            "Once paid, we download and archive the confirmed payment receipt and ECR summary for audit records.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom monthly retainer based on employee headcount",
      governmentFeeNote:
        "No portal filing fee for timely returns. Statutory employee/employer PF contributions are paid directly by the employer via EPFO challan.",
      expectedTimeline:
        "ECR is prepared within 1–2 working days of receiving monthly payroll data, filed before the 15th of the following month.",
      disclaimer:
        "Confirm final monthly retainer pricing based on employee headcount and arrears/back-month needs.",
    },
    faqs: [
      {
        question: "What is the due date for monthly PF return filing and payment?",
        answer:
          "Generally, the monthly PF ECR must be filed and paid by the 15th of the following month (e.g., April's PF by May 15).",
      },
      {
        question: "Do I have to file a PF return if I have no active employees right now?",
        answer:
          "Consult your advisor regarding Nil compliance and portal updates if your company received a PF code during incorporation and has not yet hired 20 employees.",
      },
      {
        question: "What is the penalty for late PF ECR filing or payment?",
        answer:
          "Late PF deposit attracts Section 7Q interest at 12% per annum on the overdue amount plus Section 14B damages depending on the duration of delay.",
      },
      {
        question: "What is the difference between an ECR file and a TRRN challan?",
        answer:
          "The ECR (Electronic Challan cum Return) contains employee-wise wage and contribution data. Once validated on the EPFO portal, it generates a TRRN (Temporary Return Reference Number) used to make the online bank payment.",
      },
    ],
    related: [
      "accounting/pf-registration",
      "accounting/esi-returns",
      "accounting/bookkeeping",
      "income-tax/tds-return",
    ],
  },
  {
    slug: "esi-registration",
    category: "accounting",
    title: "ESI (ESIC) Registration Services",
    shortTitle: "ESI Registration",
    priority: 26,
    icon: "HeartPulse",
    tagline:
      "ESIC establishment registration via Shram Suvidha / ESIC portal to obtain your 17-digit Employer Code.",
    metaTitle: "ESI Registration Online — 17-Digit ESIC Code | TaxSolver",
    metaDescription:
      "Complete ESI registration online in India via Shram Suvidha and ESIC portals. Get your 17-digit Employer Code, C-11 letter, and e-Pehchan employee onboarding.",
    keywords: [
      "ESI registration online",
      "ESIC registration India",
      "17-digit ESI employer code",
      "employee state insurance registration",
      "ESIC C-11 registration letter",
      "e-Pehchan card employee registration",
    ],
    overview: {
      heading: "What is ESI Registration?",
      paragraphs: [
        "Employees' State Insurance (ESI) is a social security and health insurance scheme managed by the Employees' State Insurance Corporation (ESIC) providing medical, sickness, maternity, disablement, and dependent benefits to covered employees and their families.",
        "Eligible establishments must complete ESI registration online to obtain a unique 17-digit ESIC Employer Code (C-11 letter) and enrol covered employees earning up to the statutory wage ceiling with Insurance Numbers (e-Pehchan cards).",
        "Under current notified rates, the standard ESI contribution is 3.25% by the employer and 0.75% by the employee on gross monthly wages, payable through the ESIC Employer Portal.",
      ],
      highlights: [
        "Online filing via Shram Suvidha / ESIC portal",
        "17-digit ESIC Employer Code allotment",
        "Support for employee registration (e-Pehchan cards)",
        "Seamless handover to monthly ESIC contribution filing",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs ESI Registration?",
      intro: "Mandatory for covered establishments operating in notified ESI-implemented areas:",
      items: [
        "Shops, offices, restaurants, and factories employing 10 or more persons (threshold may vary in certain states, e.g. 20 in some jurisdictions).",
        "Establishments having employees earning monthly gross wages up to the statutory wage ceiling (currently ₹21,000/month, ₹25,000 for persons with disabilities).",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Key prerequisites before submitting the registration application:",
      items: [
        "Active entity PAN, incorporation/registration proof, and business bank account.",
        "Location situated within an ESIC-implemented geographical area.",
        "Complete list of covered employees with date of joining, gross wages, and nominee/family details.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Standard documentation for ESIC registration:",
      groups: [
        {
          label: "Establishment Proof",
          items: [
            "Certificate of Incorporation / LLP / Partnership Deed / GST Certificate",
            "PAN Card of the entity",
            "Address proof (utility bill, rent agreement, or ownership document)",
            "Cancelled cheque or bank statement",
          ],
        },
        {
          label: "Directors & Employees",
          items: [
            "PAN, Aadhaar, and contact details of directors/partners/proprietor",
            "List of employees with monthly salary and joining dates",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step ESI registration process",
      intro: "We guide you from applicability check to employer code allotment:",
      steps: [
        {
          title: "Applicability & Threshold Check",
          description:
            "We verify headcount, state rules, and employee wage ceilings to confirm ESI applicability.",
        },
        {
          title: "Portal Application Submission",
          description:
            "We submit the registration application through the Shram Suvidha / ESIC portal with supporting records.",
        },
        {
          title: "17-Digit Employer Code Allotment",
          description:
            "Upon approval, your official C-11 registration letter and 17-digit Employer Code are issued.",
        },
        {
          title: "Portal Activation & Onboarding",
          description:
            "We help activate the ESIC Employer Portal login for employee registration and monthly filings.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote for guided ESI registration",
      governmentFeeNote:
        "₹0 government fee for ESIC establishment registration.",
      expectedTimeline:
        "Typically 5–10 working days after complete documentation, subject to portal verification.",
      disclaimer:
        "Verify current state-specific headcount thresholds and wage ceilings during consultation.",
    },
    faqs: [
      {
        question: "What is the current ESI wage ceiling?",
        answer:
          "Generally, employees earning gross monthly wages up to ₹21,000 (₹25,000 for persons with disabilities) are covered under ESI, subject to any revised government notifications.",
      },
      {
        question: "Does an employee stay covered if salary increases mid-cycle?",
        answer:
          "Usually an employee continues to remain covered until the end of the ongoing 6-month contribution period (April–September or October–March).",
      },
      {
        question: "What are the current ESI contribution rates for employers and employees?",
        answer:
          "Under standard notified rates, employers contribute 3.25% of gross wages and employees contribute 0.75% of gross wages (total 4.0%). Employees earning up to the prescribed low-wage exemption threshold are exempt from the employee share.",
      },
      {
        question: "What is the ESIC C-11 registration letter?",
        answer:
          "Form C-11 is the official registration confirmation issued by ESIC after approving an establishment application. It displays your 17-digit Employer Code and effective date of coverage.",
      },
    ],
    related: [
      "accounting/esi-returns",
      "accounting/pf-registration",
      "accounting/bookkeeping",
      "business-registration/private-limited",
    ],
  },
  {
    slug: "esi-returns",
    category: "accounting",
    title: "ESI Return & Monthly Filing",
    shortTitle: "ESI Return Filing",
    priority: 27,
    icon: "FileText",
    tagline:
      "Monthly ESIC contribution filing, employee IP number updates, challan generation, and compliance tracking.",
    metaTitle: "ESI Return Filing — Monthly ESIC Contributions | TaxSolver",
    metaDescription:
      "Monthly ESI return filing and ESIC contribution compliance in India. Employee IP number updates, wage sheet uploads, challan generation, and timely payments.",
    keywords: [
      "ESI return filing",
      "monthly ESIC contribution filing",
      "ESIC challan generation online",
      "ESI compliance service India",
      "ESI due date 15th",
      "IP number e-Pehchan update",
    ],
    overview: {
      heading: "What is ESI Return Filing?",
      paragraphs: [
        "Employers registered under ESIC must file monthly contribution details reporting each covered employee's working days and gross wages, and deposit the combined employee (0.75%) and employer (3.25%) contribution online before the 15th of the following month.",
        "Accurate monthly ESI filing keeps employees' cash and medical benefits uninterrupted, prevents double deductions, and protects the employer from statutory interest (12% p.a.) and damages under the ESI Act.",
      ],
      highlights: [
        "Monthly contribution calculation and Excel upload on ESIC portal",
        "New employee registration and e-Pehchan generation support",
        "Challan generation ahead of the statutory due date (15th)",
        "Clean archiving of monthly receipts for inspections",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs ESI Return Filing Services?",
      intro: "Applies to every employer holding an active 17-digit ESIC code:",
      items: [
        "Businesses with covered employees earning within the ESI wage ceiling.",
        "SMEs seeking bundled monthly PF + ESI payroll compliance.",
        "Employers resolving pending or delayed ESIC contribution months.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Monthly inputs required for accurate filing:",
      items: [
        "Active ESIC Employer Portal login credentials.",
        "Accurate monthly attendance/working days and gross wage sheet.",
        "Details of newly joined and exited employees.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Share monthly before the 10th:",
      groups: [
        {
          label: "Monthly Wage & Attendance Data",
          items: [
            "Employee-wise gross wages and total days worked",
            "New joinee KYC/family details (if IP number needs generation) and exit dates",
          ],
        },
        {
          label: "Prior Records",
          items: [
            "ESIC Employer Portal login credentials",
            "Previous month's paid challan receipt",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step monthly ESI filing process",
      intro: "Simple, reliable monthly compliance cycle:",
      steps: [
        {
          title: "Employee Master Updates",
          description:
            "We register new covered employees (generating Insurance Numbers) and update exit dates for leavers.",
        },
        {
          title: "Wage Upload & Contribution Check",
          description:
            "We upload the monthly contribution sheet and verify employee and employer contribution totals.",
        },
        {
          title: "Challan Generation & Payment",
          description:
            "We generate the ESIC challan and share it for direct payment through your bank portal before the 15th.",
        },
        {
          title: "Receipt Archiving",
          description:
            "Confirmed payment receipts and contribution summaries are shared for your payroll records.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom monthly retainer based on employee headcount (can bundle with PF)",
      governmentFeeNote:
        "No portal filing fee for timely returns. Monthly statutory contributions are paid directly by the employer via ESIC challan.",
      expectedTimeline:
        "Prepared within 1–2 working days of receiving monthly wage data, filed before the 15th of the following month.",
      disclaimer:
        "Confirm final monthly fee during consultation. Bundle discounts may be available when combined with PF filing and bookkeeping.",
    },
    faqs: [
      {
        question: "What is the monthly due date for ESI contribution payment?",
        answer:
          "Generally, monthly ESI contributions must be filed and deposited by the 15th of the following month.",
      },
      {
        question: "Are the half-yearly ESI returns still filed separately?",
        answer:
          "ESIC transitioned to online monthly contribution filing; maintaining accurate monthly uploads ensures records are updated across both contribution periods (April–September and October–March).",
      },
      {
        question: "What happens if an employer misses the 15th monthly ESI due date?",
        answer:
          "Delayed ESI contribution payments attract simple interest at 12% per annum for each day of delay, plus discretionary statutory damages depending on the length of default.",
      },
      {
        question: "Can we file a Nil ESI return if no covered employee worked during a month?",
        answer:
          "Yes. If you hold an active ESIC code with zero covered employees or zero wages in a month, a Nil contribution record should be marked on the ESIC portal to avoid non-compliance notices.",
      },
    ],
    related: [
      "accounting/esi-registration",
      "accounting/pf-returns",
      "accounting/bookkeeping",
      "income-tax/tds-return",
    ],
  },
];
