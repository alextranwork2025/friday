import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { TarotCard } from "../shared/tarot-card";
import { tarotTestimonials } from "@/data/tarot-testimonials";
import { Reveal } from "../shared/reveal";

export function TarotTestimonials() {
  return (
    <section className="py-20 md:py-28 bg-[#08070d] relative border-b border-tarot-border">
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
                glow="purple"
                className="h-full flex flex-col justify-between items-stretch border-tarot-border p-8 rounded-none relative"
              >
                <Quote className="absolute top-6 right-6 h-12 w-12 text-tarot-primary/5 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <span className="inline-block px-2.5 py-0.5 bg-tarot-surface border border-tarot-border text-[9px] uppercase tracking-wider text-tarot-gold font-bold">
                    {item.topic}
                  </span>

                  <p className="text-xs sm:text-sm text-tarot-text-muted leading-relaxed font-sans font-light italic">
                    "{item.content}"
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-tarot-border/40 flex justify-between items-center text-[10px] uppercase tracking-widest text-tarot-text font-bold">
                  <span>{item.name}</span>
                  <span className="text-tarot-gold font-medium">{item.date}</span>
                </div>
              </TarotCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
