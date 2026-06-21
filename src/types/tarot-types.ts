export type TarotService = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  durationMinutes: number;
  price: number;
  currency: "VND";
  features: string[];
  recommended?: boolean;
};

export type TarotArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  publishedAt: string;
  readingTime: number;
  featured?: boolean;
  contentHtml?: string;
};

export type TarotTimeSlot = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  available: boolean;
};

export type TarotBooking = {
  serviceId: string;
  bookingDate: string;
  timeSlotId: string;
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  initialQuestion?: string;
  sessionType: "online" | "offline";
  note?: string;
  acceptedPolicy: boolean;
};

export type TarotLessonSuit = "wands" | "cups" | "swords" | "pentacles";

export type TarotLessonStatus = "published" | "coming_soon";

export type TarotLesson = {
  id: string;
  order: number;
  slug: string;
  nameEnglish: string;
  nameVietnamese: string;
  arcana: "major" | "minor";
  suit?: TarotLessonSuit;
  rank?: string;
  cardNumber?: number;
  durationMinutes: number;
  excerpt: string;
  summary: string;
  uprightKeywords: string[];
  reversedKeywords: string[];
  symbols: {
    title: string;
    description: string;
  }[];
  meanings: {
    general: string;
    love: string;
    career: string;
    personalGrowth: string;
    reversed: string;
  };
  reflectionQuestions: string[];
  quiz: {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
  image: string;
  status: TarotLessonStatus;
};

export type TarotLessonProgressStatus =
  | "not_started"
  | "in_progress"
  | "completed";

export type TarotLessonProgress = {
  lessonId: string;
  status: TarotLessonProgressStatus;
  completedAt?: string;
  quizScore?: number;
  favorite: boolean;
  note?: string;
};
