import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { Briefcase, FileText, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Giới thiệu bản thân | Business Analyst",
  description: "Thông tin về chuyên môn, kinh nghiệm thực chiến trong lĩnh vực ERP & Education của Business Analyst Nguyen Van A.",
};

export default function AboutPage() {
  const skills = [
    "Mô hình hóa quy trình nghiệp vụ (BPMN 2.0)",
    "Thiết kế cơ sở dữ liệu quan hệ (ERD)",
    "Viết tài liệu đặc tả chức năng (SRS, URD)",
    "Viết User Stories & tiêu chí nghiệm thu (Acceptance Criteria)",
    "Thiết kế giao diện bản phác thảo (Wireframe & Mockups)",
    "Kiểm thử chấp nhận người dùng (UAT)",
    "Quản trị dự án Agile / Scrum & Waterfall",
  ];

  const tools = [
    "Vẽ quy trình: Camunda, Bizagi, Draw.io, Lucidchart",
    "Thiết kế UI: Figma, Balsamiq",
    "Quản lý dự án: Jira, Confluence, Trello",
    "Cơ sở dữ liệu: SQL Server, PostgreSQL, MySQL",
  ];

  return (
    <Container className="py-12 md:py-20">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Intro Section */}
        <div className="space-y-4 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-550">
            Về Mình - {siteConfig.author.name}
          </h1>
          <p className="text-lg font-medium text-blue-600 dark:text-blue-400">
            Business Analyst chuyên sâu về hệ thống ERP & Chuyển đổi số Giáo dục (EdTech)
          </p>
        </div>

        {/* Biography Block */}
        <section className="space-y-6 text-zinc-650 dark:text-zinc-300 leading-relaxed text-base">
          <p>
            Chào bạn, mình là một Business Analyst có niềm đam mê sâu sắc với việc giải quyết các bài toán vận hành phức tạp của doanh nghiệp thông qua giải pháp công nghệ. Với hơn 5 năm kinh nghiệm thực chiến, mình đã đồng hành cùng nhiều doanh nghiệp trong việc chuẩn hóa quy trình nghiệp vụ và xây dựng các hệ thống quản trị quy mô lớn.
          </p>
          <p>
            Lĩnh vực chuyên môn sâu sắc nhất của mình tập trung vào hai mảng chính:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              <h3 className="font-bold text-zinc-950 dark:text-zinc-50 mb-2">Hệ thống ERP & Supply Chain</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Phân tích cấu hình và thiết kế luồng quy trình Procurement (P2P), Sales (O2C), Quản lý Kho bãi và Kế toán công nợ tích hợp.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              <h3 className="font-bold text-zinc-950 dark:text-zinc-50 mb-2">Công Nghệ Giáo Dục (EdTech)</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Xây dựng cổng thông tin trường học, số hóa quản lý học vụ học sinh, sổ điểm điện tử, phân công giáo viên giảng dạy và app tương tác phụ huynh.
              </p>
            </div>
          </div>
        </section>

        {/* Skills List */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Năng Lực Phân Tích & Nghiệp Vụ
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {skills.map((skill) => (
              <div key={skill} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Tools List */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Công Cụ Sử Dụng Thành Thạo
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tools.map((tool) => (
              <div key={tool} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0"></span>
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Actions */}
        <div className="pt-8 border-t border-zinc-150 dark:border-zinc-800 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <Briefcase className="h-4 w-4" />
            Xem các dự án thực chiến
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-zinc-250 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <FileText className="h-4 w-4" />
            Liên hệ thảo luận công việc
          </Link>
        </div>
      </div>
    </Container>
  );
}
