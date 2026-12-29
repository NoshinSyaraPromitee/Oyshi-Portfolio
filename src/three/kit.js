import { BoxGeometry, Color, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, Path, Shape, TorusGeometry, Vector2, Vector3 } from 'three';
import { pbr } from './noise';
import { lit } from './materials';

const UP = new Vector3(0, 1, 0);
export const HALF = Math.PI / 2;

export const makeMaterials = () => {
  const worn = { ...pbr({ seed: 13, freq: [5, 5], rough: [0.25, 0.6] }), normalScale: new Vector2(0.25, 0.25) };
  return {
    black: lit({ color: '#2c2530', metalness: 0.65, rim: 1.1, ...worn }),
    steel: lit({ color: '#cfc4d2', metalness: 0.35, roughness: 0.35, rim: 0.7 }),
    brass: lit({ color: '#ffc470', metalness: 0.9, rim: 0.7, ...worn }),
    wood: lit({ color: '#a8623c', rim: 0.5, ...pbr({ seed: 17, freq: [2, 14], bump: 3, rough: [0.5, 0.85] }) }),
    canvas: lit({ color: '#c8203f', side: DoubleSide, rim: 0.4, through: 0.5, ...pbr({ seed: 23, freq: [16, 16], bump: 2, rough: [0.8, 1] }) }),
    glass: lit({ color: '#3a2a6b', metalness: 0.3, roughness: 0.05, rim: 2 }),
    lamp: new MeshBasicMaterial({ color: new Color(11, 8.6, 5.8) }),
  };
};

/* Adds one shape to a group. */
export const put = (group, geometry, material, at = [0, 0, 0], turn = [0, 0, 0]) => {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(...at);
  mesh.rotation.set(...turn);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
};
export const box = (x, y, z) => new BoxGeometry(x, y, z);
export const tube = (r, h, top = r) => new CylinderGeometry(top, r, h, 28);

/* A pole from one point to another. */
export const rod = (group, from, to, r, material) => {
  const [a, b] = [new Vector3(...from), new Vector3(...to)];
  const pole = put(group, tube(r, a.distanceTo(b)), material, a.clone().add(b).multiplyScalar(0.5).toArray());
  pole.quaternion.setFromUnitVectors(UP, b.sub(a).normalize());
};
export const tripod = (group, top, spread, r, material) =>
  [0.5, 2.6, 4.7].forEach((a) => rod(group, [0, top, 0], [Math.cos(a) * spread, 0, Math.sin(a) * spread], r, material));

/* A film reel: a disc with five round windows. */
export const reel = (r, m) => {
  const disc = new Shape().absarc(0, 0, r, 0, Math.PI * 2);
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    disc.holes.push(new Path().absarc(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58, r * 0.23, 0, Math.PI * 2, true));
  }
  const g = new Group();
  const plate = new ExtrudeGeometry(disc, { depth: 0.03, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 28 });
  put(g, plate, m.steel, [0, 0, 0.09]);
  put(g, plate, m.steel, [0, 0, -0.12]);
  put(g, tube(r * 0.86, 0.17), m.black, [0, 0, 0], [HALF, 0, 0]).scale.set(0.42, 1, 0.42);
  put(g, new TorusGeometry(r * 0.88, 0.05, 10, 40), m.black).scale.z = 1.6;
  put(g, tube(0.07, 0.34), m.brass, [0, 0, 0], [HALF, 0, 0]);
  return g;
};