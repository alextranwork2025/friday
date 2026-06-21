"use client";

import * as React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { TarotLesson, TarotLessonProgress } from "@/types/tarot-types";
import { tarotLessonGroups } from "@/data/tarot-lessons";
import { tarotProgressStore } from "@/lib/tarot-progress";
import { cn } from "@/lib/utils";
import { TarotButton } from "../shared/tarot-button";
import { ProgressIndicator } from "../shared/progress-indicator";
import { LessonCard } from "./lesson-card";

type LessonFilter = "all" | "major" | "wands" | "cups" | "swords" | "pentacles";
type ProgressFilter = "all" | "completed" | "not_started" | "favorite";

type CourseOverviewProps = {
  lessons: TarotLesson[];
};

const filterLabels: { id: LessonFilter; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "major", label: "Major Arcana" },
  { id: "wands", label: "Bộ Gậy" },
  { id: "cups", label: "Bộ Cốc" },
  { id: "swords", label: "Bộ Kiếm" },
  { id: "pentacles", label: "Bộ Tiền" },
];

const progressFilters: { id: ProgressFilter; label: string }[] = [
  { id: "all", label: "Mọi trạng thái" },
  { id: "completed", label: "Đã hoàn thành" },
  { id: "not_started", label: "Chưa học" },
  { id: "favorite", label: "Yêu thích" },
];

export function CourseOverview({ lessons }: CourseOverviewProps) {
  const [query, setQuery] = React.useState("");
  const [group, setGroup] = React.useState<LessonFilter>("all");
  const [progressFilter, setProgressFilter] = React.useState<ProgressFilter>("all");
  const [progress, setProgress] = React.useState<Record<string, TarotLessonProgress>>({});
  const [lastLesson, setLastLesson] = React.useState<string | null>(null);

  React.useEffect(() => {
    queueMicrotask(() => {
      setProgress(tarotProgressStore.getAll());
      setLastLesson(tarotProgressStore.getLastLesson());
    });
  }, []);

  const completedCount = Object.values(progress).filter(
    (item) => item.status === "completed"
  ).length;
  const publishedCount = lessons.filter((lesson) => lesson.status === "published").length;
  const completionPercent =
    publishedCount > 0 ? Math.round((completedCount / publishedCount) * 100) : 0;

  const filteredLessons = lessons.filter((lesson) => {
    const matchesQuery = `${lesson.nameEnglish} ${lesson.nameVietnamese}`
      .toLowerCase()
      .includes(query.toLowerCase().trim());
    const matchesGroup =
      group === "all" ||
      (group === "major" && lesson.arcana === "major") ||
      lesson.suit === group;
    const lessonProgress = progress[lesson.id];
    const matchesProgress =
      progressFilter === "all" ||
      (progressFilter === "completed" && lessonProgress?.status === "completed") ||
      (progressFilter === "not_started" &&
        (!lessonProgress || lessonProgress.status === "not_started")) ||
      (progressFilter === "favorite" && lessonProgress?.favorite);

    return matchesQuery && matchesGroup && matchesProgress;
  });

  const continueHref = lastLesson
    ? `/tarot/hoc-78-la/${lastLesson}`
    : "/tarot/hoc-78-la/the-fool";

  return (
    <div className="space-y-12">
      <section className="border border-[#242424] bg-[#101010] p-5 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#b3b3b3]">
              Tiến độ học tập
            </p>
            <h2 className="font-cormorant text-3xl font-semibold text-[#f5f5f5] md:text-4xl">
              {completedCount}/{publishedCount} bài đã hoàn thành
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#b3b3b3]">
              Tiến độ được lưu trong trình duyệt của bạn bằng localStorage. Phiên bản MVP này có thể thay bằng API tài khoản học viên trong giai đoạn tiếp theo.
            </p>
          </div>
          <div className="space-y-5">
            <ProgressIndicator value={completionPercent} label="Tổng tiến độ" />
            <div className="grid grid-cols-2 gap-3 text-xs text-[#b3b3b3]">
              <div className="border border-[#242424] p-3">
                <span className="block text-2xl font-bold text-[#f5f5f5]">78</span>
                Tổng số bài
              </div>
              <div className="border border-[#242424] p-3">
                <span className="block text-2xl font-bold text-[#f5f5f5]">5h</span>
                Ước tính học
              </div>
            </div>
            <Link href={continueHref}>
              <TarotButton variant="primary" fullWidth>
                Tiếp tục học
              </TarotButton>
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {tarotLessonGroups.map((item) => {
          const groupProgress = lessons.filter((lesson) =>
            item.id === "major" ? lesson.arcana === "major" : lesson.suit === item.id
          );
          const groupCompleted = groupProgress.filter(
            (lesson) => progress[lesson.id]?.status === "completed"
          ).length;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setGroup(item.id)}
              className={cn(
                "border p-4 text-left transition-colors",
                group === item.id
                  ? "border-white bg-white text-black"
                  : "border-[#242424] bg-[#0d0d0d] text-[#f5f5f5] hover:border-[#3a3a3a]"
              )}
            >
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {item.count} bài
              </span>
              <h3 className="mt-3 font-cormorant text-2xl font-semibold">
                {item.label}
              </h3>
              <p className={cn("mt-2 text-xs leading-relaxed", group === item.id ? "text-black" : "text-[#b3b3b3]")}>
                {item.description}
              </p>
              <span className="mt-4 block text-[10px] uppercase tracking-widest">
                {groupCompleted}/{groupProgress.length} hoàn thành
              </span>
            </button>
          );
        })}
      </section>

      <section className="space-y-5">
        <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <span className="sr-only">Tìm bài học theo tên lá bài</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm theo tên lá bài..."
              className="w-full border border-[#242424] bg-[#050505] py-3 pl-10 pr-4 text-sm text-[#f5f5f5] outline-none transition-colors placeholder:text-[#777777] focus:border-white"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {progressFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setProgressFilter(item.id)}
                className={cn(
                  "border px-3 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors",
                  progressFilter === item.id
                    ? "border-white bg-white text-black"
                    : "border-[#242424] text-[#b3b3b3] hover:border-white hover:text-[#f5f5f5]"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {filterLabels.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setGroup(item.id)}
              className={cn(
                "border px-3 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors",
                group === item.id
                  ? "border-white bg-white text-black"
                  : "border-[#242424] text-[#b3b3b3] hover:border-white hover:text-[#f5f5f5]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {filteredLessons.length === 0 ? (
        <div className="border border-dashed border-[#3a3a3a] p-10 text-center text-sm text-[#b3b3b3]">
          Không tìm thấy bài học phù hợp. Hãy thử bỏ bớt bộ lọc hoặc tìm bằng tên tiếng Anh.
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {filteredLessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              progress={progress[lesson.id]}
            />
          ))}
        </section>
      )}
    </div>
  );
}
