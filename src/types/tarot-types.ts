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
