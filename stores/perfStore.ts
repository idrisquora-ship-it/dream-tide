import { create } from "zustand";
import type { PerformanceTier } from "@/types";

const tierSettings: Record<
  PerformanceTier,
  { particleMultiplier: number; dpr: number }
> = {
  high: { particleMultiplier: 1, dpr: 2 },
  medium: { particleMultiplier: 0.6, dpr: 1.5 },
  low: { particleMultiplier: 0.3, dpr: 1 },
};

interface PerfStore {
  tier: PerformanceTier;
  webglSupported: boolean;
  particleMultiplier: number;
  dpr: number;
  setTier: (tier: PerformanceTier) => void;
  setWebglSupported: (supported: boolean) => void;
  degrade: () => void;
  incline: () => void;
}

export const usePerfStore = create<PerfStore>((set, get) => ({
  tier: "high",
  webglSupported: true,
  particleMultiplier: 1,
  dpr: 2,
  setTier: (tier) =>
    set({
      tier,
      particleMultiplier: tierSettings[tier].particleMultiplier,
      dpr: tierSettings[tier].dpr,
    }),
  setWebglSupported: (webglSupported) =>
    set({
      webglSupported,
      ...(webglSupported ? {} : { tier: "low", particleMultiplier: 0.3, dpr: 1 }),
    }),
  degrade: () => {
    const { tier } = get();
    if (tier === "high") get().setTier("medium");
    else if (tier === "medium") get().setTier("low");
  },
  incline: () => {
    const { tier } = get();
    if (tier === "low") get().setTier("medium");
    else if (tier === "medium") get().setTier("high");
  },
}));
