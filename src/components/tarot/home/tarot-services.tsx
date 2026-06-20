import Link from "next/link";
import { Check, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { TarotCard } from "../shared/tarot-card";
import { TarotButton } from "../shared/tarot-button";
import { tarotServices } from "@/data/tarot-services";
import { Reveal } from "../shared/reveal";

export function TarotServices() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(price);
  };

  return (
    <section className="py-20 md:py-28 bg-[#08070d] relative border-b border-tarot-border">
      <Container>
        <SectionHeading
          eyebrow="Các Gói Dịch Vụ"
          title="Chọn khung thời gian phù hợp với bạn"
          description="Các phiên trải bài được thiết kế rõ ràng về thời lượng và phạm vi hỗ trợ để mang lại hiệu quả cao nhất cho nhu cầu của bạn."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tarotServices.map((service, index) => {
            const isRec = service.recommended;
            return (
              <Reveal key={service.id} delay={index * 0.1} yOffset={25} className="h-full">
                <TarotCard
                  hoverEffect
                  glow={isRec ? "gold" : "purple"}
                  className={`h-full flex flex-col justify-between items-stretch border-tarot-border p-8 relative ${
                    isRec ? "border-tarot-gold/50 shadow-[0_0_20px_rgba(216,190,122,0.06)]" : ""
                  }`}
                >
                  {/* Recommended Badge */}
                  {isRec && (
                    <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-tarot-gold text-tarot-background px-4 py-1 text-[9px] uppercase tracking-widest font-extrabold">
                      Được Lựa Chọn Nhiều Nhất
                    </span>
                  )}

                  <div className="space-y-6">
                    {/* Header */}
                    <div className="space-y-2">
                      <h3 className="font-cormorant text-2xl text-tarot-text font-bold tracking-wide">
                        {service.name}
                      </h3>
                      <p className="text-xs text-tarot-text-muted leading-relaxed font-sans font-light">
                        {service.shortDescription}
                      </p>
                    </div>

                    {/* Meta info */}
                    <div className="flex items-center gap-4 py-3 border-y border-tarot-border/40">
                      <div className="flex items-center gap-1.5 text-xs text-tarot-gold font-sans font-semibold">
                        <Clock className="h-4 w-4" />
                        <span>{service.durationMinutes} Phút</span>
                      </div>
                      <div className="text-tarot-text font-sans font-bold text-lg sm:text-xl">
                        {formatPrice(service.price)}
                      </div>
                    </div>

                    {/* Features list */}
                    <ul className="space-y-3 font-sans text-xs sm:text-sm text-tarot-text-muted">
                      {service.features.map((feature, featIdx) => (
                        <li key={featIdx} className="flex gap-2.5 items-start font-light leading-relaxed">
                          <Check className="h-4 w-4 text-tarot-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <Link href={`/tarot/dat-lich?service=${service.slug}`} className="w-full block">
                      <TarotButton
                        variant={isRec ? "gold" : "primary"}
                        fullWidth
                        className="text-xs py-3"
                      >
                        Chọn Lịch Trải Bài
                      </TarotButton>
                    </Link>
                  </div>
                </TarotCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
