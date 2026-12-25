"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServiceFAQ } from "@/lib/services/types";

export default function ServiceFaqAccordion({ faqs }: { faqs: ServiceFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-card overflow-hidden shadow-[var(--shadow-xs)]">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="transition-colors">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 text-left hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              <span className="text-sm sm:text-base font-medium text-foreground leading-snug">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 stroke-[1.5] shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-brand" : "text-muted-foreground"
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 sm:px-6 text-sm text-text-secondary leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
