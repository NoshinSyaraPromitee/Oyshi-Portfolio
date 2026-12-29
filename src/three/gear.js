import { AdditiveBlending, ConeGeometry, CylinderGeometry, DoubleSide, Group, Mesh, ShaderMaterial, SphereGeometry, TorusGeometry } from 'three';
import { lit, moon } from './materials';
import { HALF, box, put, reel, rod, tripod, tube } from './kit';

/* An old studio camera: two reels turning on top, a glass lens and a matte box in front. */
export const cinemaCamera = (m) => {
  const g = new Group();
  tripod(g, 2.25, 0.95, 0.05, m.wood);
  put(g, tube(0.2, 0.22, 0.14), m.brass, [0, 2.3, 0]);
  const head = new Group();
  put(head, box(0.62, 0.8, 1.25), m.black);
  put(head, box(0.66, 0.06, 1.29), m.brass, [0, -0.3, 0]);
  put(head, tube(0.24, 0.5), m.black, [0, 0.05, 0.85], [HALF, 0, 0]);
  [0.68, 0.88, 1.08].forEach((z) => put(head, new TorusGeometry(0.25, 0.025, 10, 32), m.brass, [0, 0.05, z]));
  put(head, new SphereGeometry(0.21, 24, 16), m.glass, [0, 0.05, 1.06]).scale.z = 0.35;
  put(head, new CylinderGeometry(0.5, 0.36, 0.34, 4, 1, true).rotateY(HALF / 2).rotateX(HALF), lit({ color: '#2c2530', side: DoubleSide, roughness: 0.7, rim: 1 }), [0, 0.05, 1.3]);
  put(head, tube(0.09, 0.7), m.black, [-0.42, 0.22, -0.3], [HALF, 0, 0]);
  const reels = [[0.72, -0.42], [0.86, 0.5]].map(([y, z]) => {
    const r = reel(0.5, m);
    r.position.set(0, y + 0.18, z);
    r.rotation.y = HALF;
    head.add(r);
    return r;
  });
  head.position.y = 2.85;
  g.add(head);
  return { group: g, head, reels };
};

/* The light you can see in the misty air: bright at the lamp, gone at the far end. */
const beam = (length, width) => {
  const cone = new Mesh(
    new ConeGeometry(width, length, 40, 1, true).translate(0, -length / 2, 0).rotateX(-HALF),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      blending: AdditiveBlending,
      uniforms: { uTint: moon.rim },
      vertexShader: 'varying float vFar; varying vec3 vN, vV; void main() { vFar = uv.y; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 uTint; varying float vFar; varying vec3 vN, vV; void main() { float soft = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); gl_FragColor = vec4((uTint + vec3(0.5, 0.4, 0.25)) * soft * pow(max(vFar, 0.0), 1.5) * 1.1, 1.0); }',
    })
  );
  return cone;
};

/* A studio lamp on a stand, with barn doors, pointing at a spot measured from its own feet. */
export const spotlight = (m, height, aim) => {
  const g = new Group();
  tripod(g, 0.75, 0.8, 0.035, m.steel);
  rod(g, [0, 0.3, 0], [0, height - 0.55, 0], 0.045, m.steel);
  put(g, new TorusGeometry(0.56, 0.04, 8, 24, Math.PI), m.steel, [0, height, 0], [0, 0, Math.PI]);
  const head = new Group();
  put(head, tube(0.44, 0.75), m.black, [0, 0, 0], [HALF, 0, 0]);
  put(head, new SphereGeometry(0.44, 28, 14, 0, Math.PI * 2, 0, HALF), m.black, [0, 0, -0.37], [-HALF, 0, 0]);
  [-0.2, -0.08, 0.04].forEach((z) => put(head, new TorusGeometry(0.45, 0.02, 8, 36), m.steel, [0, 0, z]));
  put(head, tube(0.38, 0.03), m.lamp, [0, 0, 0.38], [HALF, 0, 0]).castShadow = false;
  /* barn doors */
  [0, 1, 2, 3].forEach((i) => {
    const hinge = new Group();
    hinge.rotation.z = i * HALF;
    put(hinge, box(0.62, 0.42, 0.02), m.black, [0, 0.58, 0.52], [0.75, 0, 0]);
    head.add(hinge);
  });
  const ray = beam(9, 1.7);
  ray.position.z = 0.42;
  head.add(ray);
  head.position.y = height;
  head.lookAt(...aim);
  g.add(head);
  return g;
};