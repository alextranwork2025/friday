import Link from "next/link";
import { Portfolio } from "@/types/portfolio";
import { Layers, ArrowRight } from "lucide-react";

interface PortfolioCardProps {
  item: Portfolio;
}

export function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-750">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {item.domain}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            Vai trò: {item.role}
          </span>
        </div>

        <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50 mb-2 hover:text-blue-600 transition-colors">
          <Link href={`/portfolio/${item.slug}`}>{item.title}</Link>
        </h3>

        <p className="text-sm text-zinc-650 dark:text-zinc-400 line-clamp-3 mb-6 leading-relaxed">
          {item.summary}
        </p>

        <div className="mb-6">
          <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider block mb-2">
            Kết quả bàn giao (Artifacts):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {item.artifacts.map((art) => (
              <span
                key={art}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded-full dark:bg-zinc-800 dark:text-zinc-300"
              >
                <Layers className="h-3 w-3 text-zinc-400" />
                {art}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Link
        href={`/portfolio/${item.slug}`}
        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 px-4 py-2.5 text-xs font-bold text-zinc-700 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850 w-full"
      >
        Chi tiết Case Study
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
