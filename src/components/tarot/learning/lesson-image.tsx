import { TarotLesson } from "@/types/tarot-types";
import { cn } from "@/lib/utils";

type LessonImageProps = {
  lesson: TarotLesson;
  className?: string;
};

export function LessonImage({ lesson, className }: LessonImageProps) {
  const roman =
    lesson.arcana === "major"
      ? lesson.cardNumber === 0
        ? "0"
        : String(lesson.cardNumber).padStart(2, "0")
      : String(lesson.order).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative aspect-[3/5] overflow-hidden border border-[#242424] bg-[#0d0d0d] p-4 text-[#f5f5f5]",
        className
      )}
      aria-label={`Hình minh họa đơn sắc cho ${lesson.nameEnglish}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:22px_22px] opacity-50" />
      <div className="relative z-10 flex h-full flex-col justify-between border border-[#3a3a3a] p-4">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em]">
          <span>{roman}</span>
          <span>{lesson.arcana === "major" ? "Major" : lesson.suit}</span>
        </div>
        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-[#3a3a3a]">
          <div className="h-16 w-16 rotate-45 border border-white/70" />
        </div>
        <div className="space-y-1 text-center">
          <p className="font-cormorant text-xl italic leading-none">
            {lesson.nameEnglish}
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#b3b3b3]">
            {lesson.nameVietnamese}
          </p>
        </div>
      </div>
    </div>
  );
}
