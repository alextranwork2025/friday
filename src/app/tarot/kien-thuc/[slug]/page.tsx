import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Calendar, Clock, ArrowRight, User } from "lucide-react";
import { Container } from "@/components/ui/container";
import { tarotArticles } from "@/data/tarot-articles";
import { ArticleTableOfContents } from "@/components/tarot/knowledge/article-table-of-contents";
import { TarotButton } from "@/components/tarot/shared/tarot-button";
import { TarotCard } from "@/components/tarot/shared/tarot-card";

interface TarotArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tarotArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: TarotArticlePageProps) {
  const { slug } = await params;
  const article = tarotArticles.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: `${article.title} | Friday Tarot`,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | Friday Tarot`,
      description: article.excerpt,
      images: [{ url: article.coverImage }]
    }
  };
}

export default async function TarotArticleDetailPage({ params }: TarotArticlePageProps) {
  const { slug } = await params;
  const article = tarotArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  // Find related articles (same category, or other featured articles)
  const related = tarotArticles
    .filter((a) => a.id !== article.id && (a.category === article.category || a.featured))
    .slice(0, 2);

  return (
    <div className="py-12 md:py-20 bg-[#08070d] text-tarot-text">
      <Container>
        {/* Breadcrumb / Back Navigation */}
        <div className="mb-8">
          <Link
            href="/tarot/kien-thuc"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-tarot-text-muted hover:text-tarot-gold transition-colors font-sans uppercase tracking-widest"
          >
            <ChevronLeft className="h-4 w-4" />
            Trở lại thư viện kiến thức
          </Link>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Article Body */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Header info */}
            <div className="space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-[#111018] border border-tarot-border text-[9px] uppercase tracking-wider text-tarot-gold font-bold">
                {article.category}
              </span>
              
              <h1 className="font-cormorant text-3xl sm:text-4xl md:text-5xl text-tarot-text font-bold leading-tight">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] sm:text-xs text-tarot-text-muted font-sans font-light uppercase border-b border-tarot-border/40 pb-4">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4.5 w-4.5 text-tarot-gold" />
                  {article.publishedAt}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4.5 w-4.5 text-tarot-gold" />
                  {article.readingTime} Phút đọc
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="h-4.5 w-4.5 text-tarot-gold" />
                  Tarot Reader
                </span>
              </div>
            </div>

            {/* Cover image */}
            <div className="w-full aspect-[16/9] bg-tarot-surface border border-tarot-border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-full object-cover filter grayscale contrast-[1.1] brightness-[0.7]"
              />
            </div>

            {/* Prose Content */}
            <article
              className="prose dark:prose-invert max-w-none pt-4 font-sans font-light leading-relaxed"
              dangerouslySetInnerHTML={{ __html: article.contentHtml || "" }}
            />

            {/* In-article CTA Callout Banner */}
            <div className="border border-tarot-border bg-tarot-surface p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mt-12 rounded-none">
              <div className="space-y-1.5 text-center sm:text-left">
                <span className="text-[10px] tracking-widest uppercase font-bold text-tarot-gold font-sans block">Phiên trải bài phản tư</span>
                <h4 className="font-cormorant text-xl text-tarot-text font-semibold">Cần gỡ bỏ những băn khoăn cụ thể?</h4>
                <p className="text-xs text-tarot-text-muted leading-relaxed font-sans font-light">Đặt lịch phiên trải bài riêng tư để bóc tách vấn đề sâu sắc cùng Reader.</p>
              </div>
              <Link href="/tarot/dat-lich">
                <TarotButton variant="primary" className="text-xs py-2.5 whitespace-nowrap">
                  Xem lịch trống
                </TarotButton>
              </Link>
            </div>

          </div>

          {/* Right Column: Sticky Table of Contents (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-4 pl-4 border-l border-tarot-border/40">
            <ArticleTableOfContents />
          </div>

        </div>

        {/* Related Articles Footer */}
        {related.length > 0 && (
          <div className="border-t border-tarot-border/60 mt-16 pt-12 space-y-6">
            <h3 className="font-cormorant text-2xl text-tarot-text font-bold">
              Bài viết liên quan
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((art) => (
                <div key={art.id} className="group">
                  <TarotCard hoverEffect glow="purple" className="flex flex-col justify-between items-stretch border-tarot-border p-5 rounded-none">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-[9px] font-sans font-bold tracking-widest text-tarot-text-muted uppercase">
                        <span>{art.category}</span>
                        <span>{art.readingTime} Phút đọc</span>
                      </div>
                      <h4 className="font-cormorant text-xl text-tarot-text font-bold leading-snug group-hover:text-tarot-gold transition-colors">
                        {art.title}
                      </h4>
                      <p className="text-xs text-tarot-text-muted font-sans font-light leading-relaxed">
                        {art.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-tarot-border/40">
                      <Link
                        href={`/tarot/kien-thuc/${art.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs text-tarot-gold font-bold uppercase tracking-wider hover:text-tarot-text transition-colors"
                      >
                        Đọc tiếp <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </TarotCard>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
