import Link from "next/link";
import { Portfolio } from "@/types/portfolio";
import { Briefcase, ArrowRight, Layers } from "lucide-react";

interface CaseStudiesPreviewProps {
  items: Portfolio[];
}

export function CaseStudiesPreview({ items }: CaseStudiesPreviewProps) {
  return (
    <section className="py-12 border-b border-zinc-100 dark:border-zinc-800">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-blue-600" />
          Case Studies thực chiến
        </h2>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
        >
          Xem tất cả dự án
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div
            key={item.slug}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-750"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {item.domain}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                  Vai trò: {item.role}
                </span>
              </div>

              <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
                {item.summary}
              </p>

              <div className="mb-6">
                <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block mb-2">
                  Kết quả phân tích (Artifacts):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.artifacts.map((art) => (
                    <span
                      key={art}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded-full dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      <Layers className="h-3 w-3 text-zinc-400" />
                      {art}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href={`/portfolio/${item.slug}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 px-4 py-2 text-xs font-bold text-zinc-700 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850"
            >
              Xem chi tiết Case Study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
