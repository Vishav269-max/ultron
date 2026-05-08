import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "blue" | "pink" | "gray" | "yellow";
}

export function GlassCard({ children, className, variant = "gray" }: GlassCardProps) {
  const variants = {
    blue: "neon-border-blue",
    pink: "neon-border-pink",
    yellow: "border-cyber-yellow/50 shadow-[0_0_10px_rgba(243,255,0,0.2)]",
    gray: "border-white/10",
  };

  return (
    <div className={cn("glass-panel rounded-xl overflow-hidden", variants[variant], className)}>
      {children}
    </div>
  );
}
