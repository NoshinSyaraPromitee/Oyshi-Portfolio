import { ACESFilmicToneMapping, BackSide, Color, DirectionalLight, HemisphereLight, Mesh, PCFSoftShadowMap, PerspectiveCamera, PointLight, Scene, ShaderMaterial, SphereGeometry, BoxGeometry, WebGLRenderer } from 'three';
import { GLSL_NOISE } from './noise';
import { moon } from './materials';
import { makeProps } from './props';
import { makePavilion, stoneMaterial } from './pavilion';
import { makeWater, mirrorSize } from './water';
import { makeLanterns } from './lanterns';
import { makeEffects } from './effects';

const makeSky = () =>
  new Mesh(
    new SphereGeometry(60, 32, 20),
    new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      uniforms: { uTop: { value: new Color() }, uLow: { value: new Color() }, uMoon: moon.dir, uTime: moon.time },
      vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        uniform vec3 uTop, uLow, uMoon;
        uniform float uTime;
        varying vec3 vDir;
        ${GLSL_NOISE}
        void main() {
          vec3 d = normalize(vDir);
          vec3 c = mix(uLow * 1.1, uTop, smoothstep(-0.05, 0.42, d.y));
          float m = acos(clamp(dot(d, normalize(uMoon)), -1.0, 1.0));
          float crater = 0.8 + 0.25 * fbm(d * 26.0);
          c += vec3(1.0, 0.9, 0.78) * (smoothstep(0.108, 0.104, m) * crater * 1.5 + 0.1 * exp(-m * 5.0));
          c += uLow * 0.9 * smoothstep(0.45, 0.85, fbm(d * vec3(3.0, 9.0, 3.0) + uTime * 0.01)) * (0.25 + exp(-m * 3.0));
          c += step(0.9992, hash(floor(d * 420.0))) * smoothstep(0.12, 0.4, d.y) * 0.8;
          gl_FragColor = vec4(c, 1.0);
        }`,
    })
  );

/* Starts the film behind the hero. Returns a function that stops it. */
export const start = (canvas, { still }) => {
  const small = window.innerWidth < 820;
  const renderer = new WebGLRenderer({ canvas, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 90);
  moon.dir.value.set(0.03, 0.3, -1).normalize();

  const sky = makeSky();
  const water = makeWater(mirrorSize(window.innerWidth, window.innerHeight, small ? 0.5 : 0.6));
  const pavilion = makePavilion();
  pavilion.position.z = -14;
  const path = new Mesh(new BoxGeometry(2.6, 0.3, 26), stoneMaterial([2, 14]));
  path.position.set(0, 0.02, 0);
  path.receiveShadow = true;
  const props = makeProps();
  const lanterns = makeLanterns();

  const key = new DirectionalLight('#ffe9dc', 3);
  key.position.set(6, 11, -9);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 5;
  key.shadow.bias = -0.002;
  Object.assign(key.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 34 });
  const ambient = new HemisphereLight('#ffffff', '#000000', 1.05);
  const lamps = [[0, 2, -13, 60], [-3.4, 1, 0.5, 14], [3.4, 1, 0.5, 14]].map(([x, y, z, power]) => {
    const lamp = new PointLight('#ff9a4d', power, 16);
    lamp.position.set(x, y, z);
    return lamp;
  });
  scene.add(sky, water, pavilion, path, ...props.sides, lanterns.mesh, key, ambient, ...lamps);

  const effects = makeEffects(renderer, scene, camera, !small);

  const paint = () => {
    const css = getComputedStyle(document.documentElement);
    const read = (name) => new Color(css.getPropertyValue(name).trim());
    sky.material.uniforms.uTop.value.copy(read('--bg-1')).multiplyScalar(0.5);
    sky.material.uniforms.uLow.value.copy(read('--bg-2'));
    ambient.color.copy(read('--glow-1'));
    ambient.groundColor.copy(read('--bg-1'));
    effects.fog.copy(read('--glow-1')).lerp(read('--glow-2'), 0.45).multiplyScalar(0.3);
    moon.rim.value.copy(read('--glow-1')).lerp(new Color('#ffd9b8'), 0.55);
    water.material.uniforms.uDeep.value.copy(read('--bg-1'));
    water.material.uniforms.uGlow.value.copy(read('--glow-1'));
  };

  let ratio = Math.min(window.devicePixelRatio, small ? 1.25 : 1.5);
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    effects.setSize(w, h, ratio);
    camera.aspect = w / h;
    props.gather(w < h);
    camera.updateProjectionMatrix();
    if (still) draw(0);
  };

  const aim = { x: 0, y: 0 };
  const look = (e) => Object.assign(aim, { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });

  function draw(time) {
    moon.time.value = time;
    camera.position.x += (aim.x * 0.9 + Math.sin(time * 0.12) * 0.25 - camera.position.x) * 0.03;
    camera.position.y += (1.25 - aim.y * 0.3 - camera.position.y) * 0.03;
    camera.position.z = 8.6 - Math.min(time * 0.05, 1.1);
    camera.lookAt(0, 2.1, -8);
    camera.updateMatrixWorld();
    props.update(time);
    lanterns.update(time);
    water.fresh = true;
    effects.render();
  }

  /* Slow computer: first lose the occlusion pass, then resolution, rather than stutter. */
  let slow = 0;
  let before = 0;
  const loop = (now) => {
    const gap = now - before;
    before = now;
    if (gap < 500) slow = slow * 0.95 + gap * 0.05;
    if (slow > 34 && ratio > 0.6) {
      effects.dropOcclusion();
      ratio *= 0.75;
      slow = 0;
      resize();
    }
    draw(now / 1000);
  };

  camera.position.set(0, 1.25, 8.6);
  paint();
  const size = new ResizeObserver(resize);
  size.observe(canvas.parentElement);
  const seen = new IntersectionObserver(([e]) => !still && renderer.setAnimationLoop(e.isIntersecting ? loop : null));
  seen.observe(canvas);
  window.addEventListener('pointermove', look, { passive: true });

  return () => {
    renderer.setAnimationLoop(null);
    [size, seen].forEach((o) => o.disconnect());
    window.removeEventListener('pointermove', look);
    effects.dispose();
    renderer.dispose();
  };
};