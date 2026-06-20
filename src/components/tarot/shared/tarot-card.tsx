import * as React from "react";
import { cn } from "@/lib/utils";

interface TarotCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: "gold" | "purple" | "none";
  hoverEffect?: boolean;
}

export function TarotCard({
  children,
  glow = "purple",
  hoverEffect = true,
  className,
  ...props
}: TarotCardProps) {
  const glowClasses = {
    purple: "hover:shadow-[0_0_15px_rgba(155,123,255,0.07)] hover:border-tarot-primary/30",
    gold: "hover:shadow-[0_0_15px_rgba(216,190,122,0.08)] hover:border-tarot-gold/30",
    none: "",
  };

  return (
    <div
      className={cn(
        "bg-tarot-card border border-tarot-border rounded-lg p-6 transition-all duration-300",
        hoverEffect && "hover:bg-tarot-card-hover hover:-translate-y-0.5",
        hoverEffect && glowClasses[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
