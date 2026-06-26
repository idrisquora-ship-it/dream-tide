"use client";

import { usePerfStore } from "@/stores/perfStore";

export function usePerformanceTier() {
  return usePerfStore((state) => ({
    tier: state.tier,
    particleMultiplier: state.particleMultiplier,
    dpr: state.dpr,
    webglSupported: state.webglSupported,
  }));
}
