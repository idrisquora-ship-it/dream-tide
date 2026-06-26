"use client";

import { SceneCanvas } from "@/components/three/canvas/SceneCanvas";
import { HeroParticles } from "@/components/three/particles/HeroParticles";
import { FaceParticleSystem } from "@/components/three/face/FaceParticleSystem";

export function HeroCanvasInner() {
  return (
    <SceneCanvas>
      <ambientLight intensity={0.3} />
      <HeroParticles />
      <FaceParticleSystem />
    </SceneCanvas>
  );
}
