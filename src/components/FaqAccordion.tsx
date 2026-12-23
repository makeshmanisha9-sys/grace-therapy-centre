"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_DATA, FaqItem } from "@/lib/faq";

export { FAQ_DATA };
export type { FaqItem };

export default function FaqAccordion({ items = FAQ_DATA }: { items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3" role="region" aria-label="Frequently Asked Questions">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const questionId = `faq-q-${idx}`;
        const answerId = `faq-a-${idx}`;

        return (
          <div
            key={idx}
            className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-gold-300/80 bg-white shadow-subtle ring-1 ring-gold-200/50"
                : "border-warm-border/80 bg-white/70 hover:bg-white hover:border-gold-200"
            }`}
          >
            <button
              type="button"
              id={questionId}
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between gap-4 p-5 text-left focus:outline-none focus:ring-2 focus:ring-gold-500/20 rounded-2xl"
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                  isOpen ? "bg-gold-50 text-gold-700 border border-gold-200" : "bg-navy-50 text-navy-800 border border-navy-100"
                }`}>
                  <HelpCircle className="w-4 h-4" />
                </div>
                <span className="font-serif font-bold text-base sm:text-lg text-navy-950">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-gold-600 flex-shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-gold-700" : "text-charcoal-400"
                }`}
              />
            </button>

            {isOpen && (
              <div
                id={answerId}
                role="region"
                aria-labelledby={questionId}
                className="px-5 pb-5 pt-1 text-sm text-charcoal-700 leading-relaxed border-t border-warm-border/60 animate-in fade-in duration-150"
              >
                <div className="pl-11">
                  {item.answer}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
