import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { featuredTarotLessons } from "@/data/tarot-lessons";
import { LessonImage } from "../learning/lesson-image";
import { SectionHeading } from "../shared/section-heading";

export function FeaturedLessons() {
  return (
    <section className="border-b border-[#242424] bg-[#050505] py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Bài học nổi bật"
          title="Bắt đầu từ những lá bài mở đường"
          description="Sáu lá bài tiêu biểu giúp bạn làm quen với cách đọc biểu tượng trước khi đi vào toàn bộ 78 lá."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredTarotLessons.map((lesson) => (
            <article key={lesson.id} className="group grid gap-5 border border-[#242424] bg-[#0d0d0d] p-5 sm:grid-cols-[140px_1fr]">
              <LessonImage lesson={lesson} className="max-w-[180px]" />
              <div className="flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#b3b3b3]">
                    Bài {String(lesson.order).padStart(2, "0")} — {lesson.status === "published" ? "Đã có bài học" : "Sắp ra mắt"}
                  </p>
                  <h3 className="font-cormorant text-3xl font-semibold text-[#f5f5f5]">
                    {lesson.nameEnglish}
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[#b3b3b3]">
                    {lesson.nameVietnamese}
                  </p>
                  <p className="text-sm leading-relaxed text-[#b3b3b3]">
                    {lesson.excerpt}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#b3b3b3]">
                    <Clock className="h-3.5 w-3.5" />
                    {lesson.durationMinutes} phút
                  </span>
                  <Link
                    href={`/tarot/hoc-78-la/${lesson.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#f5f5f5]"
                  >
                    Xem bài <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
