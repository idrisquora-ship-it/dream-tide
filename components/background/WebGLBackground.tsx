"use client";

import { SceneCanvas } from "@/components/three/canvas/SceneCanvas";
import { BackgroundScene } from "@/components/three/canvas/BackgroundScene";
import type { BackgroundLayer } from "@/lib/background-config";

type WebGLBackgroundProps = {
  layers: BackgroundLayer[];
  pathname: string;
};

export function WebGLBackground({ layers, pathname }: WebGLBackgroundProps) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <SceneCanvas>
        <BackgroundScene layers={layers} pathname={pathname} />
      </SceneCanvas>
    </div>
  );
}
