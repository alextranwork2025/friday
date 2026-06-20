import * as React from "react";
import { cn } from "@/lib/utils";

interface TarotButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "gold" | "ghost";
  fullWidth?: boolean;
}

export function TarotButton({
  children,
  variant = "primary",
  fullWidth = false,
  className,
  ...props
}: TarotButtonProps) {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 text-sm font-semibold tracking-wider uppercase transition-all duration-300 rounded-none focus:outline-none focus:ring-1 focus:ring-tarot-primary/50 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantStyles = {
    primary: "bg-tarot-primary text-tarot-background hover:bg-tarot-primary-soft hover:shadow-[0_0_12px_rgba(155,123,255,0.3)]",
    secondary: "border border-tarot-primary/50 bg-transparent text-tarot-primary hover:bg-tarot-primary hover:text-tarot-background",
    gold: "bg-tarot-gold text-tarot-background hover:bg-[#cbb16f] hover:shadow-[0_0_12px_rgba(216,190,122,0.3)]",
    ghost: "bg-transparent text-tarot-text-muted hover:text-tarot-text hover:bg-tarot-surface",
  };

  return (
    <button
      className={cn(
        baseStyle,
        variantStyles[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
