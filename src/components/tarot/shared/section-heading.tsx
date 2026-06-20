import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl mb-12 md:mb-16 flex flex-col gap-3",
        align === "center" ? "mx-auto text-center items-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="text-[10px] sm:text-xs font-sans tracking-[0.2em] text-tarot-gold uppercase font-bold">
          {eyebrow}
        </span>
      )}
      
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-cormorant font-medium text-tarot-text leading-tight">
        {title}
      </h2>

      {description && (
        <p className="text-sm sm:text-base text-tarot-text-muted leading-relaxed max-w-2xl font-sans mt-1">
          {description}
        </p>
      )}
    </div>
  );
}
