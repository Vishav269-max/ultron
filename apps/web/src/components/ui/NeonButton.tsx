import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "blue" | "pink" | "yellow" | "green";
  glow?: boolean;
}

export function NeonButton({
  children,
  className,
  variant = "blue",
  glow = true,
  ...props
}: NeonButtonProps) {
  const variants = {
    blue: "border-cyber-blue text-cyber-blue hover:bg-cyber-blue/10",
    pink: "border-cyber-pink text-cyber-pink hover:bg-cyber-pink/10",
    yellow: "border-cyber-yellow text-cyber-yellow hover:bg-cyber-yellow/10",
    green: "border-cyber-green text-cyber-green hover:bg-cyber-green/10",
  };

  const glows = {
    blue: "shadow-[0_0_15px_rgba(0,243,255,0.3)]",
    pink: "shadow-[0_0_15px_rgba(255,0,255,0.3)]",
    yellow: "shadow-[0_0_15px_rgba(243,255,0,0.3)]",
    green: "shadow-[0_0_15px_rgba(0,255,65,0.3)]",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "px-6 py-2 border rounded-md font-mono text-sm transition-all duration-300",
        variants[variant],
        glow && glows[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
