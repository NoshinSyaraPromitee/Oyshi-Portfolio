import { Color, MeshStandardMaterial, Vector3 } from 'three';

/* Shared by every material: where the moon is, and the colour of its rim light. */
export const moon = { dir: { value: new Vector3() }, rim: { value: new Color() }, time: { value: 0 } };

/*
  Standard PBR plus what makes it look filmed:
  a fresnel rim, and light glowing through thin things (canvas, paper), a cheap subsurface scattering.
*/
export const lit = ({ rim = 0.5, through = 0, ...options }) => {
  const m = new MeshStandardMaterial(options);
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uMoon: moon.dir, uRim: moon.rim });
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uMoon;\nuniform vec3 uRim;')
      .replace(
        '#include <opaque_fragment>',
        `vec3 toEye = normalize(vViewPosition);
         vec3 toMoon = normalize((viewMatrix * vec4(uMoon, 0.0)).xyz);
         float edge = pow(1.0 - clamp(abs(dot(normal, toEye)), 0.0, 1.0), 3.0);
         outgoingLight += uRim * edge * ${rim.toFixed(2)};
         outgoingLight += diffuseColor.rgb * uRim * pow(clamp(dot(-toEye, toMoon) * 0.5 + 0.5, 0.0, 1.0), 4.0) * ${through.toFixed(2)};
         #include <opaque_fragment>`
      );
  };
  /* Materials with different settings must not share one compiled shader. */
  m.customProgramCacheKey = () => `${rim}|${through}`;
  return m;
};