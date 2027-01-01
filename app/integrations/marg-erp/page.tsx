import type { Metadata } from "next";
import { Layers } from "lucide-react";
import ErpGuideTemplate, {
  type ErpGuideConfig,
} from "@/components/integrations/ErpGuideTemplate";

export const metadata: Metadata = {
  title: "Marg ERP GSTR-2B Reconciliation Guide | TaxSolver",
  description:
    "Reconcile high-volume Marg ERP 9+ pharma, FMCG, and retail purchase bill registers against GSTR-2B statements without Excel crashes.",
  keywords: [
    "Marg ERP GST reconciliation",
    "Marg ERP 9+ GSTR-2B matching",
    "pharma distributor GST reconciliation",
    "Marg purchase register Excel GSTR-2B",
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/integrations/marg-erp",
  },
  openGraph: {
    title: "Marg ERP GSTR-2B Reconciliation Software | TaxSolver",
    description:
      "Fast GSTR-2B reconciliation for Marg ERP pharma, FMCG distributor, and retail purchase registers.",
    type: "website",
    url: "https://www.taxsolver.in/integrations/marg-erp",
    images: ["/og-image.jpg"],
  },
};

const margConfig: ErpGuideConfig = {
  slug: "marg-erp",
  erpName: "Marg ERP 9+",
  erpShortLabel: "Marg ERP",
  accentClass: "bg-emerald-500/10 text-emerald-500",
  icon: <Layers className="h-8 w-8" />,
  h1: "GSTR-2B Reconciliation for Marg ERP 9+",
  intro:
    "Pharmaceutical stockists, FMCG distributors, and retail chains running Marg ERP handle hundreds or thousands of supplier bills monthly across 5%, 12%, and 18% GST slabs. Reconcile Marg purchase exports against GSTR-2B cleanly.",
  ctaLabel: "Start Marg ERP Reconciliation",
  overviewTitle: "Solving High-Volume Distributor GST Reconciliation in Marg ERP",
  overviewParagraphs: [
    "Marg ERP 9+ is the backbone of Indian pharma wholesale, chemist retail, and FMCG distribution—where tight working capital margins depend directly on recovering full Input Tax Credit every month without missing supplier filings or facing Rule 88D notices.",
    "Raw Marg GST Purchase Register exports frequently carry invoice-level GST splits across tax slabs, scheme/discount adjustments, and supplier credit notes (expiry, breakage, or rate-difference CNs). Matching thousands of Marg voucher rows against GSTR-2B using Excel VLOOKUPs is slow and prone to missed invoices whenever distributor bill numbers omit leading zeros or stockist prefixes.",
    "TaxSolver's Marg ERP preset recognizes Marg column headers (Bill No, Bill Date, Party Name, GST No, Taxable Amt, IGST Amt, CGST Amt, SGST Amt, Bill Amount), normalizes distributor invoice numbers with fuzzy tolerance, and groups supplier defaults cleanly for vendor follow-ups before payment release.",
  ],
  exportMenuPath:
    "Marg ERP 9+ > GST > GSTR-2 / GST Purchase Summary > Select Period > Export to Excel (.xlsx / .csv)",
  exportSteps: [
    "Open Marg ERP 9+ and go to the GST menu > GST Registers / GSTR-2 (or Daily Reports > Purchase Book > GST Summary).",
    "Filter by the required return month or quarter and ensure Bill No, Bill Date, Party Name, supplier GST No, Taxable Amt, IGST Amt, CGST Amt, SGST Amt, and Bill Amount appear cleanly.",
    "Export the report to Excel or CSV—avoid stripping supplier GST numbers or combining debit/credit notes incorrectly.",
    "Upload the Marg export alongside your downloaded GSTR-2B JSON or Excel file in TaxSolver and pick the Marg preset.",
  ],
  workflowSteps: [
    {
      title: "1. Export Marg Purchase List",
      description:
        "Download the monthly GST Purchase Bill register or GSTR-2 Excel summary directly from Marg ERP 9+.",
    },
    {
      title: "2. Normalize Tax Slabs & Prefixes",
      description:
        "TaxSolver's Marg preset aggregates multi-slab bill lines and normalizes distributor invoice prefixes automatically.",
    },
    {
      title: "3. Protect Distributor Margins",
      description:
        "Spot non-filing stockists before settling vendor payments and compile accurate GSTR-3B Table 4 claim schedules.",
    },
  ],
  mappingRows: [
    {
      erpHeader: "GST No",
      gstr2bField: "ctin (Supplier GSTIN)",
      handlingNote: "Matches 15-character supplier GSTINs across pharma/FMCG stockist accounts.",
    },
    {
      erpHeader: "Party Name",
      gstr2bField: "trdnm (Supplier Trade Name)",
      handlingNote: "Pairs supplier trade names in mismatch summaries and automated notice schedules.",
    },
    {
      erpHeader: "Bill No",
      gstr2bField: "inum (Supplier Invoice No.)",
      handlingNote: "Strips hyphens, slashes, financial-year prefixes, and leading zeros with fuzzy comparison.",
    },
    {
      erpHeader: "Bill Date",
      gstr2bField: "idt (Invoice Date)",
      handlingNote: "Aligns Marg invoice dates with GSTR-2B filing periods, flagging delayed prior-month bills.",
    },
    {
      erpHeader: "Taxable Amt / IGST Amt / CGST Amt / SGST Amt",
      gstr2bField: "txval & GST Components",
      handlingNote: "Aggregates 5%/12%/18% HSN slab rows per invoice and checks rounding variances.",
    },
  ],
  pitfalls: [
    {
      title: "Pharma Expiry & Breakage Credit Notes Matching in Wrong Period",
      issue:
        "Manufacturers and C&F agents often issue credit notes (CDNR) in a later month than the stockist's debit note booking in Marg, creating temporary ITC mismatches.",
      resolution:
        "TaxSolver separates credit/debit notes cleanly in discrepancy filters so distributors can reconcile supplier CN dates before reducing Table 4 ITC.",
    },
    {
      title: "Multi-Row HSN Slab Breakdowns per Bill Number",
      issue:
        "Pharma invoices frequently split medicines (5% or 12%) and supplements/cosmetics (18%) onto multiple rows under the same Bill No.",
      resolution:
        "TaxSolver rolls up multiple tax-slab lines sharing the same GST No + Bill No into the unified invoice total shown in GSTR-2B.",
    },
    {
      title: "Zero-Padded Invoice Numbers from Billing Software",
      issue:
        "A stockist may issue invoice MH000482 while Marg records 482, causing exact Excel matches to fail completely.",
      resolution:
        "Levenshtein and leading-zero normalization flags zero-padded invoice pairs automatically for fast verification.",
    },
  ],
  faqs: [
    {
      question: "Can TaxSolver handle Marg ERP exports with thousands of pharma invoices?",
      answer:
        "Yes. TaxSolver processes multi-thousand-row Marg spreadsheets reliably without Excel formula lag or memory lockups.",
    },
    {
      question: "Does the Marg preset handle both CGST+SGST intra-state and IGST inter-state purchases?",
      answer:
        "Yes. All three tax heads (IGST Amt, CGST Amt, SGST Amt) are ingested separately and cross-checked against GSTR-2B head-by-head.",
    },
    {
      question: "Should I upload Marg PDF prints or Excel/CSV exports?",
      answer:
        "Export your Marg Purchase Summary or GSTR-2 Register as Excel (.xlsx/.xls) or CSV for structured column matching against GSTR-2B JSON or Excel.",
    },
  ],
};

export default function MargErpIntegrationPage() {
  return <ErpGuideTemplate config={margConfig} />;
}
