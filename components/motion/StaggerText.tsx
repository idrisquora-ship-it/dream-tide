"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type StaggerTextProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "char" | "word";
  delay?: number;
};

export function StaggerText({
  text,
  className,
  as: Tag = "span",
  mode = "char",
  delay = 0,
}: StaggerTextProps) {
  const reducedMotion = useReducedMotion();
  const items = mode === "char" ? text.split("") : text.split(" ");

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={cn("inline-flex flex-wrap", className)} aria-label={text}>
      {items.map((item, index) => (
        <motion.span
          key={`${item}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            delay: delay + index * (mode === "char" ? 0.03 : 0.08),
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {item}
          {mode === "word" && index < items.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
