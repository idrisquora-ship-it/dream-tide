"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  type ButtonHTMLAttributes,
  type ReactNode,
  useState,
} from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  href?: string;
  children: ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variants: Record<ButtonVariant, string> = {
  primary:
    "relative overflow-hidden bg-gradient-to-r from-blue via-purple to-cyan text-white shadow-[0_0_30px_rgba(59,130,246,0.25)] before:absolute before:inset-0 before:rounded-[inherit] before:bg-gradient-to-r before:from-cyan/0 before:via-white/20 before:to-cyan/0 before:opacity-0 before:transition-opacity hover:before:opacity-100",
  ghost:
    "bg-transparent text-text-primary hover:bg-white/5 hover:shadow-[0_0_24px_rgba(34,211,238,0.15)]",
  outline:
    "border border-glass-border bg-glass text-text-primary hover:border-cyan/40 hover:shadow-[0_0_24px_rgba(34,211,238,0.12)]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  magnetic = true,
  href,
  children,
  className,
  onClick,
  ...props
}: ButtonProps) {
  const [ripples, setRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [
      ...prev,
      { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
    ]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
    onClick?.(event);
  };

  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="pointer-events-none absolute rounded-full bg-white/30"
          style={{ left: ripple.x, top: ripple.y }}
          initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 0.6 }}
          animate={{ width: 200, height: 200, x: -100, y: -100, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
      <motion.span
        className="relative z-10 flex items-center gap-2"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="absolute inset-[-1px] animate-[spin_4s_linear_infinite] rounded-[inherit] bg-[conic-gradient(from_0deg,transparent,rgba(34,211,238,0.5),transparent)]" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Magnetic strength={magnetic ? 0.25 : 0}>
        <Link href={href} className={classes}>
          {content}
        </Link>
      </Magnetic>
    );
  }

  const button = (
    <button className={classes} onClick={handleClick} {...props}>
      {content}
    </button>
  );

  return magnetic ? <Magnetic strength={0.25}>{button}</Magnetic> : button;
}
