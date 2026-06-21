import * as React from "react";
import { cn } from "@/lib/utils";

interface TarotCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: "line" | "none";
  hoverEffect?: boolean;
}

export function TarotCard({
  children,
  glow = "line",
  hoverEffect = true,
  className,
  ...props
}: TarotCardProps) {
  const glowClasses = {
    line: "hover:border-[#3a3a3a]",
    none: "",
  };

  return (
    <div
      className={cn(
        "bg-[#0d0d0d] border border-[#242424] rounded-lg p-6 transition-all duration-300",
        hoverEffect && "hover:bg-[#161616] hover:-translate-y-1",
        hoverEffect && glowClasses[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
