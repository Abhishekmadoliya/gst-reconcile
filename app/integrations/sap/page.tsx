import type { Metadata } from "next";
import { Building } from "lucide-react";
import ErpGuideTemplate, {
  type ErpGuideConfig,
} from "@/components/integrations/ErpGuideTemplate";

export const metadata: Metadata = {
  title: "SAP GSTR-2B Reconciliation Guide & Integration | TaxSolver",
  description:
    "Match SAP Business One, SAP ECC, and SAP S/4HANA A/P Invoice purchase dumps against GSTR-2B across pan-India corporate GSTINs.",
  keywords: [
    "SAP GST reconciliation",
    "SAP Business One GSTR-2B",
    "SAP S4HANA GSTR-2B purchase register",
    "enterprise GST ITC audit software",
  ],
  alternates: {
    canonical: "https://www.taxsolver.in/integrations/sap",
  },
  openGraph: {
    title: "SAP GSTR-2B Reconciliation Software | TaxSolver",
    description:
      "Enterprise-grade GSTR-2B matching for SAP ECC, S/4HANA, and Business One purchase register exports.",
    type: "website",
    url: "https://www.taxsolver.in/integrations/sap",
    images: ["/og-image.jpg"],
  },
};

const sapConfig: ErpGuideConfig = {
  slug: "sap",
  erpName: "SAP Business One & SAP S/4HANA",
  erpShortLabel: "SAP ERP",
  accentClass: "bg-sky-500/10 text-sky-600",
  icon: <Building className="h-8 w-8" />,
  h1: "Enterprise GSTR-2B Reconciliation for SAP ERP",
  intro:
    "Reconcile SAP ECC, SAP S/4HANA, and SAP Business One A/P Invoice purchase dumps against GST portal GSTR-2B without waiting on custom ABAP report changes or rigid middleware.",
  ctaLabel: "Start SAP Reconciliation",
  secondaryCtaHref: "/pricing",
  secondaryCtaLabel: "View Corporate Shield Plans",
  overviewTitle: "Eliminating SAP GST Reconciliation Bottlenecks Across Multiple State GSTINs",
  overviewParagraphs: [
    "Mid-market corporations and pan-India enterprises operating SAP Business One, SAP ECC, or SAP S/4HANA manage high-volume A/P vendor ledgers across dozens of state GSTINs. Extracting clean GST input registers often relies on FBL1N, custom Z-reports, or SAP A/P Invoice dumps using technical field names like Federal Tax ID, Card Name, Document Number, Posting Date, and Base Amount.",
    "When shared finance centers or statutory auditors try to reconcile these multi-branch SAP dumps against GSTR-2B in Excel, common snags emerge: SAP Document Number vs Vendor Reference Number mismatches, GRN posting dates falling in a different month than vendor invoice dates, and split PO tax lines.",
    "TaxSolver's SAP preset natively understands SAP A/P Invoice headers, aligns multi-line PO tax rows against GSTR-2B JSON/Excel records, highlights Rule 88D DRC-01C risks prior to GSTR-3B submission, and outputs PAN-wide audit trails.",
  ],
  exportMenuPath:
    "SAP Business One (A/P Invoice List / GST Report) or SAP ECC/S4HANA (FBL1N / GST India A/P Register) > Export Spreadsheet (.xlsx / .csv)",
  exportSteps: [
    "Generate your monthly GST A/P Purchase Register from SAP Business One or your SAP S/4HANA India GST reporting module filtered by company code / state GSTIN.",
    "Ensure columns include Vendor Reference / Document Number, Posting Date (and Vendor Invoice Date if different), Card Name, Federal Tax ID (Supplier GSTIN), Base Amount, Tax Amount (IGST/CGST/SGST), and Doc Total.",
    "Export the dataset as Microsoft Excel (.xlsx) or CSV—for multi-state operations, export per GSTIN or consolidate with GSTIN columns intact.",
    "Upload the SAP dump alongside GSTR-2B JSON/Excel in TaxSolver using the SAP preset (or automated GSP pull in your workspace).",
  ],
  workflowSteps: [
    {
      title: "1. Export SAP A/P Register",
      description:
        "Download vendor A/P invoice dumps from SAP Business One, ECC, or S/4HANA across entity or state GSTINs.",
    },
    {
      title: "2. Map SAP Technical Columns",
      description:
        "The SAP preset recognizes Federal Tax ID, Card Name, Document Number, Posting Date, Base Amount, and split Tax Amount fields.",
    },
    {
      title: "3. Generate Statutory Audit Trail",
      description:
        "Export discrepancy workpapers, Rule 88D DRC-01C defense logs, and GSTR-3B Table 4 compliance summaries.",
    },
  ],
  mappingRows: [
    {
      erpHeader: "Federal Tax ID",
      gstr2bField: "ctin (Supplier GSTIN)",
      handlingNote: "Maps SAP's Business Partner tax identifier cleanly to 15-character GSTIN matching.",
    },
    {
      erpHeader: "Card Name",
      gstr2bField: "trdnm (Supplier Trade Name)",
      handlingNote: "Links SAP vendor master names to vendor compliance scorecards and escalation notices.",
    },
    {
      erpHeader: "Document Number / Vendor Ref No.",
      gstr2bField: "inum (Supplier Invoice No.)",
      handlingNote: "Supports remapping to Vendor Ref No. when Document Number carries SAP internal serials.",
    },
    {
      erpHeader: "Posting Date",
      gstr2bField: "idt (Invoice Date)",
      handlingNote: "Handles cross-period posting lag between supplier invoice date and SAP MIRO/GRN posting date.",
    },
    {
      erpHeader: "Base Amount / Tax Amount (IGST/CGST/SGST)",
      gstr2bField: "txval & Tax Splits",
      handlingNote: "Rolls up multi-line PO schedules and verifies IGST/CGST/SGST amounts against portal GSTR-2B.",
    },
  ],
  pitfalls: [
    {
      title: "SAP Internal Document Number Used Instead of Vendor Reference Number",
      issue:
        "Standard SAP exports sometimes output MIRO internal accounting document numbers (e.g., 510002914) in the Document Number column instead of the vendor's GST invoice number.",
      resolution:
        "You can remap TaxSolver's Invoice No. field directly to SAP's Vendor Reference (XBLNR / NumAtCard) column during upload or column mapping.",
    },
    {
      title: "MIRO Posting Date Crosses Into the Next Return Period",
      issue:
        "Goods received on the 29th of Month 1 but booked in SAP on the 3rd of Month 2 appear in Month 1 GSTR-2B before hitting SAP Month 2 books.",
      resolution:
        "Cross-period matching flags prior-month GSTR-2B entries clearly so corporate tax controllers claim credits once and track timing differences for GSTR-9C.",
    },
    {
      title: "Multi-Entity / Pan-India GSTIN Branch Mixups",
      issue:
        "Suppliers occasionally bill an enterprise's Mumbai GSTIN against a Bengaluru branch PO (or vice versa), causing Missing-in-2B gaps on one state return.",
      resolution:
        "Isolating missing supplier GSTINs quickly helps shared service centers request timely GSTR-1 B2B amendments under Rule 59 before the vendor's next return cutoff.",
    },
  ],
  faqs: [
    {
      question: "Do we need SAP ABAP development or RFC connectors to start?",
      answer:
        "No. TaxSolver works directly with standard SAP Business One, ECC, or S/4HANA Excel/CSV purchase register exports—zero ABAP transport requests required.",
    },
    {
      question: "Can we manage multiple state GSTINs under one corporate account?",
      answer:
        "Yes. Growth Desk (up to 25 GSTINs), Corporate Shield (up to 75 GSTINs), and Enterprise GSP plans support pan-India multi-GSTIN portfolios with role-based access.",
    },
    {
      question: "Does TaxSolver catch Section 17(5) blocked credits flagged in GSTR-2B?",
      answer:
        "Yes. Rows marked Ineligible ('N') in GSTR-2B are highlighted so finance teams segregate blocked credits into GSTR-3B Table 4(B) rather than wrongly availing them.",
    },
  ],
};

export default function SapIntegrationPage() {
  return <ErpGuideTemplate config={sapConfig} />;
}
