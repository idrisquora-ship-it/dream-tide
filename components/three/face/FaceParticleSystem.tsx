"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Points,
  ShaderMaterial,
} from "three";
import {
  faceFragmentShader,
  faceVertexShader,
} from "@/components/three/shaders/shaders";
import { loadFaceGeometry, type FaceGeometryData } from "@/lib/face-geometry";
import { useAIStore } from "@/stores/aiStore";
import { useSceneStore } from "@/stores/sceneStore";

const stateMap = { idle: 0, listening: 1, thinking: 3, speaking: 2 };

export function FaceParticleSystem() {
  const ref = useRef<Points>(null);
  const materialRef = useRef<ShaderMaterial>(null);
  const [geoData, setGeoData] = useState<FaceGeometryData | null>(null);
  const formation = useRef(0);
  const blinkTimer = useRef(0);
  const blinkAmount = useRef(0);

  const phase = useAIStore((s) => s.phase);
  const aiState = useAIStore((s) => s.state);
  const audioLevel = useAIStore((s) => s.audioLevel);
  const mouse = useSceneStore((s) => s.mouse);

  useEffect(() => {
    loadFaceGeometry("/models/face.glb", 8000).then(setGeoData);
  }, []);

  const geometry = useMemo(() => {
    if (!geoData) return null;
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(geoData.positions, 3));
    geo.setAttribute("aScatter", new BufferAttribute(geoData.scatterPositions, 3));
    geo.setAttribute("aRegion", new BufferAttribute(geoData.regions, 1));
    geo.computeVertexNormals();
    return geo;
  }, [geoData]);

  const welcomed = useRef(false);

  useEffect(() => {
    if (phase === "forming") {
      formation.current = 0;
      welcomed.current = false;
    }
  }, [phase]);

  useFrame((state, delta) => {
    if (!materialRef.current) return;
    const mat = materialRef.current;
    const t = state.clock.elapsedTime;

    mat.uniforms.uTime.value = t;
    mat.uniforms.uMouse.value.set(mouse.x, mouse.y);
    mat.uniforms.uAudioLevel.value = audioLevel;
    mat.uniforms.uEnergyWave.value = t * 0.5;
    mat.uniforms.uBreathe.value = 1;
    mat.uniforms.uState.value = stateMap[aiState] ?? 0;

    if (phase === "forming") {
      formation.current = Math.min(1, formation.current + delta * 0.35);
      mat.uniforms.uFormation.value = formation.current;
      if (formation.current >= 1 && !welcomed.current) {
        welcomed.current = true;
        useAIStore.getState().setPhase("awakened");
        useAIStore.getState().playWelcome();
      }
    } else if (phase === "awakened") {
      mat.uniforms.uFormation.value = 1;
    }

    blinkTimer.current += delta;
    if (blinkTimer.current > 3 + Math.random() * 3) {
      blinkAmount.current = 1;
      blinkTimer.current = 0;
    }
    if (blinkAmount.current > 0) {
      blinkAmount.current = Math.max(0, blinkAmount.current - delta * 8);
    }
    mat.uniforms.uBlink.value = blinkAmount.current;
    mat.uniforms.uBrightness.value =
      aiState === "thinking" ? 0.8 + Math.sin(t * 8) * 0.2 : 1;
  });

  const showFace =
    phase === "forming" || phase === "awakened" || phase === "gathering";

  if (!geometry || !showFace) return null;

  if (phase === "gathering") return null;

  return (
    <points ref={ref} geometry={geometry} position={[0, 0, 0]}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={faceVertexShader}
        fragmentShader={faceFragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uFormation: { value: 0 },
          uBreathe: { value: 1 },
          uBlink: { value: 0 },
          uAudioLevel: { value: 0 },
          uEnergyWave: { value: 0 },
          uMouse: { value: [0, 0] },
          uState: { value: 0 },
          uBrightness: { value: 1 },
        }}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
