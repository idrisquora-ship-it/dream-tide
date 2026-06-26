"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type GlowPulseProps = {
  children: ReactNode;
  className?: string;
  color?: "blue" | "cyan" | "purple";
};

const glowColors = {
  blue: "rgba(59, 130, 246, 0.35)",
  cyan: "rgba(34, 211, 238, 0.35)",
  purple: "rgba(139, 92, 246, 0.35)",
};

export function GlowPulse({
  children,
  className,
  color = "cyan",
}: GlowPulseProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      animate={{
        boxShadow: [
          `0 0 20px ${glowColors[color]}`,
          `0 0 40px ${glowColors[color]}`,
          `0 0 20px ${glowColors[color]}`,
        ],
      }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
