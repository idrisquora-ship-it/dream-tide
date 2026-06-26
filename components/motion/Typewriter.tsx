"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type TypewriterProps = {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
};

export function Typewriter({
  text,
  className,
  speed = 35,
  delay = 0,
  onComplete,
}: TypewriterProps) {
  const reducedMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState(reducedMotion ? text : "");

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(text);
      onComplete?.();
      return;
    }

    setDisplayed("");
    let index = 0;
    let intervalId: ReturnType<typeof setInterval>;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(intervalId);
          onComplete?.();
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, delay, reducedMotion, onComplete]);

  return (
    <span className={cn(className)}>
      {displayed}
      {!reducedMotion && displayed.length < text.length && (
        <motion.span
          className="ml-0.5 inline-block text-cyan"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          |
        </motion.span>
      )}
    </span>
  );
}
