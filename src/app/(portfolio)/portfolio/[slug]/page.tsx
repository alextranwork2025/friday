import { notFound } from "next/navigation";
import { getPortfolioItemBySlug, getPortfolioItems } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { PortfolioHeader } from "@/components/portfolio/portfolio-header";
import { ArtifactList } from "@/components/portfolio/artifact-list";
import { constructMetadata } from "@/lib/seo";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PortfolioItemPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const items = getPortfolioItems();
  return items.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PortfolioItemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPortfolioItemBySlug(slug);
  if (!data) return {};

  return constructMetadata({
    title: `${data.item.title} - Case Study`,
    description: data.item.summary,
  });
}

export default async function PortfolioItemPage({ params }: PortfolioItemPageProps) {
  const { slug } = await params;
  const data = await getPortfolioItemBySlug(slug);

  if (!data) {
    notFound();
  }

  const { item, contentHtml } = data;

  return (
    <Container className="py-12 md:py-16">
      <div className="max-w-[840px] mx-auto space-y-8">
        {/* Back Link */}
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-500 hover:text-zinc-950 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Quay lại Portfolio
        </Link>

        {/* Case Study Header */}
        <PortfolioHeader item={item} />

        {/* Deliverable Artifacts Badges Block */}
        <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <ArtifactList artifacts={item.artifacts} />
        </div>

        {/* Markdown Body Content Render */}
        <article
          className="prose dark:prose-invert max-w-none pt-8 pb-12 border-t border-zinc-100 dark:border-zinc-800"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>
    </Container>
  );
}
