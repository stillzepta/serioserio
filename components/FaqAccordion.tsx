"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqEntry {
  question: string;
  answer: string;
}

export default function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.question} className="border border-white/10 bg-ink">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="w-full flex justify-between items-center gap-4 p-6 text-left hover:bg-white/5 transition-colors"
            >
              <span className="font-bold text-lg">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-signal" : "text-gray-500"
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
