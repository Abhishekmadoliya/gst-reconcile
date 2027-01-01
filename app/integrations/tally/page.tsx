import type { Metadata } from "next";
import { LineChart } from "lucide-react";
import ErpGuideTemplate, {
  type ErpGuideConfig,
} from "@/components/integrations/ErpGuideTemplate";

export const metadata: Metadata = {
  title: "Tally Prime GSTR-2B Reconciliation Guide & Integration | TaxSolver",
  description:
    "Export Tally Prime & Tally ERP 9 Purchase Register or GSTR-2 columnar reports and reconcile against GSTR-2B without manual VLOOKUP formulas.",
  keywords: [
    "Tally Prime GST reconciliation",
    "Tally purchase register matching",
    "GSTR-2B Tally software",
    "automate Tally GST reconciliation",
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/integrations/tally",
  },
  openGraph: {
    title: "Tally Prime GSTR-2B Reconciliation Software | TaxSolver",
    description:
      "Step-by-step Tally Prime GSTR-2B reconciliation, columnar header mapping, and ITC mismatch detection.",
    type: "website",
    url: "https://www.taxsolver.in/integrations/tally",
    images: ["/og-image.jpg"],
  },
};

const tallyConfig: ErpGuideConfig = {
  slug: "tally",
  erpName: "Tally Prime & Tally ERP 9",
  erpShortLabel: "Tally Prime",
  accentClass: "bg-indigo-500/10 text-indigo-500",
  icon: <LineChart className="h-8 w-8" />,
  h1: "GSTR-2B Reconciliation for Tally Prime & Tally ERP 9",
  intro:
    "Export your columnar Purchase Register or GSTR-2 voucher report directly from Tally Prime and match supplier GSTINs, invoice numbers, and IGST/CGST/SGST splits against portal GSTR-2B without reformatting columns.",
  ctaLabel: "Connect Tally with TaxSolver",
  overviewTitle: "Why Tally Purchase Registers Need Normalization Before GSTR-2B Matching",
  overviewParagraphs: [
    "In most Indian CA firms and SMEs, Tally Prime records supplier bills using internal voucher numbers alongside Supplier Invoice Numbers, splits ledgers across multiple tax rates (such as 5%, 12%, 18%, and 28%), and often appends round-off ledgers or freight charges on separate rows.",
    "When tax teams run strict Excel VLOOKUP formulas between a raw Tally columnar export and GSTR-2B JSON/Excel files, legitimate Input Tax Credit frequently appears as missing due to minor invoice delimiter differences (for example, recording INV-042 instead of INV/26/042), party name abbreviations (M/S prefix vs GST legal trade name), or multi-line tax aggregation.",
    "TaxSolver includes a dedicated Tally preset that normalizes Tally Prime and Tally ERP 9 columnar purchase exports automatically, aggregates multi-rate tax rows into single invoice totals matching GSTR-2B, isolates blocked credits, and separates actionable supplier non-filers from formatting discrepancies.",
  ],
  exportMenuPath:
    "Gateway of Tally > Display More Reports > Account Books > Purchase Register > [Select Month] > F5 (Columnar) > Alt+E (Export Excel)",
  exportSteps: [
    "Open the target client company in Tally Prime (or Tally ERP 9) and set the period (for example, 1st April to 30th April or the full quarter for QRMP).",
    "Navigate to Purchase Register (or Statutory Reports > GST Reports > GSTR-2), press F5 for Columnar view, and ensure Supplier Invoice No., Supplier Invoice Date, Party GSTIN/UIN, and tax ledgers (IGST, CGST, SGST, Cess) are enabled via F12 Configuration.",
    "Press Ctrl+E / Alt+E to export the report as Microsoft Excel (.xlsx) with default columnar headers preserved—do not merge or delete columns manually.",
    "Upload the exported .xlsx file directly alongside your portal GSTR-2B JSON or Excel file in TaxSolver using the Tally preset or Auto-Detect mode.",
  ],
  workflowSteps: [
    {
      title: "1. Export from Tally Prime",
      description:
        "Download the monthly or quarterly Columnar Purchase Register or GSTR-2 report from Tally as an .xlsx spreadsheet.",
    },
    {
      title: "2. Drop Raw Sheet into TaxSolver",
      description:
        "The Tally preset automatically maps Vch No. / Supplier Inv No., Particulars, Party GSTIN, Gross Total, and CGST/SGST/IGST columns.",
    },
    {
      title: "3. Reconcile & Export Audit Draft",
      description:
        "Match against live GSP-fetched or downloaded GSTR-2B data, isolate missing supplier credits, and export GSTR-3B Table 4 workpapers.",
    },
  ],
  mappingRows: [
    {
      erpHeader: "Party GSTIN / GSTIN/UIN",
      gstr2bField: "ctin (Supplier GSTIN)",
      handlingNote: "Uppercased and validated against 15-character GSTIN format; flags invalid or unregistered vendor rows.",
    },
    {
      erpHeader: "Particulars",
      gstr2bField: "trdnm (Legal / Trade Name)",
      handlingNote: "Used for secondary verification when matching supplier trade names against portal registration metadata.",
    },
    {
      erpHeader: "Vch No. / Supplier Inv. No.",
      gstr2bField: "inum (Invoice Number)",
      handlingNote: "Strips slashes, hyphens, spaces, and leading zeros with Levenshtein tolerance to bridge entry typos.",
    },
    {
      erpHeader: "Date",
      gstr2bField: "idt (Invoice Date)",
      handlingNote: "Handles dd-mmm-yy Tally date cells alongside GSTN dd-mm-yyyy date formats.",
    },
    {
      erpHeader: "Integrated / Central / State Tax",
      gstr2bField: "igst / cgst / sgst",
      handlingNote: "Detects intra-state vs inter-state Place of Supply head mismatches and rounding variances up to configured rupee limits.",
    },
  ],
  pitfalls: [
    {
      title: "Voucher Number Exported Instead of Supplier Invoice Number",
      issue:
        "By default, Tally's plain Purchase Register displays your internal sequential Voucher No. (e.g., PUR/019) rather than the vendor's actual Tax Invoice No., causing every invoice to fail exact matching.",
      resolution:
        "TaxSolver's Tally preset checks Supplier Invoice No. columns first and alerts you immediately in column mapping if an export only contains internal voucher numbers.",
    },
    {
      title: "Multi-Rate Line Splits & Round-Off Ledgers",
      issue:
        "An invoice containing both 12% and 18% HSN items or ₹0.45 round-off entries can cause duplicate-row headaches or decimal mismatch alerts in Excel.",
      resolution:
        "TaxSolver groups tax heads per Supplier GSTIN + Invoice Number and applies rupee tolerance thresholds so genuine ₹1 rounding differences are cleanly categorized.",
    },
    {
      title: "Debit Notes & Credit Notes Entered with Positive Signs",
      issue:
        "Reconciling vendor credit notes recorded in Tally Debit Note vouchers requires matching against GSTN's CDNR negative ITC section.",
      resolution:
        "Credit/Debit notes are isolated cleanly so reversed credits are netted before computing final eligible ITC for GSTR-3B Table 4.",
    },
  ],
  faqs: [
    {
      question: "Do I need Tally Connector or TDL customization to use TaxSolver?",
      answer:
        "No. TaxSolver reads standard Excel (.xlsx) exports straight from Tally Prime and Tally ERP 9 without installing third-party TCP/TDL plugins inside Tally.",
    },
    {
      question: "Which Tally report works better: Purchase Register Columnar or GSTR-2?",
      answer:
        "Both work well. The Columnar Purchase Register (with Party GSTIN and Supplier Invoice No. toggled ON in F12) is widely preferred by CA firms because it includes non-GST expenses and round-off ledgers cleanly in one sheet.",
    },
    {
      question: "Can I test a Tally purchase sheet without logging in?",
      answer:
        "Yes. Use our free GSTR-2B reconciliation utility with the Tally preset—uploaded spreadsheets are matched statelessly over HTTPS and never stored in a database.",
    },
  ],
};

export default function TallyIntegrationPage() {
  return <ErpGuideTemplate config={tallyConfig} />;
}
