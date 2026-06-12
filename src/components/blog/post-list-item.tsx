import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/utils";
import { Calendar, Clock } from "lucide-react";

interface PostListItemProps {
  post: BlogPost;
}

export function PostListItem({ post }: PostListItemProps) {
  return (
    <article className="py-8 border-b border-zinc-100 dark:border-zinc-800 last:border-0 flex flex-col md:flex-row gap-4 md:gap-8 items-start justify-between">
      {/* Date and Reading Time sidebar */}
      <div className="flex items-center md:flex-col md:items-start gap-4 text-xs text-zinc-500 dark:text-zinc-400 w-full md:w-36 flex-shrink-0">
        <div className="flex items-center gap-1.5 font-medium">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(post.publishedAt)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          <span>{post.readingTime}</span>
        </div>
      </div>

      {/* Main post summary content */}
      <div className="flex-1 space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-block rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-400">
            {post.category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50 leading-snug hover:text-blue-600 transition-colors">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="text-zinc-650 dark:text-zinc-400 text-sm leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block text-[11px] font-medium text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-100 dark:bg-zinc-850 dark:text-zinc-400 dark:border-zinc-800"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action link */}
      <div className="flex-shrink-0 pt-2 md:pt-0">
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors"
        >
          Đọc tiếp
          <span>➔</span>
        </Link>
      </div>
    </article>
  );
}
