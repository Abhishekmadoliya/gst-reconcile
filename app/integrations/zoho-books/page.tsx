import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import ErpGuideTemplate, {
  type ErpGuideConfig,
} from "@/components/integrations/ErpGuideTemplate";

export const metadata: Metadata = {
  title: "Zoho Books GSTR-2B Reconciliation Guide & Integration | TaxSolver",
  description:
    "Export Zoho Books Bill Details or GSTR-2 vendor bill reports and reconcile them cleanly against government GSTR-2B JSON/Excel files.",
  keywords: [
    "Zoho Books GST reconciliation",
    "Zoho Books GSTR-2B matching",
    "Zoho Bill Details purchase register",
    "reconcile Zoho vendor bills GST",
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/integrations/zoho-books",
  },
  openGraph: {
    title: "Zoho Books GSTR-2B Reconciliation Software | TaxSolver",
    description:
      "Automated GSTR-2B reconciliation workflow for Zoho Books Bill Details exports.",
    type: "website",
    url: "https://www.taxsolver.in/integrations/zoho-books",
    images: ["/og-image.jpg"],
  },
};

const zohoConfig: ErpGuideConfig = {
  slug: "zoho-books",
  erpName: "Zoho Books",
  erpShortLabel: "Zoho Books",
  accentClass: "bg-blue-500/10 text-blue-500",
  icon: <BookOpen className="h-8 w-8" />,
  h1: "GSTR-2B Reconciliation for Zoho Books",
  intro:
    "Export vendor Bill Details or Purchase by Vendor spreadsheets from Zoho Books and reconcile them directly against GSTR-2B—catching invoice formatting variations, vendor credit notes, and missed supplier GSTR-1 filings.",
  ctaLabel: "Start Zoho Books Reconciliation",
  overviewTitle: "Bridging Zoho Books Vendor Bills with GSTN GSTR-2B Rules",
  overviewParagraphs: [
    "Cloud-first businesses and startup finance teams rely on Zoho Books to record vendor bills, expenses, and recurring SaaS invoices. However, Zoho's native Bill Details CSV/XLSX export separates line-item tax splits, vendor GSTIN fields, and Vendor Credits in a layout that differs noticeably from GSTN's GSTR-2B Excel workbook.",
    "Reconciling those exports manually in Google Sheets or Excel becomes tricky when accounting teams record Zoho internal Bill# fields instead of the supplier's tax invoice reference, when multi-line bills split 5% and 18% GST items across rows, or when overseas/RCM vendor bills must be separated from regular Section 16(2)(aa) B2B claims.",
    "TaxSolver's Zoho Books preset recognizes Zoho headers (Vendor GSTIN, Bill Number, Bill Date, Taxable Amount, IGST, CGST, SGST, Total) out of the box and compares them against portal GSTR-2B statements so CA teams can audit Table 4 eligibility cleanly before filing GSTR-3B.",
  ],
  exportMenuPath:
    "Zoho Books > Reports > Purchases & Expenses > Bill Details (or Taxes > GSTR-2 Report) > Export as XLSX / CSV",
  exportSteps: [
    "Log into your Zoho Books organization and select the exact reporting month or quarter under Reports > Purchases & Expenses > Bill Details (or use your GST Return GSTR-2 Purchase export).",
    "Click Customize Report to confirm that Vendor GSTIN, Bill Number, Bill Date, Taxable Amount, IGST, CGST, SGST, Cess, and Total columns are included.",
    "Export the dataset as Microsoft Excel (.xlsx) or CSV. Keep Vendor Credits in a clear status or include credit note totals for accurate net ITC comparison.",
    "Drop your Zoho Books file and GST portal GSTR-2B file into TaxSolver and select the Zoho preset.",
  ],
  workflowSteps: [
    {
      title: "1. Export Zoho Bill Details",
      description:
        "Download your monthly Bill Details or GSTR-2 report from Zoho Books in Excel (.xlsx) or CSV format.",
    },
    {
      title: "2. Auto-Map Zoho Headers",
      description:
        "TaxSolver automatically maps Vendor GSTIN, Bill Number, Bill Date, Taxable Amount, and IGST/CGST/SGST fields.",
    },
    {
      title: "3. Audit ITC & Chase Vendors",
      description:
        "Review matched credits, amount/head variances, and unfiled vendor invoices, then export audit-ready reconciliation workpapers.",
    },
  ],
  mappingRows: [
    {
      erpHeader: "Vendor GSTIN",
      gstr2bField: "ctin (Supplier GSTIN)",
      handlingNote: "Matches 15-digit supplier GSTIN while flagging Unregistered / Composition vendor bills separately.",
    },
    {
      erpHeader: "Vendor Name",
      gstr2bField: "trdnm (Supplier Trade Name)",
      handlingNote: "Cross-checked for vendor reporting consistency in mismatch & follow-up summaries.",
    },
    {
      erpHeader: "Bill Number",
      gstr2bField: "inum (Supplier Invoice No.)",
      handlingNote: "Normalizes prefixes, slashes, hyphens, and zero-padding (e.g., ZB/2026/014 vs ZB-14).",
    },
    {
      erpHeader: "Bill Date",
      gstr2bField: "idt (Invoice Date)",
      handlingNote: "Supports ISO YYYY-MM-DD and Zoho DD/MM/YYYY date formatting with cross-month filing checks.",
    },
    {
      erpHeader: "IGST / CGST / SGST / Cess",
      gstr2bField: "Tax Head Components",
      handlingNote: "Aggregates multi-item bill rows and identifies Place of Supply IGST vs CGST+SGST mismatches.",
    },
  ],
  pitfalls: [
    {
      title: "Unregistered Expense Entries Mixed with B2B Bills",
      issue:
        "Zoho Books Bill Details exports may include petty cash or unregistered supplier bills with blank Vendor GSTIN columns alongside registered B2B purchases.",
      resolution:
        "Rows lacking valid supplier GSTINs are isolated in ingestion warnings so they never distort your legitimate GSTR-2B vs Purchase Register match percentage.",
    },
    {
      title: "Place of Supply Recorded Differently from Vendor GSTR-1",
      issue:
        "If an out-of-state hotel or SaaS vendor files CGST + SGST under the supplier state while your Zoho entry books IGST (or vice versa), strict tax-head checks raise false alarms.",
      resolution:
        "TaxSolver flags Head Mismatch / POS variances explicitly so CAs can verify Section 17(5) or ineligible tax-head claims before submitting GSTR-3B.",
    },
    {
      title: "Delayed Vendor Filing & Cross-Period Carry-Forwards",
      issue:
        "Zoho bills dated in March or Q1 that a supplier uploads after the 11th/13th cutoff appear in the subsequent month's GSTR-2B.",
      resolution:
        "Cross-period review identifies invoices appearing in earlier/later tax periods so your team avoids duplicate ITC reversal or double-booking.",
    },
  ],
  faqs: [
    {
      question: "Should I export Bill Details or Expense Details from Zoho Books?",
      answer:
        "Always export Bill Details (or Zoho's GST GSTR-2 report) when available, as it retains clean Vendor GSTIN, Bill Number, Taxable Value, and split IGST/CGST/SGST tax columns.",
    },
    {
      question: "How does TaxSolver handle multi-item bills in Zoho Books?",
      answer:
        "When an exported Zoho spreadsheet contains multiple line rows sharing the same Vendor GSTIN and Bill Number, TaxSolver aggregates the tax values per invoice before matching against GSTR-2B.",
    },
    {
      question: "Does TaxSolver modify data inside my Zoho Books account?",
      answer:
        "No. TaxSolver works read-only on your exported Zoho spreadsheet or via reconciliation workpapers—your Zoho ledger balances are never altered.",
    },
  ],
};

export default function ZohoBooksIntegrationPage() {
  return <ErpGuideTemplate config={zohoConfig} />;
}
