import type { ServiceCategory } from "./types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "gst",
    name: "GST Services",
    shortName: "GST Services",
    icon: "IndianRupee",
    tagline:
      "End-to-end GST registration, monthly/quarterly return filing, refunds, and notice reply assistance for Indian businesses and CAs.",
    description:
      "From getting your new GSTIN to handling complex DRC-01/ASMT-10 notices and recovering blocked Input Tax Credit refunds.",
    metaTitle: "GST Services - Registration, Filing, Refunds & Notice Reply | TaxSolver",
    metaDescription:
      "Professional GST services in India: GST registration, GSTR-1 & GSTR-3B return filing, GST refund claims, and expert GST notice reply drafting.",
    keywords: [
      "GST services India",
      "GST registration consultant",
      "GST return filing service",
      "GST notice reply",
      "GST refund assistance",
    ],
    overview: [
      "Managing Goods and Services Tax (GST) compliance accurately is essential to protect your working capital, avoid Section 50 interest penalties, and keep your GSTIN active.",
      "Alongside TaxSolver's automated GSTR-2B reconciliation software, our tax professionals assist businesses, startups, and practitioners with registrations, timely return filings, refund applications, and department notice replies.",
    ],
    highlights: [
      "Assistance from initial GSTIN registration to ongoing monthly/quarterly compliance",
      "Reconciliation-first return filing backed by GSTR-2B matching",
      "Structured documentation and drafting for GST notices and refund applications",
      "Dedicated support for proprietorships, firms, LLPs, and private limited companies",
    ],
    ctaText: "Discuss your GST compliance requirements with a tax professional.",
  },
  {
    slug: "income-tax",
    name: "Income Tax Services",
    shortName: "Income Tax",
    icon: "Calculator",
    tagline:
      "Accurate ITR filing, income tax refunds, notice responses, and TDS/TCS compliance for individuals, professionals, and businesses.",
    description:
      "Stay compliant with Income Tax Act obligations with expert return preparation, TDS/TCS filings, and timely representation for notices.",
    metaTitle: "Income Tax Services - ITR Filing, Refunds, TDS/TCS & Notices | TaxSolver",
    metaDescription:
      "Income tax consultation services in India: ITR filing, income tax refund tracking, notice replies, TDS return filing, and TCS return filing.",
    keywords: [
      "income tax services India",
      "ITR filing consultant",
      "TDS return filing service",
      "TCS return filing",
      "income tax notice reply",
    ],
    overview: [
      "Income tax compliance covers more than an annual return. Businesses and salaried professionals must reconcile AIS/TIS and Form 26AS, file quarterly TDS/TCS returns on time, and respond promptly to e-Verification or defective return notices.",
      "TaxSolver helps individuals, freelancers, LLPs, and corporate taxpayers prepare accurate filings and resolve pending refund or notice issues systematically.",
    ],
    highlights: [
      "ITR preparation for salaried individuals, businesses, and professionals",
      "Pre-filing reconciliation with Form 26AS, AIS, and TIS",
      "Quarterly TDS (24Q, 26Q, 27Q) and TCS (27EQ) return filing support",
      "Timely response drafting for Section 139(9), 143(1), and 148/142(1) notices",
    ],
    ctaText: "Need help with ITR, TDS/TCS, or an income tax notice?",
  },
  {
    slug: "business-registration",
    name: "Business Registration",
    shortName: "Business Registration",
    icon: "Building2",
    tagline:
      "Register the right business structure — from Proprietorship and Udyam to LLP, Private Limited Company, and Society registration.",
    description:
      "Get guided assistance with entity selection, name approval, document preparation, and statutory incorporation filings across India.",
    metaTitle: "Business Registration Services in India | TaxSolver",
    metaDescription:
      "Register your business in India: Proprietorship, Partnership Firm, LLP, Private Limited Company, Society, and MSME/Udyam registration support.",
    keywords: [
      "business registration India",
      "private limited company registration",
      "LLP registration",
      "MSME Udyam registration",
      "proprietorship registration",
    ],
    overview: [
      "Choosing the right legal structure impacts your tax rate, liability protection, funding readiness, and annual compliance burden.",
      "We help founders, traders, NGOs, and family businesses complete registrations smoothly — from initial documentation through certificate issuance and post-incorporation tax setup.",
    ],
    highlights: [
      "Guidance on selecting between Proprietorship, Partnership, LLP, and Pvt Ltd",
      "Assistance with SPICe+, FiLLiP, deed drafting, and Udyam filings",
      "Complete checklist of identity, address, and office proof requirements",
      "Seamless transition to GST, PAN/TAN, and ongoing bookkeeping compliance",
    ],
    ctaText: "Unsure which business structure fits your goals? Talk to us.",
  },
  {
    slug: "licences",
    name: "Licences & Registrations",
    shortName: "Licences & Registrations",
    icon: "Award",
    tagline:
      "Essential statutory licences and identifiers including Trademark, FSSAI, PAN, TAN, IEC, and Digital Signature Certificates (DSC).",
    description:
      "Protect your brand, enable food or import/export operations, and obtain essential tax identities with guided documentation support.",
    metaTitle: "Licences & Registrations - Trademark, FSSAI, PAN, TAN, IEC & DSC | TaxSolver",
    metaDescription:
      "Apply for essential Indian business licences and registrations: Trademark, FSSAI licence, PAN card, TAN registration, IEC code, and DSC.",
    keywords: [
      "business licences India",
      "trademark registration",
      "FSSAI licence",
      "IEC registration",
      "TAN registration",
      "DSC digital signature",
    ],
    overview: [
      "Beyond entity incorporation, operating legally in India often requires specific registrations — whether you are launching a food brand, protecting your logo, exporting goods, deducting TDS, or signing MCA/GST filings digitally.",
      "Our team streamlines application filing, class/category selection, and documentation so you avoid rejections and delays.",
    ],
    highlights: [
      "Brand protection via Trademark filing and class selection assistance",
      "FSSAI Basic, State, and Central registration guidance for food businesses",
      "Fast-tracked documentation support for PAN, TAN, IEC, and Class 3 DSC",
      "Clear status updates from application submission to certificate receipt",
    ],
    ctaText: "Get help identifying the exact licences your business needs.",
  },
  {
    slug: "accounting",
    name: "Accounting & Compliance",
    shortName: "Accounting & Compliance",
    icon: "BookOpen",
    tagline:
      "Ongoing bookkeeping, payroll statutory compliance, PF registration & returns, and ESI registration & returns for growing teams.",
    description:
      "Keep your books audit-ready and maintain timely EPFO/ESIC labour law compliance month after month.",
    metaTitle: "Accounting & Compliance - Bookkeeping, PF & ESI Services | TaxSolver",
    metaDescription:
      "Reliable accounting and statutory compliance services in India: bookkeeping, PF registration and return filing, ESI registration and return filing.",
    keywords: [
      "bookkeeping services India",
      "PF registration",
      "PF return filing",
      "ESI registration",
      "ESI return filing",
    ],
    overview: [
      "Clean accounting records and timely statutory filings form the backbone of any compliant business. Delayed bookkeeping causes tax mismatches, while missed PF or ESI deadlines trigger interest and damages.",
      "TaxSolver provides structured monthly bookkeeping and EPFO/ESIC registration and filing assistance tailored for SMEs and startups.",
    ],
    highlights: [
      "Regular ledger maintenance, bank reconciliation, and financial summaries",
      "EPF (Provident Fund) employer registration and monthly ECR return filing",
      "ESIC establishment registration and half-yearly/monthly return compliance",
      "Aligned with your GST and Income Tax filing calendar",
    ],
    ctaText: "Simplify your monthly bookkeeping, PF, and ESI compliance.",
  },
];
