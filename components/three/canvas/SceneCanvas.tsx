"use client";

import { Canvas } from "@react-three/fiber";
import { type ReactNode, Suspense } from "react";
import { usePerfStore } from "@/stores/perfStore";
import { PerformanceManager } from "./PerformanceManager";

type SceneCanvasProps = {
  children: ReactNode;
};

export function SceneCanvas({ children }: SceneCanvasProps) {
  const dpr = usePerfStore((s) => s.dpr);

  return (
    <Canvas
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 5], fov: 60, near: 0.1, far: 100 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: false,
      }}
      style={{ background: "transparent" }}
      frameloop="always"
    >
      <PerformanceManager />
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}
