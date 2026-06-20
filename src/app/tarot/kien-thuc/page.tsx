import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/tarot/shared/section-heading";
import { ArticleList } from "@/components/tarot/knowledge/article-list";

export const metadata = {
  title: "Thư Viện Kiến Thức Tarot Học Thuật | Friday Tarot",
  description: "Khám phá các bài viết chiều sâu nghiên cứu về biểu tượng học, cấu trúc bộ bài Tarot 78 lá, triết lý phản tư và hướng dẫn chuẩn bị câu hỏi trải bài."
};

export default function TarotKnowledgePage() {
  return (
    <div className="py-12 md:py-20 bg-[#08070d]">
      <Container>
        {/* Simple Page Header */}
        <SectionHeading
          eyebrow="Thư viện kiến thức"
          title="Nghiên cứu biểu tượng & Triết lý phản tư"
          description="Nơi chia sẻ các bài viết học thuật giải thích sâu sắc về cấu trúc bộ bài Tarot, biểu tượng học cổ điển và phương pháp thực hành đối thoại phi mê tín."
          align="center"
        />

        {/* Dynamic List Component */}
        <div className="mt-10">
          <ArticleList />
        </div>
      </Container>
    </div>
  );
}
