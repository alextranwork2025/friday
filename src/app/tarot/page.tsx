import { TarotHero } from "@/components/tarot/home/tarot-hero";
import { CourseIntroduction } from "@/components/tarot/home/course-introduction";
import { CourseGroups } from "@/components/tarot/home/course-groups";
import { FeaturedLessons } from "@/components/tarot/home/featured-lessons";
import { LearningProcess } from "@/components/tarot/home/learning-process";
import { TarotReaderIntro } from "@/components/tarot/home/tarot-reader-intro";
import { TarotServices } from "@/components/tarot/home/tarot-services";
import { TarotFeaturedArticles } from "@/components/tarot/home/tarot-featured-articles";
import { TarotFaq } from "@/components/tarot/home/tarot-faq";
import { TarotFinalCta } from "@/components/tarot/home/tarot-final-cta";

export default function TarotPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Section 1: Hero */}
      <TarotHero />

      <CourseIntroduction />

      <CourseGroups />

      <FeaturedLessons />

      <LearningProcess />

      <TarotReaderIntro />

      <TarotServices />

      <TarotFeaturedArticles />

      <TarotFaq />

      <TarotFinalCta />
    </div>
  );
}
