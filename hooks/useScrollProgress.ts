"use client";

import { useSceneStore } from "@/stores/sceneStore";

export function useScrollProgress() {
  return useSceneStore((state) => state.scrollProgress);
}
