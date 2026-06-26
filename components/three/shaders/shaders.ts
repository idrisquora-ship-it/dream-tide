export const faceVertexShader = `
  attribute vec3 aScatter;
  attribute float aRegion;
  uniform float uTime;
  uniform float uFormation;
  uniform float uBreathe;
  uniform float uBlink;
  uniform float uAudioLevel;
  uniform float uEnergyWave;
  uniform vec2 uMouse;
  uniform int uState;
  varying float vRegion;
  varying float vAlpha;

  void main() {
    vRegion = aRegion;
    vec3 pos = mix(aScatter, position, uFormation);

    float breathe = sin(uTime * 0.8) * 0.02 * uBreathe;
    pos.y += breathe;
    pos.x += sin(uTime * 0.5 + position.y * 3.0) * 0.003;

    if (aRegion == 1.0) {
      pos *= 1.0 - uBlink * 0.3;
    }

    if (aRegion == 2.0 || aRegion == 3.0) {
      float mouth = uAudioLevel * 0.08;
      pos += normal * mouth;
    }

    if (uState == 3) {
      float orbit = sin(uTime * 2.0 + position.x * 10.0) * 0.02;
      pos.x += orbit;
    }

    float wave = sin(uTime * 1.5 - position.y * 4.0 + uEnergyWave) * 0.004;
    pos += normal * wave;

    pos.x += uMouse.x * 0.05 * uFormation;
    pos.y += uMouse.y * 0.03 * uFormation;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = 2.5 * (180.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = 0.4 + uFormation * 0.6;
  }
`;

export const faceFragmentShader = `
  uniform float uTime;
  uniform float uAudioLevel;
  uniform float uBrightness;
  varying float vRegion;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    vec3 cyan = vec3(0.13, 0.83, 0.93);
    vec3 blue = vec3(0.23, 0.51, 0.96);
    vec3 purple = vec3(0.55, 0.36, 0.96);

    vec3 color = mix(blue, cyan, 1.0 - d * 2.0);
    if (vRegion == 1.0) color = mix(color, cyan, 0.5);
    if (vRegion == 2.0) color = mix(color, purple, 0.3 + uAudioLevel * 0.4);

    float alpha = (1.0 - d * 2.0) * vAlpha * uBrightness;
    gl_FragColor = vec4(color, alpha);
  }
`;

export const heroParticleVertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uGather;
  uniform vec3 uFaceCenter;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.5 + position.x * 2.0) * 0.02;
    pos.x += cos(uTime * 0.3 + position.y) * 0.015;

    float dist = length(uMouse - pos.xy);
    float influence = smoothstep(1.5, 0.0, dist);
    pos.xy += uMouse * influence * 0.15;

    if (uGather > 0.0) {
      pos = mix(pos, uFaceCenter + position * 0.01, uGather);
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = 3.0 * (120.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = 0.3 + influence * 0.4;
  }
`;

export const heroParticleFragmentShader = `
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    vec3 color = vec3(0.13, 0.83, 0.93);
    gl_FragColor = vec4(color, (1.0 - d * 2.0) * vAlpha);
  }
`;
