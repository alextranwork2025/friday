import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/utils";
import { Clock } from "lucide-react";

interface RelatedPostsProps {
  currentPost: BlogPost;
  allPosts: BlogPost[];
}

export function RelatedPosts({ currentPost, allPosts }: RelatedPostsProps) {
  // Filter other posts in the same category, limit to 2 items
  const related = allPosts
    .filter((p) => p.slug !== currentPost.slug && p.category === currentPost.category)
    .slice(0, 2);

  if (related.length === 0) {
    // If no post in same category, just take other posts
    const others = allPosts.filter((p) => p.slug !== currentPost.slug).slice(0, 2);
    if (others.length === 0) return null;
    related.push(...others);
  }

  return (
    <div className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800">
      <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50 mb-6">
        Bài viết liên quan
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {related.map((post) => (
          <div
            key={post.slug}
            className="group block overflow-hidden rounded-lg border border-zinc-200 bg-white p-5 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
          >
            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block mb-2">
              {post.category}
            </span>
            <h4 className="text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h4>
            <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 mt-4">
              <span>{formatDate(post.publishedAt)}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{post.readingTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
