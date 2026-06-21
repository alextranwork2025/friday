import { TarotLessonProgress, TarotLessonProgressStatus } from "@/types/tarot-types";

const STORAGE_KEY = "friday-tarot.lesson-progress.v1";
const LAST_LESSON_KEY = "friday-tarot.last-lesson.v1";

const isBrowser = () => typeof window !== "undefined" && Boolean(window.localStorage);

const readAll = (): Record<string, TarotLessonProgress> => {
  if (!isBrowser()) return {};

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, TarotLessonProgress>;
  } catch {
    return {};
  }
};

const writeAll = (progress: Record<string, TarotLessonProgress>) => {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

const defaultProgress = (lessonId: string): TarotLessonProgress => ({
  lessonId,
  status: "not_started",
  favorite: false,
});

export const tarotProgressStore = {
  getAll(): Record<string, TarotLessonProgress> {
    return readAll();
  },

  get(lessonId: string): TarotLessonProgress {
    return readAll()[lessonId] ?? defaultProgress(lessonId);
  },

  upsert(
    lessonId: string,
    patch: Partial<Omit<TarotLessonProgress, "lessonId">>
  ): TarotLessonProgress {
    const all = readAll();
    const next: TarotLessonProgress = {
      ...defaultProgress(lessonId),
      ...all[lessonId],
      ...patch,
      lessonId,
    };

    all[lessonId] = next;
    writeAll(all);
    return next;
  },

  setStatus(lessonId: string, status: TarotLessonProgressStatus) {
    return this.upsert(lessonId, {
      status,
      completedAt: status === "completed" ? new Date().toISOString() : undefined,
    });
  },

  setFavorite(lessonId: string, favorite: boolean) {
    return this.upsert(lessonId, { favorite });
  },

  setNote(lessonId: string, note: string) {
    return this.upsert(lessonId, { note });
  },

  setQuizScore(lessonId: string, quizScore: number) {
    return this.upsert(lessonId, { quizScore });
  },

  setLastLesson(slug: string) {
    if (!isBrowser()) return;
    window.localStorage.setItem(LAST_LESSON_KEY, slug);
  },

  getLastLesson() {
    if (!isBrowser()) return null;
    return window.localStorage.getItem(LAST_LESSON_KEY);
  },
};
