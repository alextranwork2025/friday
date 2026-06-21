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
    <section className="py-20 md:py-28 bg-[#101010] relative border-b border-[#242424]">
      <Container className="max-w-[840px]">
        <SectionHeading
          eyebrow="Giải đáp băn khoăn"
          title="Những câu hỏi thường gặp"
          description="Các câu hỏi phổ biến về hành trình học 78 lá, cách tiếp cận Tarot phản tư và chính sách bảo mật khi đặt lịch."
          align="center"
        />

        <div className="space-y-4">
          {tarotFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={index} delay={index * 0.05} yOffset={10}>
                <div className="border border-[#242424] bg-[#0d0d0d] transition-all duration-300">
                  {/* Trigger Header */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="flex justify-between items-center p-5 cursor-pointer select-none group text-left focus:outline-none focus:bg-[#161616]"
                  >
                    <span className="font-cormorant text-base sm:text-lg text-[#f5f5f5] font-bold tracking-wide group-hover:text-[#f5f5f5] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#b3b3b3] transition-transform duration-300 flex-shrink-0 ml-4 group-hover:text-[#f5f5f5]",
                        isOpen && "rotate-180 text-[#f5f5f5]"
                      )}
                    />
                  </div>

                  {/* Accordion Content Panel */}
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-in-out overflow-hidden text-xs sm:text-sm text-[#b3b3b3] font-sans font-light",
                      isOpen ? "grid-rows-[1fr] border-t border-[#242424]/40 opacity-100" : "grid-rows-[0fr] opacity-0"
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
