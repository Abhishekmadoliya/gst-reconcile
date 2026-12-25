"use client";

import { useState } from "react";
import {
  MessageSquareCode,
  Check,
  Send,
  Building,
  Calendar,
  Layers,
} from "lucide-react";

interface MockInvoice {
  id: string;
  invoiceNo: string;
  supplierName: string;
  gstin: string;
  date: string;
  booksAmount: number;
  gstnAmount: number;
  status: "MATCHED" | "AMOUNT_MISMATCH" | "IN_BOOKS_NOT_2B" | "IN_2B_NOT_BOOKS";
  details?: string;
}

const mockInvoices: MockInvoice[] = [
  {
    id: "1",
    invoiceNo: "INV-2026-081",
    supplierName: "Apex Steel Industries",
    gstin: "27AAAAA1111A1Z1",
    date: "12-Jun-2026",
    booksAmount: 145000,
    gstnAmount: 145000,
    status: "MATCHED",
  },
  {
    id: "2",
    invoiceNo: "TX-992",
    supplierName: "Rohan Logistics & Packing",
    gstin: "27BBBBB2222B2Z2",
    date: "10-Jun-2026",
    booksAmount: 48000,
    gstnAmount: 36000,
    status: "AMOUNT_MISMATCH",
    details: "IGST difference of ₹12,000 (supplier reported lower taxable value)",
  },
  {
    id: "3",
    invoiceNo: "BL-2026-384",
    supplierName: "Creative Krafts Pvt Ltd",
    gstin: "27CCCCC3333C3Z3",
    date: "05-Jun-2026",
    booksAmount: 82500,
    gstnAmount: 0,
    status: "IN_BOOKS_NOT_2B",
    details: "Supplier has not filed GSTR-1. ITC of ₹14,850 at risk.",
  },
  {
    id: "4",
    invoiceNo: "GST-11029",
    supplierName: "Mahindra & Mahindra Ltd",
    gstin: "27DDDDD4444D4Z4",
    date: "28-May-2026",
    booksAmount: 0,
    gstnAmount: 94000,
    status: "IN_2B_NOT_BOOKS",
    details: "Unclaimed credit found in GSTR-2B. Add to books to claim ₹16,920.",
  },
];

export default function ReconSandbox() {
  const [filter, setFilter] = useState<MockInvoice["status"] | "ALL">("ALL");
  const [selectedInvoice, setSelectedInvoice] = useState<MockInvoice | null>(mockInvoices[1]);
  const [whatsappSent, setWhatsappSent] = useState<string | null>(null);
  const [whatsappText, setWhatsappText] = useState(
    `Hi team at ${mockInvoices[1].supplierName},\nThere is a mismatch in GST values for Invoice #${mockInvoices[1].invoiceNo}. In our books, the amount is ₹${mockInvoices[1].booksAmount.toLocaleString("en-IN")} while GSTR-2B shows ₹${mockInvoices[1].gstnAmount.toLocaleString("en-IN")}. Please review and amend your return.`
  );

  const filteredInvoices =
    filter === "ALL"
      ? mockInvoices
      : mockInvoices.filter((inv) => inv.status === filter);

  const getStatusBadge = (status: MockInvoice["status"]) => {
    switch (status) {
      case "MATCHED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-success/20 bg-success-bg text-[11px] font-medium text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
            Matched
          </span>
        );
      case "AMOUNT_MISMATCH":
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-warn/25 bg-warn-bg text-[11px] font-medium text-warn">
            <span className="h-1.5 w-1.5 rounded-full bg-warn shrink-0" />
            Diff found
          </span>
        );
      case "IN_BOOKS_NOT_2B":
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-alert/25 bg-alert-bg text-[11px] font-medium text-alert">
            <span className="h-1.5 w-1.5 rounded-full bg-alert shrink-0" />
            Missing in 2B
          </span>
        );
      case "IN_2B_NOT_BOOKS":
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-info/25 bg-info-bg text-[11px] font-medium text-info">
            <span className="h-1.5 w-1.5 rounded-full bg-info shrink-0" />
            Unclaimed
          </span>
        );
    }
  };

  const handleSelectInvoice = (inv: MockInvoice) => {
    setSelectedInvoice(inv);
    setWhatsappSent(null);
    if (inv.status === "IN_BOOKS_NOT_2B") {
      setWhatsappText(
        `Hi team at ${inv.supplierName},\nWhile reconciling our accounts, we noticed Invoice #${inv.invoiceNo} dated ${inv.date} for ₹${inv.booksAmount.toLocaleString("en-IN")} is not appearing in our June 2026 GSTR-2B. Please file your GSTR-1 so we can claim the eligible ITC.`
      );
    } else if (inv.status === "AMOUNT_MISMATCH") {
      setWhatsappText(
        `Hi team at ${inv.supplierName},\nThere is a mismatch in GST values for Invoice #${inv.invoiceNo}. In our books, the amount is ₹${inv.booksAmount.toLocaleString("en-IN")} while GSTR-2B shows ₹${inv.gstnAmount.toLocaleString("en-IN")}. Please review and amend your return.`
      );
    } else {
      setWhatsappText("");
    }
  };

  const triggerWhatsappSend = (id: string) => {
    setWhatsappSent(id);
  };

  return (
    <div className="w-full bg-card p-4 sm:p-5 font-sans">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-border gap-3">
        <div>
          <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Layers className="h-4 w-4 stroke-[1.5] text-brand shrink-0" />
            <span>Matching engine sandbox</span>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-surface-subtle border border-border text-muted-foreground font-normal">
              Sample data
            </span>
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Select any invoice row to inspect discrepancy actions
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "MATCHED", "AMOUNT_MISMATCH", "IN_BOOKS_NOT_2B", "IN_2B_NOT_BOOKS"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`text-xs font-medium px-2.5 py-1 rounded-md transition-colors duration-150 cursor-pointer border ${
                filter === tab
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground hover:text-foreground border-border"
              }`}
            >
              {tab === "ALL"
                ? "All"
                : tab === "MATCHED"
                ? "Matched"
                : tab === "AMOUNT_MISMATCH"
                ? "Diff"
                : tab === "IN_BOOKS_NOT_2B"
                ? "Missing"
                : "Unclaimed"}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-4">
        {/* Invoice List */}
        <div className="md:col-span-7 flex flex-col gap-2 max-h-[340px] overflow-y-auto">
          {filteredInvoices.map((inv) => (
            <button
              key={inv.id}
              type="button"
              onClick={() => handleSelectInvoice(inv)}
              className={`w-full p-3.5 rounded-xl border text-left cursor-pointer transition-colors duration-150 ${
                selectedInvoice?.id === inv.id
                  ? "bg-surface-subtle border-brand-border"
                  : "bg-background border-border hover:bg-surface-subtle/60"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-foreground flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono">
                    <span>{inv.invoiceNo}</span>
                    <span className="text-xs text-muted-foreground font-sans font-normal">
                      {inv.date}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5 truncate">
                    <Building className="h-3.5 w-3.5 stroke-[1.5] shrink-0" />
                    <span className="truncate">{inv.supplierName}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[13px] font-medium font-mono text-foreground ts-num">
                    ₹{(inv.booksAmount || inv.gstnAmount).toLocaleString("en-IN")}
                  </div>
                  <div className="mt-1.5">{getStatusBadge(inv.status)}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail / Action Panel */}
        <div className="md:col-span-5 border border-border bg-surface-subtle rounded-xl p-4 flex flex-col justify-between min-h-[296px]">
          {selectedInvoice ? (
            <div className="flex flex-col h-full justify-between gap-4">
              <div>
                <div className="pb-3 border-b border-border">
                  <div className="text-xs font-mono text-muted-foreground">
                    {selectedInvoice.gstin}
                  </div>
                  <h4 className="text-sm font-medium text-foreground mt-1">
                    {selectedInvoice.supplierName}
                  </h4>
                </div>

                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Books value</span>
                    <span className="font-mono font-medium text-foreground ts-num">
                      {selectedInvoice.booksAmount > 0
                        ? `₹${selectedInvoice.booksAmount.toLocaleString("en-IN")}`
                        : "Not in books"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">GSTR-2B value</span>
                    <span className="font-mono font-medium text-foreground ts-num">
                      {selectedInvoice.gstnAmount > 0
                        ? `₹${selectedInvoice.gstnAmount.toLocaleString("en-IN")}`
                        : "Not found"}
                    </span>
                  </div>
                  {selectedInvoice.details && (
                    <div className="p-2.5 rounded-lg bg-card border border-border text-xs text-text-secondary leading-relaxed">
                      {selectedInvoice.details}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                {selectedInvoice.status === "MATCHED" && (
                  <div className="flex items-center gap-2 text-success text-xs font-medium bg-success-bg p-2.5 rounded-lg border border-success/20">
                    <Check className="h-4 w-4 stroke-[1.75] shrink-0" />
                    <span>Eligible ITC cleared for GSTR-3B</span>
                  </div>
                )}

                {(selectedInvoice.status === "IN_BOOKS_NOT_2B" ||
                  selectedInvoice.status === "AMOUNT_MISMATCH") && (
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <MessageSquareCode className="h-3.5 w-3.5 stroke-[1.5]" />
                      <span>Draft supplier follow-up</span>
                    </div>
                    <textarea
                      value={whatsappText}
                      onChange={(e) => setWhatsappText(e.target.value)}
                      className="w-full text-xs p-2.5 bg-card border border-border rounded-lg h-24 resize-none focus:outline-none focus:ring-1 focus:ring-ring font-sans leading-relaxed text-foreground"
                    />
                    <button
                      type="button"
                      onClick={() => triggerWhatsappSend(selectedInvoice.id)}
                      disabled={whatsappSent === selectedInvoice.id}
                      className="w-full flex items-center justify-center gap-1.5 h-9 bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium rounded-lg transition-opacity duration-150 cursor-pointer disabled:opacity-60"
                    >
                      {whatsappSent === selectedInvoice.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 stroke-[1.75]" />
                          <span>Queued for dispatch</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5 stroke-[1.5]" />
                          <span>Send follow-up</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {selectedInvoice.status === "IN_2B_NOT_BOOKS" && (
                  <div className="space-y-2.5">
                    <p className="text-xs text-text-secondary leading-relaxed">
                      Filed by supplier but missing in your purchase register. Review and add to claim eligible ITC.
                    </p>
                    <button
                      type="button"
                      className="w-full h-9 bg-card hover:bg-muted border border-border-strong text-foreground text-xs font-medium rounded-lg transition-colors duration-150 cursor-pointer"
                    >
                      Add to purchase register
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <Calendar className="h-7 w-7 text-muted-foreground/60 stroke-[1.5]" />
              <p className="text-xs text-muted-foreground mt-2">
                Select an invoice row to inspect actions
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
