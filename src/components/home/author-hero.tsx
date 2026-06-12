import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Briefcase, BookOpen, ArrowRight } from "lucide-react";

export function AuthorHero() {
  return (
    <section className="py-16 md:py-24 border-b border-zinc-100 dark:border-zinc-800">
      <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-xs font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
            Sẵn sàng cho các cơ hội hợp tác
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.15]">
            Xin chào, mình là{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {siteConfig.author.name}
            </span>
          </h1>

          <p className="text-lg sm:text-xl font-medium text-zinc-700 dark:text-zinc-300">
            Business Analyst | ERP Systems | Education Tech
          </p>

          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed mx-auto md:mx-0">
            Nơi chia sẻ kiến thức chuyên sâu về phân tích nghiệp vụ (BA), mô hình hóa quy trình (BPMN), sơ đồ cơ sở dữ liệu (ERD), viết User Story, và các case study thực chiến từ các hệ thống ERP & Giáo dục.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <Link
              href="/portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Briefcase className="h-4 w-4" />
              Xem Portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              <BookOpen className="h-4 w-4" />
              Đọc Blog
            </Link>
          </div>
        </div>

        {/* Profile Avatar Widget */}
        <div className="flex-shrink-0 relative">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 opacity-20 blur-lg dark:opacity-40 animate-pulse"></div>
          <div className="relative flex h-40 w-40 sm:h-48 sm:w-48 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
            <span className="font-sans text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              NA
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
