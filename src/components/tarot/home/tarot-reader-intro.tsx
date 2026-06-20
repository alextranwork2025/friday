import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { TarotButton } from "../shared/tarot-button";
import { Reveal } from "../shared/reveal";

export function TarotReaderIntro() {
  const values = [
    { title: "Lắng nghe sâu sắc", desc: "Tạo không gian an toàn để bạn chia sẻ trọn vẹn câu chuyện của mình." },
    { title: "Tôn trọng tuyệt đối", desc: "Không đánh giá lựa chọn, lỗi lầm, hay lối sống cá nhân." },
    { title: "Bảo mật nghiêm ngặt", desc: "Thông tin phiên đọc được giữ kín 100%, không chia sẻ cho bên thứ ba." },
    { title: "Không áp đặt quyết định", desc: "Bạn luôn giữ vai trò quyết định tối cao đối với cuộc sống của mình." }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#111018] relative border-b border-tarot-border">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Portrait Placeholder Card */}
          <div className="lg:col-span-5 flex justify-center">
            <Reveal delay={0.2} className="w-full max-w-[380px]">
              <div className="bg-[#08070d] border border-tarot-border p-5 rounded-none shadow-[8px_8px_0px_0px_rgba(155,123,255,0.15)] relative">
                {/* Visual Frame */}
                <div className="w-full aspect-square border border-tarot-border/60 bg-[#181522] flex items-center justify-center p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none"></div>
                  
                  {/* Stylized Abstract Constellation Sketch */}
                  <svg className="w-full h-full text-tarot-gold" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="50" cy="50" r="35" strokeDasharray="2 2" opacity="0.4" />
                    <line x1="50" y1="15" x2="50" y2="85" opacity="0.3" />
                    <line x1="15" y1="50" x2="85" y2="50" opacity="0.3" />
                    
                    {/* Star nodes */}
                    <circle cx="50" cy="15" r="2" fill="currentColor" />
                    <circle cx="50" cy="85" r="2" fill="currentColor" />
                    <circle cx="15" cy="50" r="2" fill="currentColor" />
                    <circle cx="85" cy="50" r="2" fill="currentColor" />
                    
                    <circle cx="30" cy="30" r="1.5" fill="currentColor" />
                    <circle cx="70" cy="70" r="1.5" fill="currentColor" />
                    <circle cx="70" cy="30" r="1.5" fill="currentColor" />
                    <circle cx="30" cy="70" r="1.5" fill="currentColor" />
                    
                    {/* Connecting lines */}
                    <path d="M50 15 L70 30 L85 50 L70 70 L50 85 L30 70 L15 50 L30 30 Z" strokeWidth="0.5" opacity="0.6" />
                    
                    {/* Center Sun/Eye shape */}
                    <circle cx="50" cy="50" r="8" fill="none" strokeWidth="1.5" />
                    <path d="M40 50 C40 50, 47 42, 50 42 C53 42, 60 50, 60 50 C60 50, 53 58, 50 58 C47 58, 40 50, 40 50 Z" strokeWidth="1" />
                    <circle cx="50" cy="50" r="3" fill="currentColor" />
                  </svg>
                </div>
                
                <div className="pt-5 pb-1 text-center font-sans space-y-1">
                  <p className="text-sm font-semibold tracking-[0.2em] text-tarot-text uppercase">FRIDAY TAROT READER</p>
                  <p className="text-[10px] uppercase tracking-widest text-tarot-gold font-bold">Thực Hành Phản Tư & Nghiên Cứu Biểu Tượng</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Profile Info Column */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="space-y-4">
              <Reveal delay={0.1}>
                <span className="text-[10px] sm:text-xs font-sans tracking-[0.2em] text-tarot-gold uppercase font-bold border-b border-tarot-gold/30 pb-1">
                  Người đồng hành
                </span>
              </Reveal>
              <Reveal delay={0.2}>
                <h2 className="text-3xl md:text-4xl font-cormorant font-medium text-tarot-text uppercase">
                  Về Tarot Reader
                </h2>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-sm sm:text-base text-tarot-text-muted leading-relaxed font-sans font-light">
                  Tôi tiếp cận Tarot như một hệ thống biểu tượng và một phương pháp đối thoại phản tư. Thay vì đưa ra những kết luận tuyệt đối hay tiên đoán tương lai số mệnh, tôi tập trung vào việc làm rõ câu hỏi, phân tích bối cảnh thực tại và giúp người tham gia nhận diện những góc nhìn có thể đang bị bỏ sót.
                </p>
              </Reveal>
            </div>

            {/* Core values block */}
            <Reveal delay={0.4} className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {values.map((item, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <div className="mt-1 p-0.5 rounded-full bg-tarot-primary/20 border border-tarot-primary/40 flex-shrink-0">
                    <Check className="h-3.5 w-3.5 text-tarot-primary" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs sm:text-sm font-semibold text-tarot-text">{item.title}</h4>
                    <p className="text-[11px] sm:text-xs text-tarot-text-muted leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.5}>
              <Link href="/tarot/gioi-thieu">
                <TarotButton variant="secondary">
                  Tìm hiểu thêm về tôi
                </TarotButton>
              </Link>
            </Reveal>
          </div>

        </div>
      </Container>
    </section>
  );
}
