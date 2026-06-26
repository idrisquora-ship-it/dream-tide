"use client";

import { useSceneStore } from "@/stores/sceneStore";

export function useMousePosition() {
  return useSceneStore((state) => state.mouse);
}
