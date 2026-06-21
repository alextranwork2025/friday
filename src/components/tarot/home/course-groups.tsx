import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { tarotLessonGroups } from "@/data/tarot-lessons";
import { SectionHeading } from "../shared/section-heading";

export function CourseGroups() {
  return (
    <section className="border-b border-[#242424] bg-[#101010] py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Nhóm bài học"
          title="Năm nhóm để đi hết một bộ bài"
          description="Bắt đầu từ các nguyên mẫu lớn, sau đó đi vào bốn nhóm trải nghiệm đời sống: ý chí, cảm xúc, tư duy và nguồn lực."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {tarotLessonGroups.map((group, index) => (
            <article key={group.id} className="border border-[#242424] bg-[#0d0d0d] p-5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#b3b3b3]">
                0{index + 1} — {group.count} bài
              </span>
              <h3 className="mt-5 font-cormorant text-3xl font-semibold text-[#f5f5f5]">
                {group.label}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#b3b3b3]">
                {group.description}
              </p>
              <div className="mt-6">
                <div className="h-1 bg-[#1c1c1c]">
                  <div className="h-full bg-white" style={{ width: `${index === 0 ? 14 : 0}%` }} />
                </div>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-[#777777]">
                  Tiến độ mẫu {index === 0 ? "14%" : "0%"}
                </p>
              </div>
              <Link
                href={`/tarot/hoc-78-la?group=${group.id}`}
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#f5f5f5]"
              >
                Xem bài học <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
