import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
  titleAs?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleAs = "h2",
}: SectionHeadingProps) {
  const TitleTag = titleAs;

  return (
    <div
      className={cn(
        "max-w-3xl mb-12 md:mb-16 flex flex-col gap-3",
        align === "center" ? "mx-auto text-center items-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="text-[10px] sm:text-xs font-sans tracking-[0.2em] text-[#f5f5f5] uppercase font-bold">
          {eyebrow}
        </span>
      )}
      
      <TitleTag className="text-3xl sm:text-4xl md:text-5xl font-cormorant font-medium text-[#f5f5f5] leading-tight">
        {title}
      </TitleTag>

      {description && (
        <p className="text-sm sm:text-base text-[#b3b3b3] leading-relaxed max-w-2xl font-sans mt-1">
          {description}
        </p>
      )}
    </div>
  );
}
