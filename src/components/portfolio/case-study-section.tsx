import * as React from "react";
import { cn } from "@/lib/utils";

interface CaseStudySectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  icon?: React.ReactNode;
}

export function CaseStudySection({
  title,
  icon,
  className,
  children,
  ...props
}: CaseStudySectionProps) {
  return (
    <section
      className={cn(
        "rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-950/40",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3 border-b border-zinc-100 pb-4 mb-6 dark:border-zinc-800">
        {icon && <div className="text-blue-600 dark:text-blue-400">{icon}</div>}
        <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">{title}</h3>
      </div>
      <div className="prose prose-zinc max-w-none dark:prose-invert text-sm sm:text-base text-zinc-700 dark:text-zinc-350 leading-relaxed space-y-4">
        {children}
      </div>
    </section>
  );
}
