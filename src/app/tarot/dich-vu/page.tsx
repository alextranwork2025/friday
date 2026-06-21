import Link from "next/link";
import { Check, X, Clock, AlertTriangle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/tarot/shared/section-heading";
import { TarotCard } from "@/components/tarot/shared/tarot-card";
import { TarotButton } from "@/components/tarot/shared/tarot-button";
import { tarotServices } from "@/data/tarot-services";
import { Disclaimer } from "@/components/tarot/shared/disclaimer";
import { Reveal } from "@/components/tarot/shared/reveal";

export const metadata = {
  title: "Bảng Giá Dịch Vụ Tarot | Friday Tarot",
  description: "Chi tiết các gói trải bài Tarot học thuật phản tư: Phiên Một Câu Hỏi, Phiên Chuyên Sâu, Phiên Tổng Quan. Hướng dẫn chọn gói phù hợp với nhu cầu."
};

export default function TarotServicesPage() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(price);
  };

  const limits = [
    "Dự đoán tương lai xa cố định hoặc bói ngày mất.",
    "Bói bài để xâm phạm quyền riêng tư của bên thứ ba.",
    "Đưa ra lời khuyên thay thế cho tư vấn tâm lý chuyên sâu.",
    "Khuyên cúng bái giải hạn hoặc mang tính mê tín hù dọa.",
    "Tư vấn đầu tư tài chính, chứng khoán, hay mua bán bất động sản."
  ];

  return (
    <div className="py-12 md:py-20 space-y-16 sm:space-y-24 bg-[#050505]">
      {/* 1. Intro Header */}
      <Container>
        <SectionHeading
          eyebrow="Bảng Giá Dịch Vụ"
          title="Đối thoại phản tư & Làm rõ băn khoăn"
          description="Chúng tôi cam kết cung cấp dịch vụ chuyên nghiệp, học thuật, tuyệt đối tôn trọng quyền tự quyết của khách hàng."
          align="center"
        />

        <div className="max-w-[800px] mx-auto">
          <Disclaimer variant="info" className="p-5" />
        </div>
      </Container>

      {/* 2. Detail Cards & Scope */}
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tarotServices.map((service, index) => {
            const isRec = service.recommended;
            return (
              <Reveal key={service.id} delay={index * 0.1} className="h-full">
                <TarotCard
                  hoverEffect={false}
                  glow="none"
                  className={`h-full flex flex-col justify-between p-8 border-[#242424] relative ${
                    isRec ? "border-white bg-[#141414]" : "bg-[#0d0d0d]"
                  }`}
                >
                  {isRec && (
                    <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-white text-black px-4 py-0.5 text-[9px] uppercase tracking-widest font-extrabold">
                      Được khuyên dùng nhiều nhất
                    </span>
                  )}

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-cormorant text-2xl text-[#f5f5f5] font-bold">
                        {service.name}
                      </h3>
                      <p className="text-xs text-[#b3b3b3] leading-relaxed font-sans font-light">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="flex justify-between items-baseline py-3 border-y border-[#242424]/40">
                      <span className="text-xs text-[#f5f5f5] font-sans font-semibold flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {service.durationMinutes} phút
                      </span>
                      <span className="text-lg sm:text-xl font-bold font-sans text-[#f5f5f5]">
                        {formatPrice(service.price)}
                      </span>
                    </div>

                    <ul className="space-y-3 font-sans text-xs sm:text-sm text-[#b3b3b3]">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex gap-2 items-start font-light leading-relaxed">
                          <Check className="h-4 w-4 text-[#f5f5f5] flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <Link href={`/tarot/dat-lich?service=${service.slug}`} className="w-full block">
                      <TarotButton variant="primary" fullWidth>
                        Đặt lịch trải bài
                      </TarotButton>
                    </Link>
                  </div>
                </TarotCard>
              </Reveal>
            );
          })}
        </div>
      </Container>

      {/* 3. Package Comparison (Desktop only, responsive blocks on mobile) */}
      <section className="py-16 bg-[#101010] border-y border-[#242424]">
        <Container className="max-w-[1000px]">
          <h3 className="font-cormorant text-2xl sm:text-3xl text-[#f5f5f5] font-bold mb-8 text-center uppercase tracking-wider">
            So sánh quyền lợi các gói
          </h3>

          <div className="overflow-x-auto hidden md:block">
            <table className="w-full text-left font-sans border-collapse text-xs sm:text-sm text-[#b3b3b3]">
              <thead>
                <tr className="border-b border-[#242424] text-[#f5f5f5]">
                  <th className="py-4 font-bold uppercase tracking-wider">Quyền lợi</th>
                  {tarotServices.map(s => (
                    <th key={s.id} className="py-4 px-6 font-bold uppercase tracking-wider text-center">
                      {s.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242424]/60">
                <tr>
                  <td className="py-4 font-medium text-[#f5f5f5]">Thời lượng tối đa</td>
                  <td className="py-4 text-center">30 Phút</td>
                  <td className="py-4 text-center text-[#f5f5f5] font-bold">60 Phút</td>
                  <td className="py-4 text-center">90 Phút</td>
                </tr>
                <tr>
                  <td className="py-4 font-medium text-[#f5f5f5]">Số lượng câu hỏi hỗ trợ</td>
                  <td className="py-4 text-center">1 câu hỏi cụ thể</td>
                  <td className="py-4 text-center text-[#f5f5f5] font-bold">2 - 3 câu liên quan</td>
                  <td className="py-4 text-center">Không giới hạn (nhiều chủ đề)</td>
                </tr>
                <tr>
                  <td className="py-4 font-medium text-[#f5f5f5]">Sơ đồ trải bài sử dụng</td>
                  <td className="py-4 text-center">Trải bài 3 - 5 lá tiêu chuẩn</td>
                  <td className="py-4 text-center text-[#f5f5f5] font-bold">Trải bài tùy chỉnh (7 - 9 lá)</td>
                  <td className="py-4 text-center">Trải bài lớn toàn cảnh (12+ lá)</td>
                </tr>
                <tr>
                  <td className="py-4 font-medium text-[#f5f5f5]">Tài liệu tổng hợp (PDF)</td>
                  <td className="py-4 text-center">Tóm tắt ngắn gọn</td>
                  <td className="py-4 text-center text-[#f5f5f5] font-bold">Tài liệu chi tiết kèm phân tích</td>
                  <td className="py-4 text-center">Tài liệu đầy đủ + Kế hoạch phản tư</td>
                </tr>
                <tr>
                  <td className="py-4 font-medium text-[#f5f5f5]">Hỗ trợ hỏi đáp sau phiên</td>
                  <td className="py-4 text-center"><X className="h-4 w-4 text-[#f5f5f5] mx-auto" /></td>
                  <td className="py-4 text-center text-[#f5f5f5] font-bold"><Check className="h-4 w-4 text-[#f5f5f5] mx-auto" /></td>
                  <td className="py-4 text-center"><Check className="h-4 w-4 text-[#f5f5f5] mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-4 text-center text-xs text-[#b3b3b3]">
            Vui lòng xem thông tin chi tiết các gói ở phần mô tả thẻ bên trên.
          </div>
        </Container>
      </section>

      {/* 4. Limitations / Scope of Non-Support */}
      <Container className="max-w-[800px]">
        <div className="border border-[#242424] bg-[#0d0d0d] p-6 md:p-10 space-y-6">
          <div className="flex gap-3 items-center border-b border-[#242424] pb-4">
            <AlertTriangle className="h-6 w-6 text-[#f5f5f5]" />
            <h3 className="font-cormorant text-xl sm:text-2xl text-[#f5f5f5] font-bold uppercase tracking-wider">
              Khía cạnh KHÔNG HỖ TRỢ trả bài
            </h3>
          </div>
          <p className="text-xs text-[#b3b3b3] leading-relaxed font-sans font-light">
            Chúng tôi tuân thủ nghiêm ngặt chuẩn mực đạo đức Tarot học thuật và từ chối các phiên đọc bài thuộc các chủ đề sau để bảo vệ an toàn tinh thần cho khách hàng:
          </p>
          <ul className="space-y-3 font-sans text-xs text-[#b3b3b3]">
            {limits.map((limit, idx) => (
              <li key={idx} className="flex gap-2 items-start font-light leading-relaxed">
                <X className="h-4 w-4 text-[#f5f5f5] flex-shrink-0 mt-0.5" />
                <span>{limit}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}
