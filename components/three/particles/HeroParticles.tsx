"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Points,
  ShaderMaterial,
} from "three";
import {
  heroParticleFragmentShader,
  heroParticleVertexShader,
} from "@/components/three/shaders/shaders";
import { usePerfStore } from "@/stores/perfStore";
import { useSceneStore } from "@/stores/sceneStore";
import { useAIStore } from "@/stores/aiStore";

type HeroParticlesProps = {
  count?: number;
};

export function HeroParticles({ count = 2500 }: HeroParticlesProps) {
  const ref = useRef<Points>(null);
  const materialRef = useRef<ShaderMaterial>(null);
  const multiplier = usePerfStore((s) => s.particleMultiplier);
  const mouse = useSceneStore((s) => s.mouse);
  const phase = useAIStore((s) => s.phase);
  const particleCount = Math.floor(count * multiplier);

  const geometry = useMemo(() => {
    const geo = new BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    geo.setAttribute("position", new BufferAttribute(positions, 3));
    return geo;
  }, [particleCount]);

  const gatherProgress = useRef(0);

  useEffect(() => {
    if (phase === "gathering") gatherProgress.current = 0;
  }, [phase]);

  useFrame((state) => {
    if (!materialRef.current) return;
    const mat = materialRef.current;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uMouse.value.set(mouse.x * 2, mouse.y * 2);

    if (phase === "gathering") {
      gatherProgress.current = Math.min(1, gatherProgress.current + 0.008);
      mat.uniforms.uGather.value = gatherProgress.current;
      if (gatherProgress.current >= 1) {
        useAIStore.getState().setPhase("forming");
      }
    } else if (phase === "forming" || phase === "awakened") {
      mat.uniforms.uGather.value = 1;
    }
  });

  const visible = phase === "dormant" || phase === "gathering";

  if (!visible) return null;

  return (
    <points ref={ref} geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={heroParticleVertexShader}
        fragmentShader={heroParticleFragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uMouse: { value: [0, 0] },
          uGather: { value: 0 },
          uFaceCenter: { value: [0, 0, 0] },
        }}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
