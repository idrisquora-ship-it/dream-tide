"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ScrollProgressBar() {
  const progress = useScrollProgress();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-blue via-purple to-cyan shadow-[0_0_12px_rgba(34,211,238,0.6)]"
      style={{ scaleX: progress, width: "100%" }}
      aria-hidden
    />
  );
}
