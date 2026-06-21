import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Lock, Star } from "lucide-react";
import { TarotLesson, TarotLessonProgress } from "@/types/tarot-types";
import { cn } from "@/lib/utils";
import { TarotCard } from "../shared/tarot-card";
import { ProgressIndicator } from "../shared/progress-indicator";
import { LessonImage } from "./lesson-image";

type LessonCardProps = {
  lesson: TarotLesson;
  progress?: TarotLessonProgress;
};

const statusLabel = (lesson: TarotLesson, progress?: TarotLessonProgress) => {
  if (lesson.status === "coming_soon") return "Sắp ra mắt";
  if (progress?.status === "completed") return "Đã hoàn thành";
  if (progress?.status === "in_progress") return "Đang học";
  return "Chưa bắt đầu";
};

export function LessonCard({ lesson, progress }: LessonCardProps) {
  const isComingSoon = lesson.status === "coming_soon";
  const percent =
    progress?.status === "completed" ? 100 : progress?.status === "in_progress" ? 45 : 0;

  return (
    <TarotCard
      hoverEffect={!isComingSoon}
      className={cn(
        "flex h-full flex-col gap-4 rounded-none p-4",
        isComingSoon && "opacity-70"
      )}
    >
      <LessonImage lesson={lesson} />

      <div className="flex flex-1 flex-col gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-widest text-[#b3b3b3]">
            <span>Bài {String(lesson.order).padStart(2, "0")}/78</span>
            {progress?.favorite ? (
              <Star className="h-3.5 w-3.5 fill-white text-white" aria-label="Yêu thích" />
            ) : null}
          </div>
          <h3 className="font-cormorant text-2xl font-semibold leading-tight text-[#f5f5f5]">
            {lesson.nameEnglish}
          </h3>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#b3b3b3]">
            {lesson.nameVietnamese}
          </p>
          <p className="line-clamp-3 text-xs leading-relaxed text-[#b3b3b3]">
            {lesson.excerpt}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-widest text-[#b3b3b3]">
          <span className="border border-[#242424] px-2 py-1">
            {lesson.arcana === "major" ? "Major Arcana" : `Bộ ${lesson.suit}`}
          </span>
          <span className="inline-flex items-center gap-1 border border-[#242424] px-2 py-1">
            <Clock className="h-3 w-3" />
            {lesson.durationMinutes} phút
          </span>
        </div>

        <ProgressIndicator value={percent} label={statusLabel(lesson, progress)} />

        {isComingSoon ? (
          <div className="inline-flex items-center justify-center gap-2 border border-[#242424] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#777777]">
            <Lock className="h-4 w-4" />
            Đang biên tập
          </div>
        ) : (
          <Link
            href={`/tarot/hoc-78-la/${lesson.slug}`}
            className="inline-flex items-center justify-center gap-2 border border-white bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-black transition-colors hover:bg-transparent hover:text-white"
          >
            {progress?.status === "completed" ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
            Xem bài
          </Link>
        )}
      </div>
    </TarotCard>
  );
}
