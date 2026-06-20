"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { tarotFaqs } from "@/data/tarot-faqs";
import { Reveal } from "../shared/reveal";

export function TarotFaq() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggle(index);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#111018] relative border-b border-tarot-border">
      <Container className="max-w-[840px]">
        <SectionHeading
          eyebrow="Giải Đáp Băn Khoăn"
          title="Những câu hỏi thường gặp"
          description="Để có trải nghiệm tốt nhất, vui lòng tìm hiểu kỹ phương pháp tiếp cận và chính sách của chúng tôi dưới đây."
          align="center"
        />

        <div className="space-y-4">
          {tarotFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={index} delay={index * 0.05} yOffset={10}>
                <div className="border border-tarot-border bg-tarot-card transition-all duration-300">
                  {/* Trigger Header */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="flex justify-between items-center p-5 cursor-pointer select-none group text-left focus:outline-none focus:bg-tarot-card-hover"
                  >
                    <span className="font-cormorant text-base sm:text-lg text-tarot-text font-bold tracking-wide group-hover:text-tarot-gold transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-tarot-text-muted transition-transform duration-300 flex-shrink-0 ml-4 group-hover:text-tarot-gold",
                        isOpen && "rotate-180 text-tarot-gold"
                      )}
                    />
                  </div>

                  {/* Accordion Content Panel */}
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-in-out overflow-hidden text-xs sm:text-sm text-tarot-text-muted font-sans font-light",
                      isOpen ? "grid-rows-[1fr] border-t border-tarot-border/40 opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="p-5 leading-relaxed font-light font-sans whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
