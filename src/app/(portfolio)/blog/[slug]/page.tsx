import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { PostHeader } from "@/components/blog/post-header";
import { RelatedPosts } from "@/components/blog/related-posts";
import { constructMetadata } from "@/lib/seo";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getBlogPostBySlug(slug);
  if (!data) return {};

  return constructMetadata({
    title: data.post.seoTitle || data.post.title,
    description: data.post.seoDescription || data.post.excerpt,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const data = await getBlogPostBySlug(slug);

  if (!data) {
    notFound();
  }

  const { post, contentHtml } = data;
  const allPosts = getBlogPosts();

  return (
    <Container className="py-12 md:py-16">
      <div className="max-w-[720px] mx-auto space-y-8">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-500 hover:text-zinc-950 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Quay lại blog
        </Link>

        {/* Post Meta Header */}
        <PostHeader post={post} />

        {/* Article HTML Content */}
        <article
          className="prose dark:prose-invert max-w-none pt-4 pb-12"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {/* Related articles */}
        <RelatedPosts currentPost={post} allPosts={allPosts} />
      </div>
    </Container>
  );
}
