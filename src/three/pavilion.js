import { BoxGeometry, BufferGeometry, CylinderGeometry, Float32BufferAttribute, Group, InstancedMesh, Matrix4, Quaternion, SphereGeometry, TorusGeometry, Vector3, DoubleSide } from 'three';
import { pbr } from './noise';
import { lit } from './materials';

/*
  Shape grammar for a Bengal pavilion. Each rule replaces a shape with smaller shapes
  until only simple parts are left; every kind of part is then drawn with one instanced mesh.
*/
const RULES = {
  pavilion: ({ w, tiers }) => [['plinth', { w: w * 1.25, y: 0 }], ['hall', { w, h: w * 0.42, y: 0.55 }], ['roof', { w: w * 1.18, y: 0.55 + w * 0.42, tiers }]],
  plinth: ({ w, y }) => [0, 1, 2].map((i) => ['box', { x: 0, y: y + 0.1 + i * 0.18, z: 0, sx: w - i * 0.5, sy: 0.2, sz: w * 0.8 - i * 0.5 }]),
  hall: ({ w, h, y }) => [
    ...[-1, 1].flatMap((side) => ['colonnade', 'arcade'].map((rule) => [rule, { w, h, y, z: side * w * 0.36, bays: 5 }])),
    ['box', { x: 0, y: y + h, z: 0, sx: w * 1.04, sy: 0.16, sz: w * 0.8 }],
  ],
  colonnade: ({ w, h, y, z, bays }) => Array.from({ length: bays + 1 }, (_, i) => ['column', { x: (i / bays - 0.5) * w * 0.96, y, z, h }]),
  arcade: ({ w, h, y, z, bays }) =>
    Array.from({ length: bays }, (_, i) => {
      const span = (w * 0.96) / bays;
      return ['arch', { x: ((i + 0.5) / bays - 0.5) * w * 0.96, y: y + h * 0.66, z, sx: span * 0.47, sy: h * 0.3, sz: 1 }];
    }),
  column: ({ x, y, z, h }) => [
    ['shaft', { x, y: y + h / 2, z, sx: 0.11, sy: h, sz: 0.11 }],
    ['box', { x, y: y + 0.08, z, sx: 0.34, sy: 0.16, sz: 0.34 }],
    ['box', { x, y: y + h - 0.12, z, sx: 0.32, sy: 0.12, sz: 0.32 }],
  ],
  roof: ({ w, y, tiers }) => [
    ['chala', { x: 0, y, z: 0, sx: w / 2, sy: w * 0.3, sz: w * 0.42 }],
    ...(tiers > 1
      ? [['box', { x: 0, y: y + w * 0.27, z: 0, sx: w * 0.42, sy: w * 0.16, sz: w * 0.34 }], ['roof', { w: w * 0.56, y: y + w * 0.34, tiers: tiers - 1 }]]
      : [0.31, 0.38, 0.43].map((k, i) => ['finial', { x: 0, y: y + w * k, z: 0, sx: 0.16 - i * 0.045, sy: 0.16 - i * 0.03, sz: 0.16 - i * 0.045 }])),
  ],
};

const derive = ([rule, args]) => (RULES[rule] ? RULES[rule](args).flatMap(derive) : [[rule, args]]);

/* The curved Bengal roof: high in the middle, with eaves that bend down at the corners. */
const chala = (n = 24) => {
  const pos = [];
  const uv = [];
  const index = [];
  for (let j = 0; j <= n; j += 1) {
    for (let i = 0; i <= n; i += 1) {
      const [u, v] = [(i / n) * 2 - 1, (j / n) * 2 - 1];
      pos.push(u, 1 - Math.max(Math.abs(u), Math.abs(v)) ** 1.5 - 0.42 * u * u * v * v, v);
      uv.push((i / n) * 6, (j / n) * 6);
      if (i < n && j < n) {
        const a = j * (n + 1) + i;
        index.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2);
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
};

export const stoneMaterial = (repeat = [1, 1]) => lit({ color: '#c98d86', rim: 0.35, ...pbr({ seed: 7, freq: [6, 6], bump: 2.6, rough: [0.45, 0.95], repeat }) });

export const makePavilion = () => {
  const stone = stoneMaterial();
  const parts = {
    box: [new BoxGeometry(), stone],
    shaft: [new CylinderGeometry(0.85, 1, 1, 14), stone],
    arch: [new TorusGeometry(1, 0.13, 8, 20, Math.PI), stone],
    chala: [chala(), lit({ color: '#a8434f', side: DoubleSide, rim: 0.8, ...pbr({ seed: 21, freq: [4, 14], bump: 4, rough: [0.5, 0.9] }) })],
    finial: [new SphereGeometry(1, 14, 10), lit({ color: '#ffcf7d', metalness: 0.9, roughness: 0.25, rim: 0.8 })],
  };
  const shapes = derive(['pavilion', { w: 6.4, tiers: 2 }]);
  const group = new Group();
  Object.entries(parts).forEach(([kind, [geometry, material]]) => {
    const list = shapes.filter(([k]) => k === kind);
    const mesh = new InstancedMesh(geometry, material, list.length);
    list.forEach(([, a], i) => mesh.setMatrixAt(i, new Matrix4().compose(new Vector3(a.x, a.y, a.z), new Quaternion(), new Vector3(a.sx, a.sy, a.sz))));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  });
  return group;
};