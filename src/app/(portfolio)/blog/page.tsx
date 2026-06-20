import { getBlogPosts } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { PostListItem } from "@/components/blog/post-list-item";
import { CATEGORIES } from "@/lib/constants";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BlogPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedSearchParams = await searchParams;
  const categoryQuery = typeof resolvedSearchParams.category === "string" 
    ? resolvedSearchParams.category 
    : undefined;

  const allPosts = getBlogPosts();
  const filteredPosts = categoryQuery
    ? allPosts.filter((post) => post.category.toLowerCase() === categoryQuery.toLowerCase())
    : allPosts;

  return (
    <Container className="py-12 md:py-16">
      <div className="space-y-4 mb-10 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-550">
          Blog Chia Sẻ Kiến Thức BA
        </h1>
        <p className="text-base text-zinc-550 dark:text-zinc-400 max-w-2xl leading-relaxed">
          Bài viết, hướng dẫn chi tiết về quy trình nghiệp vụ ERP, vẽ sơ đồ BPMN, thiết kế cơ sở dữ liệu ERD và phân tích yêu cầu phần mềm trong Agile.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-zinc-100 dark:border-zinc-800">
        <Link
          href="/blog"
          className={cn(
            "rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors border",
            !categoryQuery
              ? "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50"
              : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-850"
          )}
        >
          Tất cả
        </Link>
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog?category=${cat.slug}`}
            className={cn(
              "rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors border",
              categoryQuery?.toLowerCase() === cat.slug.toLowerCase()
                ? "bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50"
                : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-850"
            )}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* Blog list */}
      {filteredPosts.length > 0 ? (
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {filteredPosts.map((post) => (
            <PostListItem key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-zinc-500 dark:text-zinc-400">Không có bài viết nào thuộc chủ đề này.</p>
          <Link href="/blog" className="text-blue-600 text-sm font-semibold hover:underline mt-2 inline-block">
            Quay lại danh sách bài viết
          </Link>
        </div>
      )}
    </Container>
  );
}
