"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type ScrollParallaxProps = {
  children: ReactNode;
  className?: string;
  speed?: number;
};

export function ScrollParallax({
  children,
  className,
  speed = 0.35,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: () => speed * 120,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, speed]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
