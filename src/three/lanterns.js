import { CylinderGeometry, DataTexture, Euler, InstancedMesh, LinearFilter, Matrix4, Quaternion, Vector3 } from 'three';
import { random } from './noise';
import { lit } from './materials';

const COUNT = 34;

/* Paper lanterns: half float on the water, half rise into the sky. */
export const makeLanterns = () => {
  const rnd = random(5);
  /* bright near the flame at the bottom, dimmer towards the top */
  const flame = new DataTexture(new Uint8Array([255, 235, 190, 255, 255, 190, 120, 255, 200, 110, 60, 255, 120, 50, 40, 255]), 1, 4);
  flame.magFilter = LinearFilter;
  flame.needsUpdate = true;
  /* shortcut: the paper glows by itself; only three real lights exist, add more if a lantern must light something nearby. */
  const paper = lit({ color: '#ffb066', emissive: '#ffa04d', emissiveIntensity: 2.4, emissiveMap: flame, roughness: 0.8, rim: 0.6, through: 0.6 });
  const mesh = new InstancedMesh(new CylinderGeometry(0.13, 0.1, 0.24, 6), paper, COUNT);
  mesh.frustumCulled = false;
  const lamps = Array.from({ length: COUNT }, (_, i) => {
    const flying = i % 2;
    const side = i % 4 < 2 ? -1 : 1;
    return { flying, x: side * (2.2 + rnd() * 7), y: rnd() * 9, z: flying ? 1.5 - rnd() * 14 : -6 - rnd() * 7, size: 0.8 + rnd() * 0.8, phase: rnd() * 6 };
  });

  const m = new Matrix4();
  const q = new Quaternion();
  const at = new Vector3();
  const size = new Vector3();
  const turn = new Euler();
  const update = (t) => {
    lamps.forEach((l, i) => {
      const y = l.flying ? 1.6 + ((l.y + t * 0.09) % 9) : 0.12 + Math.sin(t * 0.9 + l.phase) * 0.025;
      at.set(l.x + Math.sin(t * 0.2 + l.phase) * 0.3, y, l.z);
      q.setFromEuler(turn.set(Math.sin(t * 0.7 + l.phase) * 0.08, l.phase, Math.cos(t * 0.6 + l.phase) * 0.08));
      mesh.setMatrixAt(i, m.compose(at, q, size.setScalar(l.size)));
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  return { mesh, update };
};