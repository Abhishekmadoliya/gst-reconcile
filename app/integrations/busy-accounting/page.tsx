import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import ErpGuideTemplate, {
  type ErpGuideConfig,
} from "@/components/integrations/ErpGuideTemplate";

export const metadata: Metadata = {
  title: "Busy Accounting GSTR-2B Reconciliation Guide | TaxSolver",
  description:
    "Export Busy Accounting GST Purchase Registers (Columnar & Summary formats) and reconcile invoices, tax heads, and CDNR notes against GSTR-2B.",
  keywords: [
    "Busy accounting GST reconciliation",
    "Busy GSTR-2B match",
    "Busy purchase register Excel GSTR-2B",
    "CA Busy GST audit software",
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/integrations/busy-accounting",
  },
  openGraph: {
    title: "Busy Accounting GSTR-2B Reconciliation | TaxSolver",
    description:
      "Match Busy Accounting GST Purchase Reports against GSTR-2B JSON and Excel statements.",
    type: "website",
    url: "https://www.taxsolver.in/integrations/busy-accounting",
    images: ["/og-image.jpg"],
  },
};

const busyConfig: ErpGuideConfig = {
  slug: "busy-accounting",
  erpName: "Busy Accounting Software",
  erpShortLabel: "Busy Accounting",
  accentClass: "bg-amber-500/10 text-amber-500",
  icon: <Briefcase className="h-8 w-8" />,
  h1: "GSTR-2B Reconciliation for Busy Accounting",
  intro:
    "Export your GST Purchase Register or GSTR-2 report from Busy Accounting and match thousands of wholesale, trading, and manufacturing purchase vouchers against portal GSTR-2B without manual Excel VLOOKUPs.",
  ctaLabel: "Start Busy Reconciliation",
  overviewTitle: "Automating GSTR-2B Verification for Busy Accounting Traders & CAs",
  overviewParagraphs: [
    "Busy Accounting Software is widely adopted across Indian wholesale hubs, textile merchants, hardware distributors, and mid-size manufacturers. Busy generates comprehensive GST Purchase Reports featuring voucher numbers, Party trade names, GSTIN/UIN, invoice types, Taxable values, and Cess columns.",
    "Because Busy users frequently receive high volumes of B2B purchase bills across multiple GST slabs and state borders, manually aligning Busy's Purchase Register with GSTR-2B between the 14th and 20th creates significant review pressure—especially when checking whether a supplier accidentally uploaded a B2B invoice as B2C or omitted Cess/SGST columns.",
    "TaxSolver's Busy preset natively maps Busy's columnar header layout, catches delimiter or zero-padding variations in invoice numbers, isolates ineligible Section 17(5) entries, and organizes missing supplier filings into ready-to-send compliance follow-up lists.",
  ],
  exportMenuPath:
    "Busy > Display > GST Reports > GST Registers > Purchase Register (or GST Returns > GSTR-2) > Export Excel",
  exportSteps: [
    "Open Busy 18/21 and open the relevant company financial year. Ensure purchase vouchers have valid 15-character supplier GSTIN/UIN entries saved in party masters.",
    "Go to Display > GST Reports > GST Registers > Purchase Register, select Columnar format, and choose your reconciliation date range.",
    "Verify the report preview displays Vch No. / Bill No., Date, Party, GSTIN/UIN, Type, Taxable, IGST, CGST, SGST, Cess Amount, and Total Amount.",
    "Export directly to Excel (.xlsx) and upload alongside your official GSTN GSTR-2B JSON or Excel statement in TaxSolver.",
  ],
  workflowSteps: [
    {
      title: "1. Export Busy Purchase Register",
      description:
        "Download the Columnar GST Purchase Register or GSTR-2 spreadsheet from Busy 18/21 as an .xlsx file.",
    },
    {
      title: "2. Map Busy Voucher Columns",
      description:
        "TaxSolver's Busy preset recognizes GSTIN/UIN, Party, Vch No., Taxable, IGST, CGST, SGST, Cess Amount, and Total Amount automatically.",
    },
    {
      title: "3. Isolate Missing Vendor ITC",
      description:
        "Review Exact, Fuzzy, Amount Mismatch, and Missing-in-2B buckets, and prepare compliant GSTR-3B Table 4 drafts.",
    },
  ],
  mappingRows: [
    {
      erpHeader: "GSTIN/UIN",
      gstr2bField: "ctin (Supplier GSTIN)",
      handlingNote: "Validates 15-digit vendor GSTIN format and isolates unregistered purchase entries.",
    },
    {
      erpHeader: "Party",
      gstr2bField: "trdnm (Supplier Trade Name)",
      handlingNote: "Matches vendor display names cleanly for missing-2B supplier escalation schedules.",
    },
    {
      erpHeader: "Vch No. / Bill No.",
      gstr2bField: "inum (Invoice Number)",
      handlingNote: "Applies delimiter stripping and fuzzy matching to align variations such as B-26/008 vs 008.",
    },
    {
      erpHeader: "Date",
      gstr2bField: "idt (Invoice Date)",
      handlingNote: "Converts Indian DD-MM-YYYY Busy dates consistently against GSTR-2B JSON/Excel timestamps.",
    },
    {
      erpHeader: "Taxable / IGST / CGST / SGST / Cess Amount",
      gstr2bField: "txval & Tax Splits",
      handlingNote: "Verifies exact tax heads and flags IGST vs CGST+SGST classification errors.",
    },
  ],
  pitfalls: [
    {
      title: "Busy Voucher Type Grouping Mixes B2B with URD Purchases",
      issue:
        "Wholesale Busy registers frequently mix B2B registered supplier bills with Unregistered Dealer (URD) or Reverse Charge expenses in the same exported table.",
      resolution:
        "Entries without a valid supplier GSTIN are separated clearly with warnings so your GSTR-2B match summary reflects genuine Section 16(2)(aa) B2B eligibility.",
    },
    {
      title: "Trailing Spaces or Prefix Mismatches in Busy Bill Numbers",
      issue:
        "Operators often type supplier prefixes inconsistently across financial years (e.g., 25-26/104 vs 104), breaking standard VLOOKUP formulas.",
      resolution:
        "Levenshtein fuzzy normalization compares normalized invoice tokens against identical GSTIN + tax amounts so you review likely matches instead of chasing already-filed bills.",
    },
    {
      title: "Summary Totals Rows Appended at the Bottom of Busy Exports",
      issue:
        "Busy Excel exports include header banners and bottom Grand Total rows that trip rigid spreadsheets or custom scripts.",
      resolution:
        "TaxSolver's Excel parser detects the actual header row and skips non-transaction subtotal/grand-total summary lines safely.",
    },
  ],
  faqs: [
    {
      question: "Which versions of Busy Accounting work with TaxSolver?",
      answer:
        "Any Busy version (Busy 18, Busy 21, Standard, or Enterprise) capable of exporting a GST Purchase Register or GSTR-2 report to Excel (.xlsx/.xls) or CSV is supported.",
    },
    {
      question: "What if my Busy Purchase Register has both Supplier Bill No. and internal Voucher No.?",
      answer:
        "When exporting, include the original Supplier Bill No. / Purchase Bill No. column alongside Voucher No. If Busy defaults to Vch No., TaxSolver lets you remap the exact Bill No. column in two clicks.",
    },
    {
      question: "Does TaxSolver handle Cess columns from Busy GST reports?",
      answer:
        "Yes. The Busy preset maps Busy's Cess Amount column alongside IGST, CGST, and SGST so total ITC discrepancies reconcile completely.",
    },
  ],
};

export default function BusyIntegrationPage() {
  return <ErpGuideTemplate config={busyConfig} />;
}
