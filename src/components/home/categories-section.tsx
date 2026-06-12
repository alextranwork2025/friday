import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";
import { FolderOpen } from "lucide-react";

export function CategoriesSection() {
  return (
    <section className="py-12">
      <div className="flex flex-col gap-4 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
          <FolderOpen className="h-5 w-5 text-blue-600" />
          Chủ đề chuyên môn
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Khám phá các bài viết chia sẻ kiến thức theo từng nhóm chủ đề nghiệp vụ phân tích.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog?category=${cat.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
          >
            <div>
              <span className="inline-block text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded dark:bg-blue-950/30 dark:text-blue-400 mb-3">
                {cat.name}
              </span>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {cat.description}
              </p>
            </div>
            <div className="mt-4 text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:underline flex items-center gap-1">
              Khám phá bài viết
              <span>➔</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
