import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Points } from "three";
import { usePerfStore } from "@/stores/perfStore";
import { useSceneStore } from "@/stores/sceneStore";

type ParticleFieldProps = {
  count?: number;
  mouseReactive?: boolean;
};

export function ParticleField({
  count = 1800,
  mouseReactive = false,
}: ParticleFieldProps) {
  const ref = useRef<Points>(null);
  const multiplier = usePerfStore((s) => s.particleMultiplier);
  const mouse = useSceneStore((s) => s.mouse);
  const particleCount = Math.floor(count * multiplier);

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const spd = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      spd[i] = 0.2 + Math.random() * 0.8;
    }
    return { positions: pos, speeds: spd };
  }, [particleCount]);

  useFrame((state) => {
    if (!ref.current) return;
    const geo = ref.current.geometry as BufferGeometry;
    const attr = geo.attributes.position as BufferAttribute;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      attr.array[i3 + 1] +=
        Math.sin(t * speeds[i] + i) * 0.0008 + speeds[i] * 0.0004;
      attr.array[i3] += Math.cos(t * 0.3 + i * 0.1) * 0.0003;

      if (mouseReactive) {
        attr.array[i3] += mouse.x * 0.002 * speeds[i];
        attr.array[i3 + 1] += mouse.y * 0.002 * speeds[i];
      }
    }
    attr.needsUpdate = true;
    ref.current.rotation.y = t * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#22d3ee"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
