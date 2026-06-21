"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Star } from "lucide-react";
import { TarotLesson } from "@/types/tarot-types";
import { tarotProgressStore } from "@/lib/tarot-progress";
import { cn } from "@/lib/utils";
import { TarotButton } from "../shared/tarot-button";
import { ProgressIndicator } from "../shared/progress-indicator";
import { LessonImage } from "./lesson-image";

type LessonExperienceProps = {
  lesson: TarotLesson;
  previous?: TarotLesson;
  next?: TarotLesson;
};

export function LessonExperience({
  lesson,
  previous,
  next,
}: LessonExperienceProps) {
  const [note, setNote] = React.useState("");
  const [favorite, setFavorite] = React.useState(false);
  const [completed, setCompleted] = React.useState(false);
  const [selectedAnswers, setSelectedAnswers] = React.useState<Record<string, number>>({});
  const [showResults, setShowResults] = React.useState(false);

  React.useEffect(() => {
    const stored = tarotProgressStore.get(lesson.id);
    queueMicrotask(() => {
      setNote(stored.note ?? "");
      setFavorite(stored.favorite);
      setCompleted(stored.status === "completed");
    });
    tarotProgressStore.setLastLesson(lesson.slug);
    if (stored.status === "not_started") {
      tarotProgressStore.setStatus(lesson.id, "in_progress");
    }
  }, [lesson.id, lesson.slug]);

  const quizScore = lesson.quiz.reduce((score, item) => {
    return selectedAnswers[item.id] === item.correctAnswer ? score + 1 : score;
  }, 0);
  const quizPercent = lesson.quiz.length > 0 ? (quizScore / lesson.quiz.length) * 100 : 0;

  const saveNote = () => {
    tarotProgressStore.setNote(lesson.id, note);
  };

  const toggleFavorite = () => {
    const nextFavorite = !favorite;
    setFavorite(nextFavorite);
    tarotProgressStore.setFavorite(lesson.id, nextFavorite);
  };

  const finishLesson = () => {
    setShowResults(true);
    tarotProgressStore.setQuizScore(lesson.id, Math.round(quizPercent));
    tarotProgressStore.setStatus(lesson.id, "completed");
    setCompleted(true);
  };

  return (
    <article className="bg-[#050505] py-10 text-[#f5f5f5] md:py-16">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[360px_1fr] lg:px-8">
        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <Link
            href="/tarot/hoc-78-la"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#b3b3b3] transition-colors hover:text-[#f5f5f5]"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại 78 lá
          </Link>
          <LessonImage lesson={lesson} className="mx-auto max-w-[320px]" />
          <ProgressIndicator
            value={completed ? 100 : 45}
            label={completed ? "Đã hoàn thành" : "Đang học"}
          />
          <button
            type="button"
            onClick={toggleFavorite}
            className={cn(
              "flex w-full items-center justify-center gap-2 border px-4 py-3 text-xs font-bold uppercase tracking-widest transition-colors",
              favorite
                ? "border-white bg-white text-black"
                : "border-[#3a3a3a] text-[#f5f5f5] hover:border-white"
            )}
          >
            <Star className={cn("h-4 w-4", favorite && "fill-black")} />
            {favorite ? "Đã lưu yêu thích" : "Lưu yêu thích"}
          </button>
        </aside>

        <div className="min-w-0 space-y-12">
          <header className="border-b border-[#242424] pb-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#b3b3b3]">
              Bài {String(lesson.order).padStart(2, "0")}/78
            </p>
            <h1 className="mt-4 font-cormorant text-5xl font-semibold uppercase leading-none text-[#f5f5f5] md:text-7xl">
              {lesson.nameEnglish}
            </h1>
            <p className="mt-3 font-cormorant text-3xl italic text-[#b3b3b3]">
              {lesson.nameVietnamese}
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-widest text-[#b3b3b3]">
              <span className="border border-[#242424] px-3 py-1.5">
                {lesson.arcana === "major"
                  ? `Major Arcana — Lá số ${lesson.cardNumber}`
                  : `Minor Arcana — Bộ ${lesson.suit}`}
              </span>
              <span className="border border-[#242424] px-3 py-1.5">
                {lesson.durationMinutes} phút học
              </span>
              <span className="border border-[#242424] px-3 py-1.5">
                {completed ? "Đã hoàn thành" : "Đang học"}
              </span>
            </div>
          </header>

          <LessonSection title="1. Tinh thần cốt lõi">
            <p>{lesson.summary}</p>
          </LessonSection>

          <div className="grid gap-6 md:grid-cols-2">
            <KeywordBlock title="2. Từ khóa xuôi" keywords={lesson.uprightKeywords} />
            <KeywordBlock title="3. Từ khóa ngược" keywords={lesson.reversedKeywords} />
          </div>

          <LessonSection title="4. Biểu tượng nổi bật">
            <div className="grid gap-4 md:grid-cols-2">
              {lesson.symbols.map((symbol) => (
                <div key={symbol.title} className="border border-[#242424] bg-[#0d0d0d] p-5">
                  <h3 className="font-cormorant text-2xl font-semibold text-[#f5f5f5]">
                    {symbol.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b3b3b3]">
                    {symbol.description}
                  </p>
                </div>
              ))}
            </div>
          </LessonSection>

          <LessonSection title="5. Ý nghĩa theo bối cảnh">
            <Meaning title="Tổng quan" text={lesson.meanings.general} />
            <Meaning title="Trong tình cảm" text={lesson.meanings.love} />
            <Meaning title="Trong công việc" text={lesson.meanings.career} />
            <Meaning title="Trong phát triển bản thân" text={lesson.meanings.personalGrowth} />
            <Meaning title="Khi lá bài xuất hiện ngược" text={lesson.meanings.reversed} />
          </LessonSection>

          <LessonSection title="6. Câu hỏi phản tư">
            <ol className="space-y-3">
              {lesson.reflectionQuestions.map((question, index) => (
                <li key={question} className="border-l border-white/50 pl-4 text-[#b3b3b3]">
                  <span className="mr-2 text-[#f5f5f5]">{index + 1}.</span>
                  {question}
                </li>
              ))}
            </ol>
          </LessonSection>

          <LessonSection title="7. Kiểm tra nhanh">
            <div className="space-y-5">
              {lesson.quiz.map((item) => (
                <fieldset key={item.id} className="border border-[#242424] p-5">
                  <legend className="px-2 text-sm font-bold text-[#f5f5f5]">
                    {item.question}
                  </legend>
                  <div className="mt-4 space-y-2">
                    {item.options.map((option, index) => {
                      const selected = selectedAnswers[item.id] === index;
                      const isCorrect = showResults && index === item.correctAnswer;
                      return (
                        <label
                          key={option}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 border p-3 text-sm transition-colors",
                            selected
                              ? "border-white bg-white text-black"
                              : "border-[#242424] text-[#b3b3b3] hover:border-[#3a3a3a]",
                            isCorrect && "border-white"
                          )}
                        >
                          <input
                            type="radio"
                            name={item.id}
                            checked={selected}
                            onChange={() =>
                              setSelectedAnswers((current) => ({
                                ...current,
                                [item.id]: index,
                              }))
                            }
                            className="mt-1"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  {showResults ? (
                    <p className="mt-4 text-xs leading-relaxed text-[#b3b3b3]">
                      <CheckCircle2 className="mr-1 inline h-4 w-4 text-[#f5f5f5]" />
                      Đáp án đúng: {item.options[item.correctAnswer]}. {item.explanation}
                    </p>
                  ) : null}
                </fieldset>
              ))}
            </div>
          </LessonSection>

          <LessonSection title="8. Ghi chú cá nhân">
            <label className="block">
              <span className="sr-only">Ghi chú cá nhân cho bài học</span>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                onBlur={saveNote}
                rows={5}
                placeholder="Ghi lại liên tưởng, câu hỏi hoặc ví dụ cá nhân của bạn..."
                className="w-full border border-[#242424] bg-[#0a0a0a] p-4 text-sm text-[#f5f5f5] outline-none placeholder:text-[#777777] focus:border-white"
              />
            </label>
            <p className="mt-2 text-xs text-[#777777]">
              Ghi chú được lưu cục bộ trên trình duyệt này.
            </p>
          </LessonSection>

          <section className="border border-[#3a3a3a] bg-[#101010] p-6 md:p-8">
            <h2 className="font-cormorant text-3xl font-semibold text-[#f5f5f5]">
              Hoàn thành bài học
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#b3b3b3]">
              Khi bạn đã đọc nội dung, trả lời quiz và ghi lại câu hỏi phản tư, hãy đánh dấu hoàn thành để cập nhật tiến độ.
            </p>
            {showResults ? (
              <p className="mt-4 text-sm font-semibold text-[#f5f5f5]">
                Điểm quiz: {quizScore}/{lesson.quiz.length} câu đúng.
              </p>
            ) : null}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <TarotButton type="button" onClick={finishLesson}>
                Đánh dấu đã hoàn thành
              </TarotButton>
              <Link href="/tarot/dat-lich">
                <TarotButton variant="secondary">
                  Đặt lịch trải bài
                </TarotButton>
              </Link>
            </div>
          </section>

          <section className="border border-[#242424] p-6">
            <h2 className="font-cormorant text-3xl font-semibold">
              Bạn muốn khám phá lá bài này trong câu hỏi cá nhân của mình?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#b3b3b3]">
              Một phiên trải bài có thể giúp bạn đặt lá bài vào đúng bối cảnh và nhìn vấn đề từ nhiều góc độ hơn.
            </p>
            <Link href="/tarot/dat-lich" className="mt-5 inline-flex">
              <TarotButton>Đặt lịch trải bài</TarotButton>
            </Link>
          </section>

          <nav className="grid gap-3 border-t border-[#242424] pt-6 md:grid-cols-3">
            {previous ? (
              <LessonNavLink label="Bài trước" lesson={previous} align="left" />
            ) : (
              <div />
            )}
            <Link
              href="/tarot/hoc-78-la"
              className="flex items-center justify-center border border-[#242424] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#b3b3b3] hover:border-white hover:text-[#f5f5f5]"
            >
              Danh sách 78 lá
            </Link>
            {next ? (
              <LessonNavLink label="Bài tiếp theo" lesson={next} align="right" />
            ) : (
              <div />
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}

function LessonSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5">
      <h2 className="border-b border-[#242424] pb-3 font-cormorant text-3xl font-semibold text-[#f5f5f5]">
        {title}
      </h2>
      <div className="space-y-4 text-sm leading-7 text-[#b3b3b3]">{children}</div>
    </section>
  );
}

function KeywordBlock({ title, keywords }: { title: string; keywords: string[] }) {
  return (
    <section>
      <h2 className="mb-4 font-cormorant text-3xl font-semibold text-[#f5f5f5]">
        {title}
      </h2>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <span
            key={keyword}
            className="border border-[#242424] bg-[#0d0d0d] px-3 py-2 text-xs uppercase tracking-widest text-[#b3b3b3]"
          >
            {keyword}
          </span>
        ))}
      </div>
    </section>
  );
}

function Meaning({ title, text }: { title: string; text: string }) {
  return (
    <div className="border border-[#242424] p-5">
      <h3 className="text-xs font-bold uppercase tracking-widest text-[#f5f5f5]">
        {title}
      </h3>
      <p className="mt-2">{text}</p>
    </div>
  );
}

function LessonNavLink({
  label,
  lesson,
  align,
}: {
  label: string;
  lesson: TarotLesson;
  align: "left" | "right";
}) {
  return (
    <Link
      href={`/tarot/hoc-78-la/${lesson.slug}`}
      className={cn(
        "flex items-center justify-between gap-3 border border-[#242424] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#b3b3b3] hover:border-white hover:text-[#f5f5f5]",
        align === "right" && "md:text-right"
      )}
    >
      {align === "left" ? <ArrowLeft className="h-4 w-4" /> : null}
      <span>
        {label}
        <span className="block pt-1 font-cormorant text-xl normal-case tracking-normal text-[#f5f5f5]">
          {lesson.nameEnglish}
        </span>
      </span>
      {align === "right" ? <ArrowRight className="h-4 w-4" /> : null}
    </Link>
  );
}
