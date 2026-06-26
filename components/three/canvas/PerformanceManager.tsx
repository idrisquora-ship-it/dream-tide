"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { usePerfStore } from "@/stores/perfStore";

export function PerformanceManager() {
  const degrade = usePerfStore((s) => s.degrade);
  const incline = usePerfStore((s) => s.incline);

  return (
    <PerformanceMonitor
      bounds={() => [30, 58]}
      flipflops={4}
      onDecline={degrade}
      onIncline={incline}
    />
  );
}
