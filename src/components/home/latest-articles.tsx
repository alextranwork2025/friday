import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/utils";
import { Clock, Calendar, ArrowRight } from "lucide-react";

interface LatestArticlesProps {
  posts: BlogPost[];
}

export function LatestArticles({ posts }: LatestArticlesProps) {
  return (
    <section className="py-12 border-b border-zinc-100 dark:border-zinc-800">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Bài viết mới nhất
        </h2>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
        >
          Xem tất cả
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="flex flex-col gap-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group relative flex flex-col items-start justify-between border-b border-zinc-100 pb-6 dark:border-zinc-800 last:border-0 last:pb-0"
          >
            <div className="flex items-center gap-3 text-xs mb-3">
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {post.category}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <Calendar className="h-3.5 w-3.5" />
                <span>{formatDate(post.publishedAt)}</span>
              </div>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <Clock className="h-3.5 w-3.5" />
                <span>{post.readingTime}</span>
              </div>
            </div>

            <div className="group relative">
              <h3 className="text-lg font-bold leading-6 text-zinc-950 group-hover:text-blue-600 dark:text-zinc-50">
                <Link href={`/blog/${post.slug}`}>
                  <span className="absolute inset-0" />
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400 line-clamp-2">
                {post.excerpt}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block text-[11px] font-medium text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-100 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-800"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
