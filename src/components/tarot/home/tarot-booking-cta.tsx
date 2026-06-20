import Link from "next/link";
import { Container } from "@/components/ui/container";
import { TarotButton } from "../shared/tarot-button";
import { Reveal } from "../shared/reveal";

export function TarotBookingCta() {
  return (
    <section className="py-20 bg-[#08070d] relative border-b border-tarot-border overflow-hidden">
      {/* Visual glowing eclipse backdrop */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-tarot-primary/5 blur-[80px] pointer-events-none"></div>

      <Container className="max-w-[1000px]">
        <div className="relative border border-tarot-border bg-[#111018] p-8 md:p-16 flex flex-col items-center text-center gap-6 overflow-hidden">
          {/* Subtle grid accent inside the card */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#2a2438_1px,transparent_1px),linear-gradient(to_bottom,#2a2438_1px,transparent_1px)] bg-[size:30px_30px] opacity-[0.08] pointer-events-none"></div>

          <Reveal delay={0.1}>
            <span className="relative z-10 inline-block px-3 py-1 bg-tarot-primary/10 border border-tarot-primary/20 text-[10px] sm:text-xs font-sans tracking-[0.2em] text-tarot-gold uppercase font-bold">
              Bắt đầu hành trình phản tư
            </span>
          </Reveal>

          <Reveal delay={0.2} className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-cormorant font-medium leading-tight text-tarot-text">
              Dành một khoảng lặng để nhìn lại điều đang khiến bạn băn khoăn.
            </h2>
          </Reveal>

          <Reveal delay={0.3} className="relative z-10 max-w-xl">
            <p className="text-sm text-tarot-text-muted leading-relaxed font-sans font-light">
              Chọn một khung giờ phù hợp và bắt đầu bằng câu hỏi bạn đang thực sự muốn làm rõ. Chúng tôi tạo dựng không gian an toàn, tôn trọng và bảo mật dành riêng cho bạn.
            </p>
          </Reveal>

          <Reveal delay={0.4} className="relative z-10 mt-2">
            <Link href="/tarot/dat-lich">
              <TarotButton variant="gold" className="px-8 py-3.5">
                Xem lịch còn trống
              </TarotButton>
            </Link>
          </Reveal>

          <Reveal delay={0.5} className="relative z-10 mt-2 text-[10px] sm:text-xs text-tarot-text-muted font-sans font-light">
            🔒 Nội dung phiên trải bài được cam kết giữ riêng tư và bảo mật tuyệt đối.
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
