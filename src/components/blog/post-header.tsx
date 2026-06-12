import { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/utils";
import { Calendar, Clock } from "lucide-react";

interface PostHeaderProps {
  post: BlogPost;
}

export function PostHeader({ post }: PostHeaderProps) {
  return (
    <div className="space-y-6 pb-8 border-b border-zinc-100 dark:border-zinc-800">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-400">
          {post.category}
        </span>
        <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(post.publishedAt)}</span>
        </div>
        <span className="text-zinc-300 dark:text-zinc-700">•</span>
        <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
          <Clock className="h-4 w-4" />
          <span>{post.readingTime}</span>
        </div>
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
        {post.title}
      </h1>

      <p className="text-lg text-zinc-650 dark:text-zinc-300 leading-relaxed italic border-l-4 border-blue-600 pl-4">
        {post.excerpt}
      </p>

      <div className="flex flex-wrap gap-2 pt-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="inline-block text-xs font-medium text-zinc-650 bg-zinc-100 px-3 py-1 rounded-full dark:bg-zinc-850 dark:text-zinc-450"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
