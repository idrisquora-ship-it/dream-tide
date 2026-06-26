"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type GsapRevealVariant = "fadeUp" | "fadeIn" | "scaleIn" | "blurIn" | "slideLeft";

type GsapRevealProps = {
  children: ReactNode;
  className?: string;
  variant?: GsapRevealVariant;
  delay?: number;
  duration?: number;
  start?: string;
};

const variantDefaults = {
  fadeUp: { opacity: 0, y: 56, filter: "blur(0px)" },
  fadeIn: { opacity: 0 },
  scaleIn: { opacity: 0, scale: 0.94 },
  blurIn: { opacity: 0, y: 24, filter: "blur(12px)" },
  slideLeft: { opacity: 0, x: 48 },
} as const;

export function GsapReveal({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
  duration = 1,
  start = "top 85%",
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        ...variantDefaults[variant],
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: "play none none reverse",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, variant, delay, duration, start]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
