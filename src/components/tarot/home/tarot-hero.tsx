"use client";

import Link from "next/link";
import { ShieldCheck, Sparkles, Moon } from "lucide-react";
import { TarotButton } from "../shared/tarot-button";
import { Reveal } from "../shared/reveal";

export function TarotHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center py-16 md:py-24 overflow-hidden bg-gradient-to-b from-[#050505] to-[#101010]">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#242424_1px,transparent_1px),linear-gradient(to_bottom,#242424_1px,transparent_1px)] bg-[size:50px_50px] opacity-[0.2] pointer-events-none"></div>

      {/* Astronomy Wheel SVG Accent (Absolute Background) */}
      <div className="absolute right-[-10%] top-[10%] w-[600px] h-[600px] text-[#f5f5f5]/5 select-none pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.5">
          <circle cx="100" cy="100" r="80" />
          <circle cx="100" cy="100" r="60" strokeDasharray="2 2" />
          <circle cx="100" cy="100" r="40" />
          <line x1="20" y1="100" x2="180" y2="100" />
          <line x1="100" y1="20" x2="100" y2="180" />
          <line x1="43.4" y1="43.4" x2="156.6" y2="156.6" />
          <line x1="43.4" y1="156.6" x2="156.6" y2="43.4" />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <Reveal delay={0.1}>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/30 text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-[#b3b3b3] uppercase">
                <Sparkles className="h-3 w-3 text-[#f5f5f5] " />
                Lắng nghe câu chuyện của bạn và thông điệp của lá bài
              </span>
            </Reveal>

            <Reveal delay={0.2} yOffset={25}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-cormorant font-medium text-[#f5f5f5] leading-tight">
                SỨ MỆNH MANG THÔNG ĐIỆP CỦA TAROT TỚI CHO BẠN
              </h1>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="text-sm sm:text-base text-[#b3b3b3] leading-relaxed max-w-xl font-sans font-light">
                Xin chào. Mình là Alex, một tarot reader với hơn 4 năm kinh nghiệm xem bài chuyên nghiệp cho hơn 100 khách hàng. Mình luôn sẵn lòng trải bài cho bạn trực tiếp tại Hà Nội và trực tuyến nếu bạn có nhu cầu. Ngoài ra, mình thích chia sẻ các kiến thức và câu chuyện xung quanh tarot.
              </p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link href="/tarot/hoc-78-la" className="sm:w-auto">
                  <TarotButton variant="primary" className="w-full sm:w-auto">
                    Bắt đầu hành trình 78 lá
                  </TarotButton>
                </Link>
                <Link href="/tarot/dat-lich" className="sm:w-auto">
                  <TarotButton variant="secondary" className="w-full sm:w-auto">
                    Đặt lịch trải bài
                  </TarotButton>
                </Link>
              </div>
            </Reveal>

            {/* Trust Indicators */}
            <Reveal delay={0.5} className="pt-6 border-t border-[#242424]/50">
              <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:grid-cols-4">
                {[
                  "Chuyên nghiệp",
                  "Chuyên môn",
                  "Bảo mật",
                  "Uy tín"
                ].map((indicator, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs text-[#b3b3b3]">
                    <ShieldCheck className="h-4.5 w-4.5 text-[#f5f5f5] flex-shrink-0" />
                    <span className="font-sans font-medium">{indicator}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Vector Graphics Column */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <Reveal delay={0.3} yOffset={30} className="w-full max-w-[420px] aspect-[4/5] relative">
              {/* Premium Cosmic Card Stack Vector Representation */}
              <div className="absolute inset-0 bg-[#0d0d0d] border border-[#242424] shadow-2xl p-6 flex flex-col justify-between items-center group overflow-hidden">
                {/* Visual grain layer */}
                <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-black to-black pointer-events-none"></div>

                <div className="w-full flex justify-between items-center text-[10px] tracking-widest font-mono text-[#f5f5f5] font-bold uppercase">
                  <span>XXI</span>
                  <span>THE WORLD</span>
                </div>

                {/* Elegant central celestial design */}
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-[#242424]/60 "></div>
                  <div className="absolute w-40 h-40 rounded-full border border-white/30 border-dashed"></div>
                  <div className="absolute w-28 h-28 rounded-full border border-white/40 flex items-center justify-center">
                    <Moon className="h-10 w-10 text-[#f5f5f5]" />
                  </div>
                  {/* Outer Orbit dots */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white"></div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white"></div>
                </div>

                <div className="w-full text-center space-y-1 z-10">
                  <p className="font-cormorant text-2xl text-[#f5f5f5] font-medium italic">Sự trọn vẹn của nhận thức</p>
                  <p className="text-[9px] font-sans tracking-[0.2em] text-[#b3b3b3] uppercase">Friday Tarot Academic</p>
                </div>
              </div>

              {/* Offset card representing shadow/depth */}
              <div className="absolute inset-0 bg-white/5 border border-white/10 -rotate-3 -translate-x-3 translate-y-3 -z-10 transition-transform group-hover:rotate-0 duration-500"></div>
              <div className="absolute inset-0 bg-white/5 border border-white/10 rotate-3 translate-x-3 translate-y-3 -z-20"></div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
