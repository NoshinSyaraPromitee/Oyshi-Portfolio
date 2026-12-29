import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping } from 'three';

/* Seeded random, so the scene grows the same way on every visit. */
export const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* Tiling fractal noise as a height field, 0 to 1. */
const heights = (size, seed, fx, fy) => {
  const rnd = random(seed);
  const grid = Float32Array.from({ length: 4096 }, rnd);
  const smooth = (t) => t * t * (3 - 2 * t);
  const value = (x, y, px, py) => {
    const at = (i, j) => grid[((j % py) * 57 + (i % px)) & 4095];
    const [i, j] = [Math.floor(x), Math.floor(y)];
    const [u, v] = [smooth(x - i), smooth(y - j)];
    return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
  };
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let amp = 0.5;
      for (let o = 1; o <= 16; o *= 2) {
        out[y * size + x] += amp * value((x / size) * fx * o, (y / size) * fy * o, fx * o, fy * o);
        amp *= 0.5;
      }
    }
  }
  return out;
};

const texture = (data, size, repeat) => {
  const t = new DataTexture(data, size, size);
  t.wrapS = RepeatWrapping;
  t.wrapT = RepeatWrapping;
  t.magFilter = LinearFilter;
  t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.repeat.set(...repeat);
  t.needsUpdate = true;
  return t;
};

/* Normal map plus one packed map: ambient occlusion in red, roughness in green. */
export const pbr = ({ seed, freq = [4, 4], bump = 3, rough = [0.6, 1], repeat = [1, 1], size = 256 }) => {
  const h = heights(size, seed, ...freq);
  const normal = new Uint8Array(size * size * 4);
  const packed = new Uint8Array(size * size * 4);
  const at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = (y * size + x) * 4;
      const dx = (at(x - 1, y) - at(x + 1, y)) * bump;
      const dy = (at(x, y - 1) - at(x, y + 1)) * bump;
      const len = Math.hypot(dx, dy, 1 / bump);
      const v = at(x, y);
      normal.set([(dx / len) * 127 + 128, (dy / len) * 127 + 128, (1 / bump / len) * 127 + 128, 255], i);
      packed.set([Math.min(1, 0.35 + v) * 255, (rough[0] + (rough[1] - rough[0]) * v) * 255, 0, 255], i);
    }
  }
  const orm = texture(packed, size, repeat);
  return { normalMap: texture(normal, size, repeat), roughnessMap: orm, aoMap: orm };
};

/* GLSL noise shared by the sky, the water and the fog. */
export const GLSL_NOISE = /* glsl */ `
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { return 0.55 * noise(p) + 0.28 * noise(p * 2.1) + 0.17 * noise(p * 4.3); }
`;