import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

function AccordionItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-5 text-left text-base font-medium text-foreground hover:text-foreground/80 cursor-pointer focus:outline-none transition-colors"
      >
        <span className="pr-4">{question}</span>
        <ChevronDown 
          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`} 
        />
      </button>
      
      {/* Animated Height Container */}
      <div 
        className={`grid transition-[grid-template-rows] duration-300 ease-out`}
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FaqList({ categories }) {
  return (
    <section className="px-6 py-12 bg-background">
      <div className="mx-auto max-w-3xl space-y-12">
        {categories?.map((cat, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground border-b border-border/40 pb-2">
              {cat.title}
            </h3>
            
            <div className="flex flex-col">
              {cat.items?.map((item, itemIdx) => (
                <AccordionItem
                  key={itemIdx}
                  question={item.question}
                  answer={item.answer}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
