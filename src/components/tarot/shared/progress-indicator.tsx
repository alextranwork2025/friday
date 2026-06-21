import { cn } from "@/lib/utils";

type ProgressIndicatorProps = {
  value: number;
  label?: string;
  className?: string;
};

export function ProgressIndicator({
  value,
  label,
  className,
}: ProgressIndicatorProps) {
  const boundedValue = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-[#b3b3b3]">
        <span>{label ?? "Tiến độ"}</span>
        <span>{Math.round(boundedValue)}%</span>
      </div>
      <div
        className="h-1.5 w-full overflow-hidden bg-[#1c1c1c]"
        role="progressbar"
        aria-label={label ?? "Tiến độ học"}
        aria-valuenow={Math.round(boundedValue)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-white transition-[width] duration-500"
          style={{ width: `${boundedValue}%` }}
        />
      </div>
    </div>
  );
}
