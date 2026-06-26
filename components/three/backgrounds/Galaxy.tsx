import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Points } from "three";
import { usePerfStore } from "@/stores/perfStore";

type GalaxyProps = {
  count?: number;
};

export function Galaxy({ count = 400 }: GalaxyProps) {
  const ref = useRef<Points>(null);
  const multiplier = usePerfStore((s) => s.particleMultiplier);
  const particleCount = Math.floor(count * multiplier);

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 4 + 0.5;
      const arm = i % 3;
      const armAngle = angle + arm * ((Math.PI * 2) / 3);
      pos[i * 3] = Math.cos(armAngle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.4;
      pos[i * 3 + 2] = Math.sin(armAngle) * radius;
    }
    return pos;
  }, [particleCount]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.04;
  });

  return (
    <points ref={ref} position={[0, -1.5, -2]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#3b82f6"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
