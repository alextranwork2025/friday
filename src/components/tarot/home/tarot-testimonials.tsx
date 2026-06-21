import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { TarotCard } from "../shared/tarot-card";
import { tarotTestimonials } from "@/data/tarot-testimonials";
import { Reveal } from "../shared/reveal";

export function TarotTestimonials() {
  return (
    <section className="py-20 md:py-28 bg-[#050505] relative border-b border-[#242424]">
      <Container>
        <SectionHeading
          eyebrow="Phản Hồi Từ Người Trải Nghiệm"
          title="Chia sẻ sau những phiên đối thoại"
          description="Được trích lục trực tiếp từ phản hồi của khách hàng sau khi kết thúc phiên trải bài (đã viết tắt hoặc thay đổi tên vì lý do bảo mật)."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tarotTestimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1} yOffset={20}>
              <TarotCard
                hoverEffect
                glow="line"
                className="h-full flex flex-col justify-between items-stretch border-[#242424] p-8 rounded-none relative"
              >
                <Quote className="absolute top-6 right-6 h-12 w-12 text-[#f5f5f5]/5 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <span className="inline-block px-2.5 py-0.5 bg-[#101010] border border-[#242424] text-[9px] uppercase tracking-wider text-[#f5f5f5] font-bold">
                    {item.topic}
                  </span>

                  <p className="text-xs sm:text-sm text-[#b3b3b3] leading-relaxed font-sans font-light italic">
                    &ldquo;{item.content}&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#242424]/40 flex justify-between items-center text-[10px] uppercase tracking-widest text-[#f5f5f5] font-bold">
                  <span>{item.name}</span>
                  <span className="text-[#f5f5f5] font-medium">{item.date}</span>
                </div>
              </TarotCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
