import { Color, Matrix4, PlaneGeometry, Vector2 } from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { GLSL_NOISE, pbr } from './noise';
import { moon } from './materials';

/* A mirror (planar reflection) bent by ripples, over a refracted pool floor lit by caustics. */
const shader = {
  name: 'Water',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: new Matrix4() },
    tRipples: { value: null },
    uTime: { value: 0 },
    uDeep: { value: new Color() },
    uGlow: { value: new Color() },
    uMoon: { value: null },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vMirror;
    varying vec3 vWorld;
    void main() {
      vMirror = textureMatrix * vec4(position, 1.0);
      vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse, tRipples;
    uniform float uTime;
    uniform vec3 uDeep, uGlow, uMoon;
    varying vec4 vMirror;
    varying vec3 vWorld;
    ${GLSL_NOISE}
    float caustics(vec2 p) {
      float a = noise(vec3(p * 1.7, uTime * 0.35)), b = noise(vec3(p * 3.1 + 9.0, uTime * 0.5));
      return pow(1.0 - abs(a - 0.5) * 2.0, 9.0) + 0.6 * pow(1.0 - abs(b - 0.5) * 2.0, 9.0);
    }
    void main() {
      vec2 uv = vWorld.xz * 0.16;
      vec2 r = texture2D(tRipples, uv + uTime * vec2(0.012, 0.02)).xy + texture2D(tRipples, uv * 2.3 - uTime * vec2(0.021, 0.012)).xy - 1.0;
      vec3 eye = cameraPosition - vWorld;
      float far = length(eye);
      vec3 V = eye / far;
      vec3 N = normalize(vec3(r.x * 0.22, 1.0, r.y * 0.22));
      float fresnel = 0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 5.0);

      vec4 mirror = vMirror;
      mirror.xy += r * 0.05 * mirror.w;
      vec3 sky = texture2DProj(tDiffuse, mirror).rgb;

      vec3 ray = refract(-V, N, 0.75);
      float path = 1.3 / max(-ray.y, 0.15);
      vec2 ground = vWorld.xz + ray.xz * path;
      vec3 stone = mix(uDeep, uGlow, 0.25 + 0.3 * fbm(vec3(ground * 1.4, 2.0)));
      vec3 bed = (stone * 0.35 + uGlow * caustics(ground) * 0.55) * exp(-path * 0.35) + uDeep * 0.12;

      vec3 H = normalize(V + normalize(uMoon));
      float glint = pow(max(dot(N, H), 0.0), 420.0) * 3.0;
      gl_FragColor = vec4(mix(bed, sky, clamp(fresnel + 0.18, 0.0, 1.0)) + uGlow * glint, 1.0);
    }`,
};

export const makeWater = (resolution) => {
  const water = new Reflector(new PlaneGeometry(90, 90), { shader, textureWidth: resolution.x, textureHeight: resolution.y, clipBias: 0.003 });
  water.rotation.x = -Math.PI / 2;
  water.material.uniforms.tRipples.value = pbr({ seed: 3, freq: [5, 5], bump: 1.2 }).normalMap;
  water.material.uniforms.uMoon = moon.dir;
  water.material.uniforms.uTime = moon.time;

  /* The effects pass draws the scene again; the mirror only needs drawing once per frame. */
  const reflect = water.onBeforeRender;
  water.fresh = true;
  water.onBeforeRender = (...args) => {
    if (!water.fresh) return;
    water.fresh = false;
    reflect.apply(water, args);
  };
  return water;
};

export const mirrorSize = (w, h, scale) => new Vector2(Math.round(w * scale), Math.round(h * scale));