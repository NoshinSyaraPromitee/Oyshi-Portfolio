import { Color, DepthTexture, HalfFloatType, Matrix4, Vector2, Vector3, WebGLRenderTarget } from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { TexturePass } from 'three/examples/jsm/postprocessing/TexturePass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { GLSL_NOISE } from './noise';
import { moon } from './materials';

/* Volumetric fog: walk along each view ray and gather mist lit by the moon and the lanterns. */
const fog = {
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uUnproject: { value: new Matrix4() },
    uEye: { value: new Vector3() },
    uMoon: { value: null },
    uFog: { value: new Color() },
    uLamps: { value: [new Vector3(0, 2, -13), new Vector3(-5, 0.6, -3), new Vector3(5, 0.6, -4)] },
    uTime: { value: 0 },
  },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse, tDepth;
    uniform mat4 uUnproject;
    uniform vec3 uEye, uMoon, uFog, uLamps[3];
    uniform float uTime;
    varying vec2 vUv;
    ${GLSL_NOISE}
    const int STEPS = 12;
    void main() {
      vec4 p = uUnproject * vec4(vec3(vUv, texture2D(tDepth, vUv).x) * 2.0 - 1.0, 1.0);
      vec3 ray = p.xyz / p.w - uEye;
      float far = min(length(ray), 38.0);
      ray = normalize(ray);
      float stride = far / float(STEPS);
      float t = stride * hash(vec3(gl_FragCoord.xy, fract(uTime) * 60.0));
      float toMoon = pow(max(dot(ray, normalize(uMoon)), 0.0), 6.0);
      vec3 mist = vec3(0.0);
      float clear = 1.0;
      for (int i = 0; i < STEPS; i++) {
        vec3 at = uEye + ray * t;
        float d = exp(-max(at.y, 0.0) * 0.75) * smoothstep(0.3, 0.85, fbm(at * vec3(0.35, 0.8, 0.35) + vec3(uTime * 0.12, 0.0, uTime * 0.05))) * 0.16;
        vec3 light = uFog * (0.55 + 1.6 * toMoon);
        for (int k = 0; k < 3; k++) { vec3 v = at - uLamps[k]; light += vec3(1.0, 0.55, 0.22) * 1.5 / (1.0 + dot(v, v)); }
        float a = 1.0 - exp(-d * stride);
        mist += light * a * clear;
        clear *= 1.0 - a;
        t += stride;
      }
      vec3 c = texture2D(tDiffuse, vUv).rgb * clear + mist;
      vec2 q = vUv - 0.5;
      c = clamp(c * (1.0 - dot(q, q) * 0.9), 0.0, 60.0);
      c *= 0.97 + 0.06 * hash(vec3(gl_FragCoord.xy, fract(uTime * 7.0) * 90.0));
      gl_FragColor = vec4(c, 1.0);
    }`,
};

export const makeEffects = (renderer, scene, camera, occlusion) => {
  const frame = new WebGLRenderTarget(2, 2, { type: HalfFloatType, samples: 4, depthTexture: new DepthTexture(2, 2) });
  const composer = new EffectComposer(renderer);
  const ao = occlusion && new GTAOPass(scene, camera, 2, 2);
  const mist = new ShaderPass(fog);
  mist.uniforms.tDepth.value = frame.depthTexture;
  mist.uniforms.uMoon = moon.dir;
  mist.uniforms.uTime = moon.time;

  composer.addPass(new TexturePass(frame.texture));
  if (ao) {
    ao.updateGtaoMaterial({ radius: 0.5, thickness: 1, scale: 1.2 });
    composer.addPass(ao);
  }
  composer.addPass(mist);
  composer.addPass(new UnrealBloomPass(new Vector2(256, 256), 0.55, 0.7, 0.85));
  composer.addPass(new OutputPass()); /* ACES filmic tone mapping, set on the renderer */

  return {
    fog: mist.uniforms.uFog.value,
    dropOcclusion: () => ao && (ao.enabled = false),
    setSize: (w, h, ratio) => {
      composer.setPixelRatio(ratio);
      composer.setSize(w, h);
      frame.setSize(w * ratio, h * ratio);
    },
    render: () => {
      renderer.setRenderTarget(frame);
      renderer.render(scene, camera);
      mist.uniforms.uEye.value.copy(camera.position);
      mist.uniforms.uUnproject.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
      composer.render();
    },
    dispose: () => {
      frame.dispose();
      composer.dispose();
    },
  };
};