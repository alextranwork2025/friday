import { getPortfolioItems } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";

export const metadata = {
  title: "Portfolio - Case Studies Thực Chiến của BA",
  description: "Tổng hợp các case study phân tích nghiệp vụ thực tế trong lĩnh vực ERP, chuỗi cung ứng và hệ thống giáo dục (EdTech).",
};

export default function PortfolioPage() {
  const items = getPortfolioItems();

  return (
    <Container className="py-12 md:py-16">
      <div className="space-y-4 mb-12 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-550">
          Portfolio Case Studies
        </h1>
        <p className="text-base text-zinc-550 dark:text-zinc-400 max-w-2xl leading-relaxed">
          Các dự án phân tích nghiệp vụ thực tế đã được ẩn thông tin nhạy cảm. Minh họa chi tiết quy trình nghiệp vụ (BPMN), sơ đồ cơ sở dữ liệu (ERD), thiết kế wireframe và tài liệu đặc tả User Stories.
        </p>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <PortfolioCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-zinc-500 dark:text-zinc-400">Hiện chưa có dự án nào trong danh sách.</p>
        </div>
      )}
    </Container>
  );
}
