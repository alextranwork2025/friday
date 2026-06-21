import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAdjacentTarotLessons,
  getTarotLessonBySlug,
  tarotLessons,
} from "@/data/tarot-lessons";
import { LessonExperience } from "@/components/tarot/learning/lesson-experience";

type TarotLessonPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return tarotLessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: TarotLessonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getTarotLessonBySlug(slug);

  if (!lesson) {
    return {
      title: "Không tìm thấy bài học | Friday Tarot",
    };
  }

  return {
    title: `${lesson.nameEnglish} trong Tarot: Ý nghĩa, biểu tượng và câu hỏi phản tư`,
    description: lesson.excerpt,
    alternates: {
      canonical: `/tarot/hoc-78-la/${lesson.slug}`,
    },
    openGraph: {
      title: `${lesson.nameEnglish} | Hành trình 78 lá Tarot`,
      description: lesson.excerpt,
      url: `/tarot/hoc-78-la/${lesson.slug}`,
      type: "article",
    },
  };
}

export default async function TarotLessonPage({ params }: TarotLessonPageProps) {
  const { slug } = await params;
  const lesson = getTarotLessonBySlug(slug);

  if (!lesson) notFound();

  const adjacent = getAdjacentTarotLessons(lesson.order);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${lesson.nameEnglish} trong Tarot`,
    description: lesson.excerpt,
    inLanguage: "vi",
    isPartOf: {
      "@type": "Course",
      name: "Hành trình 78 lá Tarot",
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Tarot",
          item: "/tarot",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Hành trình 78 lá",
          item: "/tarot/hoc-78-la",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: lesson.nameEnglish,
          item: `/tarot/hoc-78-la/${lesson.slug}`,
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LessonExperience
        lesson={lesson}
        previous={adjacent.previous}
        next={adjacent.next}
      />
    </>
  );
}
