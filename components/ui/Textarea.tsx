"use client";

import { motion } from "framer-motion";
import { type TextareaHTMLAttributes, useState } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

export function Textarea({ label, className, id, ...props }: TextareaProps) {
  const [focused, setFocused] = useState(false);
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="relative w-full">
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "mb-2 block font-mono text-xs tracking-wider text-text-muted uppercase transition-colors",
            focused && "text-cyan",
          )}
        >
          {label}
        </label>
      )}
      <motion.div
        animate={{
          boxShadow: focused
            ? "0 0 0 1px rgba(34,211,238,0.4), 0 0 24px rgba(34,211,238,0.12)"
            : "0 0 0 1px rgba(255,255,255,0.08)",
        }}
        transition={{ duration: 0.3 }}
        className="rounded-[var(--radius-card-md)]"
      >
        <textarea
          id={inputId}
          className={cn(
            "min-h-[140px] w-full resize-y rounded-[var(--radius-card-md)] bg-void-elevated px-4 py-3 text-text-primary placeholder:text-text-muted/60 outline-none transition-colors",
            className,
          )}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
      </motion.div>
    </div>
  );
}
