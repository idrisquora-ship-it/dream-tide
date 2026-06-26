import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ShaderMaterial } from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float wave1 = sin(vUv.x * 12.0 + uTime * 0.6) * 0.5 + 0.5;
    float wave2 = sin(vUv.y * 10.0 - uTime * 0.4) * 0.5 + 0.5;
    float wave3 = sin((vUv.x + vUv.y) * 8.0 + uTime * 0.3) * 0.5 + 0.5;
    float energy = wave1 * wave2 * wave3;
    vec3 cyan = vec3(0.13, 0.83, 0.93);
    vec3 purple = vec3(0.55, 0.36, 0.96);
    vec3 color = mix(purple, cyan, wave1);
    gl_FragColor = vec4(color, energy * 0.12);
  }
`;

export function EnergyWaves() {
  const materialRef = useRef<ShaderMaterial>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]} position={[0, 0, -2]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uTime: { value: 0 } }}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
