import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CourseOverview } from "@/components/tarot/learning/course-overview";
import { SectionHeading } from "@/components/tarot/shared/section-heading";
import { tarotLessons } from "@/data/tarot-lessons";

export const metadata: Metadata = {
  title: "Hành trình 78 lá Tarot | Friday Tarot",
  description:
    "Khám phá ý nghĩa 78 lá Tarot qua các bài học ngắn về biểu tượng, bối cảnh, từ khóa và câu hỏi phản tư.",
  alternates: {
    canonical: "/tarot/hoc-78-la",
  },
  openGraph: {
    title: "Hành trình 78 lá Tarot | Friday Tarot",
    description:
      "Học Tarot qua 78 bài học ngắn, có cấu trúc, tập trung vào biểu tượng và câu hỏi phản tư.",
    url: "/tarot/hoc-78-la",
    type: "website",
  },
};

export default function TarotLearningPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Hành trình 78 lá Tarot",
    description:
      "Khóa học ngắn về 78 lá Tarot theo hướng biểu tượng học và thực hành phản tư.",
    provider: {
      "@type": "Organization",
      name: "Friday Tarot",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      inLanguage: "vi",
    },
  };

  return (
    <div className="bg-[#050505] py-12 text-[#f5f5f5] md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container>
        <SectionHeading
          eyebrow="Hành trình học"
          title="Hành trình 78 lá"
          description="Học Tarot qua những bài học ngắn, tập trung vào biểu tượng, bối cảnh và câu hỏi phản tư. Bạn có thể tìm kiếm, lọc theo nhóm bài và lưu tiến độ ngay trong trình duyệt."
          align="left"
          titleAs="h1"
        />
        <CourseOverview lessons={tarotLessons} />
      </Container>
    </div>
  );
}
