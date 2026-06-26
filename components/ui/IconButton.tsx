"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

type IconButtonProps = {
  children: ReactNode;
  className?: string;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

export function IconButton({
  children,
  className,
  label,
  onClick,
  disabled,
  type = "button",
}: IconButtonProps) {
  return (
    <Magnetic strength={0.2}>
      <motion.button
        type={type}
        aria-label={label}
        disabled={disabled}
        onClick={onClick}
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-full border border-glass-border bg-glass text-text-primary transition-colors hover:border-cyan/40 hover:text-cyan hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] disabled:opacity-50",
          className,
        )}
        whileHover={{ scale: 1.05, rotate: 3 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
      </motion.button>
    </Magnetic>
  );
}
