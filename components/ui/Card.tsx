"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { TiltCard } from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";

type CardVariant = "default" | "interactive" | "project";

type CardProps = {
  children: ReactNode;
  className?: string;
  variant?: CardVariant;
  tilt?: boolean;
};

export function Card({
  children,
  className,
  variant = "default",
  tilt = false,
}: CardProps) {
  const base = cn(
    "glass relative overflow-hidden rounded-[var(--radius-card-lg)] p-6 transition-shadow duration-400",
    variant === "interactive" &&
      "group cursor-pointer hover:shadow-[0_20px_60px_rgba(59,130,246,0.12)]",
    variant === "project" && "p-0",
    className,
  );

  const inner = (
    <>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-blue/5 via-transparent to-cyan/5" />
        <div className="absolute inset-[-1px] rounded-[inherit] bg-[conic-gradient(from_0deg,transparent,rgba(34,211,238,0.25),transparent)] opacity-40" />
      </div>
      <div className="relative z-10">{children}</div>
    </>
  );

  if (tilt || variant === "interactive" || variant === "project") {
    return (
      <TiltCard className={base} maxTilt={variant === "project" ? 10 : 6}>
        {inner}
      </TiltCard>
    );
  }

  return (
    <motion.div
      className={base}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {inner}
    </motion.div>
  );
}
