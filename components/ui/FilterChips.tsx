"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type FilterChipsProps = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export function FilterChips({
  options,
  value,
  onChange,
  className,
}: FilterChipsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => {
        const active = value === option;
        return (
          <motion.button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-colors",
              active
                ? "border-cyan/40 bg-cyan/10 text-cyan shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                : "border-glass-border bg-glass text-text-muted hover:border-white/20 hover:text-text-primary",
            )}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            layout
          >
            {option}
          </motion.button>
        );
      })}
    </div>
  );
}
