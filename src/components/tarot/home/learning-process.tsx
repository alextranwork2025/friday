import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";

const steps = [
  "Chọn một lá bài",
  "Quan sát hình ảnh và biểu tượng",
  "Đọc ý nghĩa cốt lõi",
  "Khám phá theo từng bối cảnh",
  "Trả lời câu hỏi phản tư",
  "Hoàn thành bài kiểm tra ngắn",
];

export function LearningProcess() {
  return (
    <section className="border-b border-[#242424] bg-[#101010] py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Cách học"
          title="Một nhịp học ngắn, rõ, có điểm dừng"
          description="Mỗi bài học được thiết kế để bạn không chỉ nhớ nghĩa lá bài, mà còn biết đặt câu hỏi và quan sát bối cảnh."
        />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step} className="border border-[#242424] bg-[#0d0d0d] p-6">
              <span className="font-cormorant text-5xl text-[#f5f5f5]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-[#f5f5f5]">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
