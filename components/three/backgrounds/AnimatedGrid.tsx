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

  float grid(vec2 uv, float scale) {
    vec2 grid = fract(uv * scale);
    float line = step(0.96, grid.x) + step(0.96, grid.y);
    return clamp(line, 0.0, 1.0);
  }

  void main() {
    vec2 uv = vUv;
    uv.y += uTime * 0.03;
    uv.x += sin(uTime * 0.2) * 0.02;

    float g = grid(uv, 20.0);
    vec3 color = vec3(0.23, 0.51, 0.96);
    float fade = 1.0 - distance(vUv, vec2(0.5));
    gl_FragColor = vec4(color, g * fade * 0.18);
  }
`;

export function AnimatedGrid() {
  const materialRef = useRef<ShaderMaterial>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh
      scale={[viewport.width, viewport.height, 1]}
      position={[0, 0, -3]}
      rotation={[0.35, 0, 0]}
    >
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
