import { Portfolio } from "@/types/portfolio";
import { Briefcase, Layers } from "lucide-react";

interface PortfolioHeaderProps {
  item: Portfolio;
}

export function PortfolioHeader({ item }: PortfolioHeaderProps) {
  return (
    <div className="space-y-6 pb-8 border-b border-zinc-150 dark:border-zinc-800">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-400">
          {item.domain}
        </span>
        <span className="text-zinc-300 dark:text-zinc-700">•</span>
        <span className="text-zinc-650 dark:text-zinc-400 font-medium flex items-center gap-1">
          <Briefcase className="h-4 w-4 text-zinc-400" />
          Vai trò: {item.role}
        </span>
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
        {item.title}
      </h1>

      <p className="text-lg text-zinc-650 dark:text-zinc-300 leading-relaxed max-w-3xl">
        {item.summary}
      </p>

      <div className="space-y-2">
        <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
          Các kết quả phân tích & bàn giao (Artifacts):
        </span>
        <div className="flex flex-wrap gap-2">
          {item.artifacts.map((art) => (
            <span
              key={art}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-750 bg-zinc-100 border border-zinc-200 px-3 py-1 rounded-full dark:bg-zinc-850 dark:text-zinc-350 dark:border-zinc-800"
            >
              <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              {art}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
