import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { Reveal } from "../shared/reveal";

export function TarotProcess() {
  const steps = [
    {
      num: "01",
      title: "Chọn chủ đề băn khoăn",
      desc: "Lựa chọn gói dịch vụ tương ứng với phạm vi câu hỏi và chủ đề bạn đang muốn làm rõ (Công việc, Tình cảm, Tổng thể)."
    },
    {
      num: "02",
      title: "Gửi câu hỏi ban đầu",
      desc: "Trong quá trình đặt lịch, bạn ghi nhận những câu hỏi hoặc băn khoăn thô để giúp Reader hiểu định hướng phiên đọc."
    },
    {
      num: "03",
      title: "Làm rõ bối cảnh",
      desc: "Khi bắt đầu phiên đọc, Reader đối thoại ngắn để làm rõ bối cảnh thực tế và cùng bạn tinh chỉnh lại câu hỏi tối ưu."
    },
    {
      num: "04",
      title: "Thực hiện trải bài",
      desc: "Reader tiến hành xáo bài trực tiếp trước camera (hoặc rút trực tiếp) dựa trên cấu trúc trải bài đã chốt."
    },
    {
      num: "05",
      title: "Phân tích & Trao đổi",
      desc: "Reader phân tích chi tiết biểu tượng kết hợp đối thoại hai chiều, kiểm chứng cảm xúc và suy nghĩ nội tại của bạn."
    },
    {
      num: "06",
      title: "Tổng kết góc nhìn",
      desc: "Sau phiên, bạn nhận tài liệu tổng hợp bao gồm ảnh trải bài, các từ khóa cốt lõi và các câu hỏi tự phản tư tiếp theo."
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#111018] relative border-b border-tarot-border">
      <Container>
        <SectionHeading
          eyebrow="Quy Trình Trải Bài"
          title="Hành trình đồng hành rõ ràng và khoa học"
          description="Chúng tôi tối ưu hóa từng bước từ khi bạn đặt lịch đến khi kết thúc phiên trải bài, đảm bảo không gian phản tư riêng tư, có phương pháp."
          align="center"
        />

        {/* Timeline stepper wrapper */}
        <div className="relative">
          {/* Central dashed line (Desktop Only) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] border-l border-dashed border-tarot-border/80 -translate-x-1/2 z-0"></div>

          <div className="space-y-12 lg:space-y-20 relative z-10">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center justify-between gap-8 w-full ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Box */}
                  <div className="w-full lg:w-[45%]">
                    <Reveal delay={0.1} yOffset={15} className={`space-y-3 ${isEven ? "lg:text-left" : "lg:text-right"}`}>
                      <span className="font-cormorant text-4xl sm:text-5xl font-extrabold text-tarot-gold opacity-50 block leading-none">
                        {step.num}
                      </span>
                      <h3 className="font-cormorant text-xl sm:text-2xl text-tarot-text font-bold tracking-wide">
                        {step.title}
                      </h3>
                      <p className={`text-xs sm:text-sm text-tarot-text-muted leading-relaxed font-sans font-light max-w-lg ${
                        isEven ? "lg:mr-auto" : "lg:ml-auto"
                      }`}>
                        {step.desc}
                      </p>
                    </Reveal>
                  </div>

                  {/* Bullet point on line (Desktop Only) */}
                  <div className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full border border-tarot-gold bg-[#08070d] z-20 text-tarot-gold font-mono text-xs font-bold">
                    {step.num}
                  </div>

                  {/* Empty placeholder to balance grid (Desktop Only) */}
                  <div className="hidden lg:block w-[45%]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
