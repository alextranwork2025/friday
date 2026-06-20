import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/tarot/shared/section-heading";
import { TarotCard } from "@/components/tarot/shared/tarot-card";
import { TarotButton } from "@/components/tarot/shared/tarot-button";
import { Reveal } from "@/components/tarot/shared/reveal";
import { Book, Compass, FileText, Award, Calendar } from "lucide-react";

export const metadata = {
  title: "Giới Thiệu | Friday Tarot",
  description: "Tìm hiểu hành trình nghiên cứu học thuật, phương pháp luận đối thoại phản tư và bộ nguyên tắc đạo đức nghề nghiệp của Tarot Reader tại Friday Tarot."
};

export default function TarotAboutPage() {
  const books = [
    { title: "Seventy-Eight Degrees of Wisdom", author: "Rachel Pollack", desc: "Tác phẩm kinh điển đặt nền móng cho cách diễn giải biểu tượng tâm lý học của Tarot hiện đại." },
    { title: "Tarot for Change", author: "Jessica Dore", desc: "Kết nối biểu tượng Tarot với các liệu pháp hành vi nhận thức (CBT) và tâm lý học lâm sàng." },
    { title: "The Hero with a Thousand Faces", author: "Joseph Campbell", desc: "Công trình nghiên cứu về hành trình nguyên mẫu người hùng - xương sống của 22 lá ẩn chính." },
    { title: "Jung and Tarot: An Archetypal Journey", author: "Sallie Nichols", desc: "Phân tích mối liên hệ sâu sắc giữa các lá bài Tarot và lý thuyết vô thức tập thể của C.G. Jung." }
  ];

  const ethics = [
    { title: "Bảo mật tuyệt đối", desc: "Không chia sẻ câu chuyện, danh tính hay chi tiết trải bài của bạn dưới bất kỳ hình thức nào." },
    { title: "Quyền tự quyết tối cao", desc: "Tarot chỉ cung cấp góc nhìn và chất liệu tham khảo. Quyền quyết định cuộc đời hoàn toàn thuộc về bạn." },
    { title: "Không mê tín dị đoan", desc: "Không phán xét số mệnh cố định, không khuyên cúng bái giải hạn hay đưa ra dự báo tiêu cực gây hoang mang." },
    { title: "Ranh giới chuyên môn", desc: "Sẵn sàng từ chối và định hướng bạn tìm đến các chuyên gia tâm lý, y tế hoặc pháp lý khi bối cảnh vượt quá giới hạn Tarot." }
  ];

  return (
    <div className="py-12 md:py-20 space-y-16 sm:space-y-24 bg-[#08070d]">
      {/* 1. Hero / Intro */}
      <Container className="max-w-[900px]">
        <SectionHeading
          eyebrow="Về Tarot Reader"
          title="Nghiên cứu biểu tượng & Thực hành phản tư"
          description="Tìm hiểu hành trình tiếp cận Tarot học thuật như một công cụ hỗ trợ tư duy, dọn dẹp tâm trí và khai mở những góc nhìn khách quan."
          align="center"
        />

        <Reveal delay={0.2} className="space-y-6 text-tarot-text-muted leading-relaxed font-sans font-light text-sm sm:text-base">
          <p>
            Chào bạn, tôi là người sáng lập và thực hành Tarot tại <strong>Friday Tarot</strong>. Với niềm đam mê đối với biểu tượng học (Symbolism) và các học thuyết tâm lý học hành vi, tôi hướng tới việc gỡ bỏ các định kiến mê tín xung quanh bộ bài Tarot, định vị nó như một công cụ hỗ trợ tư duy hữu hiệu.
          </p>
          <p>
            Đối với tôi, Tarot không phải là những lời phán quyết thần bí về định mệnh, mà là một chiếc gương phản chiếu tâm trí. Khi chúng ta đối diện với các ngã rẽ cuộc đời, các lá bài đóng vai trò như những biểu tượng kích hoạt tư duy, giúp bạn gọi tên cảm xúc và nhận diện các điểm nghẽn nhận thức mà trước đó bạn có thể bỏ qua.
          </p>
        </Reveal>
      </Container>

      {/* 2. Journey & Lineage */}
      <section className="py-16 bg-[#111018] border-y border-tarot-border">
        <Container className="max-w-[1000px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Reveal delay={0.1} className="space-y-4">
              <h3 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold">
                Hành trình nghiên cứu
              </h3>
              <div className="space-y-4 text-xs sm:text-sm text-tarot-text-muted font-sans font-light leading-relaxed">
                <p>
                  Tôi bắt đầu tiếp cận Tarot từ năm 2018. Thay vì học vẹt ý nghĩa lá bài, tôi chọn con đường nghiên cứu nguồn gốc lịch sử của bộ Rider-Waite-Smith thế kỷ 20, tìm hiểu bối cảnh lịch sử của Golden Dawn và hệ thống triết học Hermeticism.
                </p>
                <p>
                  Hơn 5 năm thực hành với hàng ngàn phiên đọc thực chiến, tôi nhận ra rằng những phiên trải bài thành công nhất luôn là những phiên đọc mà khách hàng chủ động đặt câu hỏi mở và coi Tarot là người đối thoại khách quan, thay vì chờ đợi một lời tiên tri thụ động.
                </p>
              </div>
            </Reveal>

            {/* Dynamic system check cards */}
            <Reveal delay={0.2} className="space-y-4">
              <h3 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold">
                Hệ thống & Phương pháp sử dụng
              </h3>
              <div className="space-y-4">
                <div className="p-4 border border-tarot-border bg-tarot-card flex gap-3">
                  <Compass className="h-5 w-5 text-tarot-gold flex-shrink-0 mt-0.5" />
                  <div className="space-y-1 font-sans text-xs">
                    <span className="font-semibold text-tarot-text block">Bộ bài tiêu chuẩn Rider-Waite-Smith</span>
                    <p className="text-tarot-text-muted font-light leading-relaxed">Hệ thống biểu tượng trực quan, chuẩn mực nhất cho việc thực hành phân tích nguyên mẫu tâm lý học.</p>
                  </div>
                </div>
                <div className="p-4 border border-tarot-border bg-tarot-card flex gap-3">
                  <FileText className="h-5 w-5 text-tarot-primary flex-shrink-0 mt-0.5" />
                  <div className="space-y-1 font-sans text-xs">
                    <span className="font-semibold text-tarot-text block">Trải bài Tự thiết kế (Custom Spreads)</span>
                    <p className="text-tarot-text-muted font-light leading-relaxed">Chúng tôi không ép buộc khách hàng vào các trải bài có sẵn mà luôn tinh chỉnh sơ đồ trải bài tương ứng với bối cảnh câu chuyện.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. Books & References */}
      <Container className="max-w-[1000px]">
        <div className="space-y-8">
          <div className="text-center md:text-left space-y-2">
            <h3 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold">
              Tài liệu & Sách tham khảo chính
            </h3>
            <p className="text-xs sm:text-sm text-tarot-text-muted font-sans font-light">
              Chúng tôi luôn minh bạch về cơ sở lý thuyết để khách hàng hiểu rõ nguồn gốc kiến thức.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {books.map((book, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <TarotCard hoverEffect glow="purple" className="h-full p-6 flex gap-4">
                  <Book className="h-6 w-6 text-tarot-gold flex-shrink-0 mt-0.5" />
                  <div className="space-y-1.5 font-sans">
                    <h4 className="font-semibold text-tarot-text text-sm sm:text-base leading-tight">
                      {book.title}
                    </h4>
                    <span className="text-[10px] text-tarot-primary font-bold uppercase tracking-wider block">
                      Tác giả: {book.author}
                    </span>
                    <p className="text-xs text-tarot-text-muted leading-relaxed font-light">
                      {book.desc}
                    </p>
                  </div>
                </TarotCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>

      {/* 4. Code of Ethics */}
      <section className="py-16 bg-[#111018] border-y border-tarot-border">
        <Container className="max-w-[800px]">
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <Award className="h-10 w-10 text-tarot-gold mx-auto animate-pulse" />
              <h3 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold">
                Bộ nguyên tắc đạo đức hành nghề
              </h3>
              <p className="text-xs sm:text-sm text-tarot-text-muted font-sans font-light max-w-md mx-auto">
                Cam kết duy trì chuẩn mực cao nhất để bảo vệ quyền lợi và sự an toàn tâm lý của bạn.
              </p>
            </div>

            <div className="space-y-4">
              {ethics.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.05}>
                  <div className="p-5 bg-tarot-card border border-tarot-border font-sans text-xs sm:text-sm flex gap-4">
                    <span className="font-cormorant text-lg sm:text-xl font-bold text-tarot-gold">
                      0{idx + 1}
                    </span>
                    <div className="space-y-1">
                      <span className="font-bold text-tarot-text uppercase tracking-wider block">
                        {item.title}
                      </span>
                      <p className="text-tarot-text-muted font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Booking CTA */}
      <Container className="max-w-[800px]">
        <div className="border border-tarot-border bg-tarot-card p-8 md:p-12 flex flex-col items-center text-center gap-5">
          <Calendar className="h-8 w-8 text-tarot-gold" />
          <h3 className="font-cormorant text-2xl sm:text-3xl text-tarot-text font-bold">
            Trải nghiệm một phiên đọc có phương pháp
          </h3>
          <p className="text-xs sm:text-sm text-tarot-text-muted font-sans font-light leading-relaxed max-w-md">
            Hãy bắt đầu bằng một chủ đề bạn đang muốn phản tư. Đặt lịch hẹn trực tuyến ngay hôm nay để nhận được một góc nhìn khách quan, khoa học.
          </p>
          <Link href="/tarot/dat-lich">
            <TarotButton variant="gold" className="px-6 py-3">
              Đặt lịch ngay hôm nay
            </TarotButton>
          </Link>
        </div>
      </Container>
    </div>
  );
}
