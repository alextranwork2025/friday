import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { TarotButton } from "../shared/tarot-button";

const stats = [
  ["22", "lá Major Arcana"],
  ["56", "lá Minor Arcana"],
  ["5", "phần học"],
  ["3-5", "phút mỗi bài"],
  ["78", "câu hỏi phản tư"],
];

export function CourseIntroduction() {
  return (
    <section className="border-b border-[#242424] bg-[#050505] py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading
            eyebrow="Chương trình 78 lá"
            title="78 lá bài. 78 góc nhìn."
            description="Mỗi lá bài được đặt trong cấu trúc ngắn gọn: tinh thần cốt lõi, biểu tượng, bối cảnh ứng dụng, câu hỏi phản tư và quiz kiểm tra nhanh."
            align="left"
            className="mb-0"
          />
          <div className="grid gap-3 sm:grid-cols-5">
            {stats.map(([value, label]) => (
              <div key={label} className="border border-[#242424] bg-[#0d0d0d] p-4">
                <span className="block font-cormorant text-4xl text-[#f5f5f5]">
                  {value}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#b3b3b3]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <Link href="/tarot/hoc-78-la" className="mt-8 inline-flex">
          <TarotButton>Khám phá chương trình</TarotButton>
        </Link>
      </Container>
    </section>
  );
}
