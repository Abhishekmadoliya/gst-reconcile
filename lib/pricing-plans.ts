export interface Plan {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  priceAnnual: number;
  priceMonthly: number;
  gstinLimit: number | "Unlimited";
  gstinDisplay: string;
  invoiceLimitMonthly: number | "Unlimited";
  invoiceDisplay: string;
  teamSeats: number | "Unlimited";
  seatsDisplay: string;
  features: string[];
  cta: string;
  popular: boolean;
  valueMath?: string;
  bg: string;
}

export interface Addon {
  id: string;
  name: string;
  unit: string;
  priceAnnual: number;
  priceMonthly: number;
  description: string;
  minQty: number;
  maxQty: number;
  step: number;
  badge?: string;
}

export const PRICING_PLANS: Plan[] = [
  {
    id: "practitioner",
    name: "Practitioner",
    tagline:
      "For solo tax practitioners, independent CAs & single-entity trading or manufacturing businesses.",
    priceAnnual: 9999,
    priceMonthly: 1199,
    gstinLimit: 5,
    gstinDisplay: "Up to 5 GSTINs",
    invoiceLimitMonthly: 3000,
    invoiceDisplay: "3,000 Invoices / month",
    teamSeats: 1,
    seatsDisplay: "1 Admin Seat",
    popular: false,
    cta: "Get Started with Practitioner",
    features: [
      "Up to 5 Active Client GSTINs",
      "3,000 Invoices reconciled / month",
      "Direct Excel/JSON GSTR-2B Upload + GSP Fetch",
      "Core 3-Tier Reconciliation Engine",
      "Multi-line invoice aggregation & CDNR credit notes",
      "HTML & Excel Statutory Notice / Workpaper generator",
      "Unlimited Excel & CSV export workpapers",
      "Email Customer Support",
    ],
    valueMath:
      "Entry tier equivalent to ₹833/mo with up to 5 active client GSTINs and core GSTR-2B matching.",
    bg: "bg-[#f9e5e1] [background-image:repeating-linear-gradient(0deg,transparent_0_36px,rgba(150,130,130,0.10)_37px_38px),repeating-linear-gradient(90deg,transparent_0_36px,rgba(150,130,130,0.10)_37px_38px)]",
  },
  {
    id: "growth",
    name: "Growth Desk",
    badge: "Recommended for CA Firms",
    tagline:
      "Tailored for Chartered Accountants & multi-client practices automating ITC audits and vendor chase.",
    priceAnnual: 24999,
    priceMonthly: 2799,
    gstinLimit: 25,
    gstinDisplay: "Up to 25 GSTINs",
    invoiceLimitMonthly: 20000,
    invoiceDisplay: "20,000 Invoices / month",
    teamSeats: 3,
    seatsDisplay: "3 Team Seats (CA + Articles)",
    popular: true,
    cta: "Choose Growth Desk",
    features: [
      "Up to 25 Client GSTINs included",
      "20,000 Invoices reconciled / month",
      "Automated Vendor Follow-up System (Email notices)",
      "Real-time CA Event Logs (Notice dispatch & recon complete)",
      "Supplier Health Scorecard & At-Risk ITC Default ranking",
      "Head Mismatch Detection (IGST vs CGST/SGST)",
      "Section 17(5) Ineligible Blocked ITC isolation",
      "Auto-prefilled GSTR-3B Table 4 draft & 2B vs 3B Check",
      "GSTR-1 Outward Sales vs Portal Reconciliation",
      "Priority Email Support",
    ],
    valueMath:
      "Built for multi-client CA desks managing up to 25 GSTINs with supplier follow-ups and 3 seats.",
    bg: "bg-[#dce7ff] [background-image:radial-gradient(circle,rgba(90,115,170,0.18)_1.5px,transparent_2px)] [background-size:18px_18px]",
  },
  {
    id: "payg",
    name: "Pay-As-You-Use",
    badge: "Prepaid Credits",
    tagline:
      "Pay only when you reconcile. 1 Credit = ₹1. Ideal for GSTR-2B fetch & reconciliation without annual lock-in.",
    priceAnnual: 0,
    priceMonthly: 0,
    gstinLimit: 25,
    gstinDisplay: "Up to 25 GSTINs",
    invoiceLimitMonthly: 0,
    invoiceDisplay: "20 Credits / Recon (₹20)",
    teamSeats: 1,
    seatsDisplay: "1 Admin Seat",
    popular: false,
    cta: "Buy Recon Credits",
    features: [
      "1 Credit = ₹1 (No annual lock-in or expiry)",
      "Pay 20 Credits (₹20) per GSTR-2B + Reconciliation",
      "Top up exact minimum or bulk credits anytime",
      "Portal OTP + Direct Excel/JSON GSTR-2B Fetch",
      "Core 3-Tier Reconciliation Engine",
      "Multi-line invoice aggregation & CDNR credit notes",
      "Unlimited Excel & CSV export workpapers",
      "Scoped to GSTR-2B Fetch + Reconciliation only",
    ],
    valueMath:
      "Prepaid wallet at ₹1/credit — pay only when running GSTR-2B fetch & reconciliation.",
    bg: "bg-[#dff5f8] [background-image:repeating-linear-gradient(0deg,transparent_0_22px,rgba(100,160,170,0.10)_23px_24px),repeating-linear-gradient(90deg,transparent_0_22px,rgba(100,160,170,0.10)_23px_24px)]",
  },
  // {
  //   id: "corporate",
  //   name: "Corporate Shield",
  //   tagline: "For mid-market enterprises, multi-branch corporations & corporate finance controllers.",
  //   priceAnnual: 59999,
  //   priceMonthly: 6499,
  //   gstinLimit: 75,
  //   gstinDisplay: "Up to 75 GSTINs",
  //   invoiceLimitMonthly: 75000,
  //   invoiceDisplay: "75,000 Invoices / month",
  //   teamSeats: 8,
  //   seatsDisplay: "8 Corporate Seats with RBAC",
  //   popular: false,
  //   cta: "Choose Corporate Shield",
  //   features: [
  //     "Up to 75 GSTINs across states",
  //     "75,000 Invoices reconciled / month",
  //     "Everything in Growth Desk",
  //     "Multi-GSTIN Batch Reconciliation (up to 25 per run)",
  //     "Rule 37 180-Day Aging & Cross-Period Rollover Ledger",
  //     "PAN-level branch GSTIN mismatch detection",
  //     "Tally Prime, SAP, Zoho & Marg ERP import presets",
  //     "GSTR-3B Table 4 change-log audit trail",
  //     "Owner & Staff multi-user team access",
  //     "Dedicated Account Manager & Priority Onboarding"
  //   ],
  //   valueMath: "Designed for multi-branch corporate finance teams managing up to 75 GSTINs with RBAC & audit trails."
  // },
  // {
  //   id: "enterprise",
  //   name: "Enterprise GSP",
  //   tagline: "For national conglomerates, retail networks & high-volume accounting shared service centers.",
  //   priceAnnual: 129999,
  //   priceMonthly: 14999,
  //   gstinLimit: "Unlimited",
  //   gstinDisplay: "Unlimited GSTINs",
  //   invoiceLimitMonthly: 200000,
  //   invoiceDisplay: "2,00,000+ Invoices / month",
  //   teamSeats: "Unlimited",
  //   seatsDisplay: "Unlimited Team Seats",
  //   popular: false,
  //   cta: "Deploy Enterprise GSP",
  //   features: [
  //     "Unlimited GSTINs & Entities",
  //     "2,00,000+ Invoices / month (Scalable)",
  //     "GST Suvidha Provider (GSP) & IMS API Integration",
  //     "Custom tolerance & ledger reconciliation rules",
  //     "WhatsApp Vendor Notice Credits & BSP Integration",
  //     "Dedicated Cloud Infrastructure or On-Prem deployment",
  //     "Custom ERP Integration & Priority Engineering Support",
  //     "24x7 Priority Hotline & dedicated Solution Architect"
  //   ],
  //   valueMath: "Turnkey enterprise setup with dedicated compliance infrastructure and ERP integration."
  // }
];

export const PRICING_ADDONS: Addon[] = [
  {
    id: "addon_gstin",
    name: "Additional GSTIN Bucket",
    unit: "Pack of 5 GSTINs",
    priceAnnual: 5000,
    priceMonthly: 500,
    description:
      "₹1,000 / GSTIN / year (Sold in packs of 5 for ₹5,000). Expand your portfolio with 5 extra active GSTIN slots.",
    minQty: 0,
    maxQty: 20,
    step: 1,
    badge: "5 GSTINs / Pack",
  },
  {
    id: "addon_invoices",
    name: "Invoice Volume Recharge",
    unit: "+10,000 Invoices Bucket",
    priceAnnual: 1499,
    priceMonthly: 1499,
    description:
      "₹1,499 for an additional 10,000 invoices. Full rollover allowed within your active subscription period.",
    minQty: 0,
    maxQty: 20,
    step: 1,
    badge: "+10k Invoices",
  },
  {
    id: "addon_whatsapp",
    name: "WhatsApp Follow-up Credits",
    unit: "1,500 WhatsApp Messages",
    priceAnnual: 1499,
    priceMonthly: 1499,
    description:
      "Standard email is free. ₹1,499 for 1,500 WhatsApp notices (~₹1/msg) for direct supplier reminders.",
    minQty: 0,
    maxQty: 20,
    step: 1,
    badge: "1,500 Notices",
  },
];

export function formatINR(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
}

export function getPlanById(id?: string): Plan {
  return PRICING_PLANS.find((p) => p.id === id) || PRICING_PLANS[1]; // default Growth Desk
}

export const PRICING_FAQS = [
  {
    q: "Can my firm claim 18% Input Tax Credit (ITC) on this TaxSolver subscription?",
    a: "Yes, absolutely. TaxSolver provides standard GST tax invoices with your firm's GSTIN included. You can claim full 18% ITC on your GSTR-3B filings under HSN/SAC code 998313 (Information Technology and Cloud Software Services).",
  },
  {
    q: "What happens if our CA practice outgrows the 25 GSTIN limit on Growth Desk?",
    a: "You do NOT need to upgrade to the Corporate plan immediately. You can simply add 'Additional GSTIN Buckets' (packs of 5 GSTINs for ₹5,000/year, i.e., ₹1,000/GSTIN/yr) at any time during checkout or directly from your firm settings.",
  },
  {
    q: "Do unused invoice volumes roll over to the next month?",
    a: "Yes. In the Growth Desk and Corporate plans, extra invoice recharges have full rollover validity throughout your 1-year active subscription cycle so you never lose paid credits during off-peak tax periods.",
  },
  {
    q: "How does the Automated Vendor Follow-up System work?",
    a: "When a reconciliation run detects missing or mismatched invoices, TaxSolver automatically compiles an itemized discrepancy schedule citing Section 16(2)(aa) of the CGST Act, 2017 and Rule 36(4). You can review and dispatch statutory notices to the supplier's registered email with one click, and track response status in real-time.",
  },
  {
    q: "What payment methods are supported via Razorpay?",
    a: "We support all major Indian business payment channels via Razorpay: Corporate Net Banking (all major banks), UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Cards (Visa, MasterCard, RuPay), and Corporate credit lines.",
  },
];
