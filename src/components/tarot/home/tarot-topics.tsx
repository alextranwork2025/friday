import Link from "next/link";
import { Heart, Briefcase, User, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { TarotCard } from "../shared/tarot-card";
import { TarotButton } from "../shared/tarot-button";
import { Reveal } from "../shared/reveal";

export function TarotTopics() {
  const topics = [
    {
      icon: <Heart className="h-6 w-6 text-tarot-gold" />,
      title: "Tình cảm và Mối quan hệ",
      bulletPoints: [
        "Hiểu động lực cảm xúc giữa hai người",
        "Làm rõ nhu cầu cá nhân và ranh giới lành mạnh",
        "Nhìn nhận những suy nghĩ, cảm xúc chưa được bộc lộ"
      ]
    },
    {
      icon: <Briefcase className="h-6 w-6 text-tarot-primary" />,
      title: "Công việc và Định hướng",
      bulletPoints: [
        "Nhìn lại trạng thái nghề nghiệp hiện tại",
        "Khám phá nguyên nhân cốt lõi gây mất động lực",
        "Phân tích các lựa chọn công việc và lộ trình phát triển"
      ]
    },
    {
      icon: <User className="h-6 w-6 text-tarot-lavender" />,
      title: "Phát triển bản thân",
      bulletPoints: [
        "Nhận diện các khuôn mẫu hành vi lặp đi lặp lại",
        "Khám phá điểm mạnh tiềm năng và giới hạn nhận thức",
        "Xác định khía cạnh cần tập trung ưu tiên trong cuộc sống"
      ]
    },
    {
      icon: <Sparkles className="h-6 w-6 text-tarot-gold" />,
      title: "Quyết định cá nhân",
      bulletPoints: [
        "So sánh các phương án lựa chọn khác nhau",
        "Nhìn nhận khách quan lợi ích và rủi ro tương ứng",
        "Xác định bước đi phù hợp với định hướng dài hạn"
      ]
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#08070d] relative border-b border-tarot-border">
      <Container>
        <SectionHeading
          eyebrow="Các Chủ Đề Trải Bài"
          title="Không gian kết nối & gỡ rối băn khoăn"
          description="Chúng tôi chia sẻ góc nhìn khách quan qua các chủ đề thiết thực nhất, giúp bạn sắp xếp lại suy nghĩ và có thêm chất liệu để tự ra quyết định."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {topics.map((item, index) => (
            <Reveal key={index} delay={index * 0.1} yOffset={25}>
              <TarotCard
                hoverEffect
                glow="purple"
                className="h-full flex flex-col justify-between items-start border-tarot-border p-8 min-h-[300px]"
              >
                <div className="space-y-6 w-full">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-[#111018] border border-tarot-border rounded-none">
                      {item.icon}
                    </div>
                    <h3 className="font-cormorant text-2xl text-tarot-text font-bold tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                  
                  <ul className="space-y-3 font-sans text-xs sm:text-sm text-tarot-text-muted">
                    {item.bulletPoints.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex gap-2.5 items-start font-light leading-relaxed">
                        <span className="text-tarot-gold font-bold mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-tarot-border/40 w-full">
                  <Link href="/tarot/dich-vu">
                    <TarotButton variant="ghost" className="text-xs px-0 py-2 hover:bg-transparent text-tarot-gold font-bold">
                      Xem dịch vụ phù hợp ➔
                    </TarotButton>
                  </Link>
                </div>
              </TarotCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
