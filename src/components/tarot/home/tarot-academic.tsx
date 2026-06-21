import { BookOpen, Compass, Eye, ShieldAlert, History, Hash, Terminal, HelpCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { TarotCard } from "../shared/tarot-card";
import { Reveal } from "../shared/reveal";

export function TarotAcademic() {
  const areas = [
    {
      icon: <History className="h-5 w-5 text-[#f5f5f5]" />,
      title: "Lịch sử Tarot",
      desc: "Tìm hiểu nguồn gốc Tarot từ thế kỷ 15 tại châu Âu như một bộ bài giải trí, trước khi tiến hóa thành hệ thống phản tư biểu tượng học."
    },
    {
      icon: <Terminal className="h-5 w-5 text-[#f5f5f5]" />,
      title: "Hệ thống 78 lá bài",
      desc: "Nắm vững cấu trúc hoàn chỉnh bao gồm 22 lá Ẩn chính (Major Arcana) đại diện cho nguyên mẫu tâm lý và 56 lá Ẩn phụ (Minor Arcana)."
    },
    {
      icon: <Eye className="h-5 w-5 text-[#b3b3b3]" />,
      title: "Biểu tượng học",
      desc: "Giải mã các ký hiệu, màu sắc, hình học cổ điển, thần thoại và chiêm tinh học được tích hợp trong hình vẽ của bộ bài."
    },
    {
      icon: <Compass className="h-5 w-5 text-[#f5f5f5]" />,
      title: "Archetype (Nguyên mẫu)",
      desc: "Ánh xạ các lá bài Tarot với hệ thống nguyên mẫu tâm lý học phân tâm của Carl Jung để nhận diện bản ngã."
    },
    {
      icon: <Hash className="h-5 w-5 text-[#f5f5f5]" />,
      title: "Nguyên tố và số học",
      desc: "Phân tích mối quan hệ giữa 4 nguyên tố (Lửa, Khí, Nước, Đất) kết hợp số học cổ điển từ Ace đến 10."
    },
    {
      icon: <HelpCircle className="h-5 w-5 text-[#b3b3b3]" />,
      title: "Phương pháp đặt câu hỏi",
      desc: "Nghệ thuật định hình câu hỏi mở (Open-ended), dọn dẹp định kiến tư duy để mở rộng tối đa góc nhìn phản tư."
    },
    {
      icon: <ShieldAlert className="h-5 w-5 text-[#f5f5f5]" />,
      title: "Đạo đức thực hành",
      desc: "Bộ nguyên tắc ứng xử nghiêm ngặt: Bảo mật thông tin khách hàng, tôn trọng quyền tự quyết, không phán xét hù dọa."
    },
    {
      icon: <BookOpen className="h-5 w-5 text-[#f5f5f5]" />,
      title: "Nhật ký nghiên cứu",
      desc: "Hệ thống ghi chép, kiểm chứng và đúc kết case study qua hàng ngàn phiên đọc thực tế để liên tục tinh chỉnh phương pháp."
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#050505] relative border-b border-[#242424]">
      {/* Background decoration lines */}
      <div className="absolute left-10 top-1/4 w-[1px] h-96 bg-gradient-to-b from-transparent via-[#242424] to-transparent"></div>
      <div className="absolute right-10 bottom-1/4 w-[1px] h-96 bg-gradient-to-b from-transparent via-[#242424] to-transparent"></div>

      <Container>
        <SectionHeading
          eyebrow="Tarot Học Thuật Là Gì?"
          title="Nền tảng tri thức & phương pháp luận vững chắc"
          description="Chúng tôi tiếp cận Tarot như một bộ môn học thuật, kết hợp giữa biểu tượng học cổ điển và lý thuyết tâm lý học hiện đại để mang lại giá trị phản tư chân thực nhất."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((item, index) => (
            <Reveal key={index} delay={index * 0.08} yOffset={20}>
              <TarotCard
                hoverEffect
                glow="line"
                className="h-full flex flex-col justify-between items-start border-[#242424]/60 p-6 min-h-[220px]"
              >
                <div className="space-y-4">
                  <div className="p-2.5 bg-[#101010] border border-[#242424] rounded-none inline-block">
                    {item.icon}
                  </div>
                  <h3 className="font-cormorant text-xl text-[#f5f5f5] font-bold tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#b3b3b3] leading-relaxed font-sans font-light">
                    {item.desc}
                  </p>
                </div>
              </TarotCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
