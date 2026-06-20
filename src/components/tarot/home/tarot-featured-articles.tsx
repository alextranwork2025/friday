import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "../shared/section-heading";
import { TarotCard } from "../shared/tarot-card";
import { TarotButton } from "../shared/tarot-button";
import { tarotArticles } from "@/data/tarot-articles";
import { Reveal } from "../shared/reveal";

export function TarotFeaturedArticles() {
  // Select first 3 articles for homepage
  const featured = tarotArticles.slice(0, 3);

  return (
    <section className="py-20 md:py-28 bg-[#111018] relative border-b border-tarot-border">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Kiến Thức Tarot Học Thuật"
            title="Đọc để hiểu đúng biểu tượng"
            description="Tổng hợp các bài viết nghiên cứu chiều sâu giúp bạn dọn dẹp các hiểu lầm và học cách kết nối biểu tượng vào đời sống."
            align="left"
            className="mb-0 max-w-2xl"
          />

          <Link href="/tarot/kien-thuc">
            <TarotButton variant="secondary" className="text-xs py-2.5 px-5">
              Tất cả bài viết ➔
            </TarotButton>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.1} yOffset={20}>
              <article className="h-full group">
                <TarotCard
                  hoverEffect
                  glow="purple"
                  className="h-full flex flex-col justify-between items-stretch border-tarot-border p-5 rounded-none overflow-hidden"
                >
                  <div className="space-y-4">
                    {/* Thumbnail */}
                    <div className="w-full aspect-[16/10] bg-tarot-surface border border-tarot-border overflow-hidden relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale contrast-[1.1] brightness-[0.8]"
                      />
                      <div className="absolute top-2 left-2 bg-tarot-background/80 border border-tarot-border px-2 py-0.5 text-[9px] uppercase tracking-wider text-tarot-gold font-bold">
                        {article.category}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[9px] font-sans font-bold tracking-widest text-tarot-text-muted uppercase">
                        <span>{article.publishedAt}</span>
                        <span>{article.readingTime} Phút đọc</span>
                      </div>

                      <h3 className="font-cormorant text-xl text-tarot-text font-bold leading-tight group-hover:text-tarot-gold transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-xs text-tarot-text-muted leading-relaxed font-sans font-light">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-tarot-border/40">
                    <Link
                      href={`/tarot/kien-thuc/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs text-tarot-gold font-bold uppercase tracking-wider hover:text-tarot-text transition-colors"
                    >
                      Đọc bài viết <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </TarotCard>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
