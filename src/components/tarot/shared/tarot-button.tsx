import * as React from "react";
import { cn } from "@/lib/utils";

interface TarotButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
}

export function TarotButton({
  children,
  variant = "primary",
  fullWidth = false,
  className,
  ...props
}: TarotButtonProps) {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 text-sm font-semibold tracking-wider uppercase transition-all duration-300 rounded-none focus:outline-none focus:ring-1 focus:ring-white/50 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantStyles = {
    primary: "border border-white bg-white text-black hover:bg-transparent hover:text-white",
    secondary: "border border-[#3a3a3a] bg-transparent text-[#f5f5f5] hover:border-white hover:bg-white hover:text-black",
    ghost: "bg-transparent text-[#b3b3b3] hover:text-[#f5f5f5] hover:bg-[#101010]",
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
