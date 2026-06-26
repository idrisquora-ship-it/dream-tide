import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export type FaceGeometryData = {
  positions: Float32Array;
  scatterPositions: Float32Array;
  regions: Float32Array;
  count: number;
};

function subsample(
  positions: Float32Array,
  targetCount: number,
): Float32Array {
  const total = positions.length / 3;
  if (total <= targetCount) return positions;

  const step = total / targetCount;
  const result = new Float32Array(targetCount * 3);
  for (let i = 0; i < targetCount; i++) {
    const idx = Math.floor(i * step) * 3;
    result[i * 3] = positions[idx];
    result[i * 3 + 1] = positions[idx + 1];
    result[i * 3 + 2] = positions[idx + 2];
  }
  return result;
}

function tagRegions(positions: Float32Array): Float32Array {
  const count = positions.length / 3;
  const regions = new Float32Array(count);
  let minY = Infinity,
    maxY = -Infinity;

  for (let i = 0; i < count; i++) {
    const y = positions[i * 3 + 1];
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }

  const range = maxY - minY || 1;

  for (let i = 0; i < count; i++) {
    const x = positions[i * 3];
    const y = positions[i * 3 + 1];
    const ny = (y - minY) / range;

    if (ny > 0.72 && Math.abs(x) < 0.12) regions[i] = 1; // eyes
    else if (ny < 0.35 && Math.abs(x) < 0.15) regions[i] = 2; // mouth
    else if (ny < 0.25) regions[i] = 3; // jaw
    else regions[i] = 0;
  }

  return regions;
}

export async function loadFaceGeometry(
  url: string,
  maxVertices = 12000,
): Promise<FaceGeometryData> {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(url);

  const temp: number[] = [];
  gltf.scene.updateMatrixWorld(true);

  gltf.scene.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      const pos = mesh.geometry.attributes.position;
      const matrix = mesh.matrixWorld;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(matrix);
        temp.push(v.x, v.y, v.z);
      }
    }
  });

  const positions = subsample(new Float32Array(temp), maxVertices);

  const box = new THREE.Box3();
  const vec = new THREE.Vector3();
  for (let i = 0; i < positions.length; i += 3) {
    vec.set(positions[i], positions[i + 1], positions[i + 2]);
    box.expandByPoint(vec);
  }
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const scale = 2.2 / Math.max(size.x, size.y, size.z);

  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = (positions[i] - center.x) * scale;
    positions[i + 1] = (positions[i + 1] - center.y) * scale - 0.2;
    positions[i + 2] = (positions[i + 2] - center.z) * scale;
  }

  const count = positions.length / 3;
  const scatterPositions = new Float32Array(positions.length);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = 2 + Math.random() * 3;
    scatterPositions[i * 3] = Math.cos(angle) * r;
    scatterPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
    scatterPositions[i * 3 + 2] = Math.sin(angle) * r;
  }

  const regions = tagRegions(positions);

  return { positions, scatterPositions, regions, count };
}
