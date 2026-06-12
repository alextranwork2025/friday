import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/utils";
import { Calendar, Clock } from "lucide-react";

interface PostCardProps {
  post: BlogPost;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
      <div>
        <div className="flex items-center gap-3 text-xs mb-3">
          <span className="font-semibold text-blue-600 dark:text-blue-400">
            {post.category}
          </span>
          <span className="text-zinc-300 dark:text-zinc-700">•</span>
          <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
            <Calendar className="h-3.5 w-3.5" />
            <span>{formatDate(post.publishedAt)}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 mb-2 line-clamp-2 leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-blue-600 transition-colors">
            {post.title}
          </Link>
        </h3>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
          {post.excerpt}
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-4">
        <div className="flex flex-wrap gap-1">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-block text-[10px] font-medium text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-100 dark:bg-zinc-850 dark:text-zinc-400 dark:border-zinc-800"
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
        >
          Đọc bài viết
          <span>➔</span>
        </Link>
      </div>
    </div>
  );
}
