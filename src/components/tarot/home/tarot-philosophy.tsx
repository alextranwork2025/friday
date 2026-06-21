import { Compass, Focus, RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/container";
import { TarotCard } from "../shared/tarot-card";
import { Reveal } from "../shared/reveal";

export function TarotPhilosophy() {
  const cards = [
    {
      icon: <Compass className="h-6 w-6 text-[#f5f5f5]" />,
      title: "Không quyết định thay bạn",
      description: "Tarot không thay bạn đưa ra các quyết định hành động. Thay vào đó, Tarot làm rõ bối cảnh và các lực cản vô thức để bạn tự tin làm chủ sự lựa chọn."
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-[#f5f5f5]" />,
      title: "Tương lai luôn dịch chuyển",
      description: "Chúng tôi không đưa ra những tiên đoán cố định 100%. Tương lai dịch chuyển theo từng lựa chọn nhỏ nhất của bạn trong hiện tại."
    },
    {
      icon: <Focus className="h-6 w-6 text-[#b3b3b3]" />,
      title: "Giá trị ở cuộc đối thoại",
      description: "Giá trị cốt lõi không nằm ở việc lật mở lá bài đơn lẻ, mà nằm ở câu hỏi phản tư mở ra bối cảnh phân tích sâu sắc giữa bạn và Reader."
    }
  ];

  return (
    <section id="philosophy" className="py-20 md:py-28 bg-[#101010] relative border-b border-[#242424]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left large quote block */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={0.1}>
              <span className="text-[10px] sm:text-xs font-sans tracking-[0.2em] text-[#f5f5f5] uppercase font-bold">
                Triết lý thực hành
              </span>
            </Reveal>

            <Reveal delay={0.2}>
              <h2 className="text-3xl sm:text-4xl font-cormorant font-medium text-[#f5f5f5] leading-tight">
                Tarot không quyết định tương lai của bạn.
              </h2>
            </Reveal>

            <Reveal delay={0.3}>
              <blockquote className="border-l-2 border-white pl-5 py-2 font-cormorant text-lg sm:text-xl italic text-[#b3b3b3]">
                &ldquo;Tarot giúp bạn nhìn rõ hơn điều đang diễn ra trong hiện tại. Một tấm gương phản chiếu biểu tượng để dọn dẹp tâm trí và khai mở những lối đi mới.&rdquo;
              </blockquote>
            </Reveal>
            
            <Reveal delay={0.4}>
              <p className="text-xs sm:text-sm text-[#b3b3b3] leading-relaxed font-sans font-light">
                Mục tiêu của chúng tôi không phải là hù dọa về các thế lực siêu nhiên hay khẳng định tương lai chắc chắn. Chúng tôi coi Tarot là một hệ thống biểu tượng tâm lý giúp kết nối nhận thức lý tính với trực giác cá nhân.
              </p>
            </Reveal>
          </div>

          {/* Right 3 cards block */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
            {cards.map((item, index) => (
              <Reveal key={index} delay={0.15 * index} className="w-full">
                <TarotCard hoverEffect glow="line" className="flex flex-col sm:flex-row lg:flex-row gap-5 items-start p-6">
                  <div className="p-3 bg-[#050505] border border-[#242424] rounded-none flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-cormorant text-xl text-[#f5f5f5] font-semibold tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#b3b3b3] font-sans font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </TarotCard>
              </Reveal>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
