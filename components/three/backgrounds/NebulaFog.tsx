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

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv - 0.5;
    float dist = length(uv);
    float n = noise(uv * 3.0 + uTime * 0.05);
    float fog = smoothstep(0.8, 0.0, dist) * (0.4 + n * 0.3);
    vec3 blue = vec3(0.23, 0.51, 0.96);
    vec3 purple = vec3(0.55, 0.36, 0.96);
    vec3 color = mix(blue, purple, dist + sin(uTime * 0.2) * 0.1);
    gl_FragColor = vec4(color, fog * 0.35);
  }
`;

export function NebulaFog() {
  const materialRef = useRef<ShaderMaterial>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]} position={[0, 0, -1]}>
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
