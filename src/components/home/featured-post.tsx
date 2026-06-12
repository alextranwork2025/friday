import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/utils";
import { BookOpen, Calendar, Clock } from "lucide-react";

interface FeaturedPostProps {
  post: BlogPost;
}

export function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <section className="py-12 border-b border-zinc-100 dark:border-zinc-800">
      <div className="flex flex-col gap-4 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-blue-600" />
          Bài viết nổi bật
        </h2>
      </div>

      <Link
        href={`/blog/${post.slug}`}
        className="group block overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDate(post.publishedAt)}</span>
            </div>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readingTime}</span>
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-zinc-50 leading-snug">
            {post.title}
          </h3>

          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-xs font-medium text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded dark:bg-zinc-800 dark:text-zinc-400"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400 mt-2">
            Đọc bài viết
            <span className="inline-block transition-transform group-hover:translate-x-1">➔</span>
          </div>
        </div>
      </Link>
    </section>
  );
}
