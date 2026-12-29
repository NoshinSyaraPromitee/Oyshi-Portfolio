import { CanvasTexture, CylinderGeometry, Group, SphereGeometry, SRGBColorSpace, TorusGeometry } from 'three';
import { lit } from './materials';
import { HALF, box, makeMaterials, put, reel, rod } from './kit';
import { cinemaCamera, spotlight } from './gear';

/* Paints a small picture for a surface: stripes, or chalk writing. */
const painted = (w, h, draw) => {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  draw(c.getContext('2d'), w, h);
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return lit({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.4, roughness: 0.6, rim: 0.4 });
};

const stripes = (x, w, h) => {
  x.fillStyle = '#17121a';
  x.fillRect(0, 0, w, h);
  x.fillStyle = '#fff3e4';
  for (let i = -1; i < 6; i += 1) {
    x.beginPath();
    [[i * 90, h], [i * 90 + 45, h], [i * 90 + 90, 0], [i * 90 + 45, 0]].forEach(([a, b]) => x.lineTo(a, b));
    x.fill();
  }
};

const slate = (x, w, h) => {
  x.fillStyle = '#1d1722';
  x.fillRect(0, 0, w, h);
  x.strokeStyle = '#fff3e4';
  x.fillStyle = '#fff3e4';
  x.lineWidth = 4;
  [0.36, 0.68].forEach((y) => x.strokeRect(14, h * y, w - 28, 0));
  [0.34, 0.66].forEach((k) => x.strokeRect(w * k, h * 0.68, 0, h * 0.28));
  x.font = 'italic 78px "Cormorant Garamond", "Times New Roman", serif';
  x.fillText('Oyshi', 24, h * 0.26);
  x.font = '30px "Times New Roman", serif';
  x.fillText('Opening Night', 24, h * 0.56);
  ['SCENE', 'TAKE', 'ROLL'].forEach((t, i) => x.fillText(t, 24 + (i * w) / 3, h * 0.84));
};

const clapperboard = (m) => {
  const g = new Group();
  const bars = painted(480, 60, stripes);
  put(g, box(1.7, 1.15, 0.07), [m.black, m.black, m.black, m.black, painted(512, 346, slate), m.black]);
  put(g, box(1.7, 0.2, 0.08), bars, [0, 0.68, 0]);
  const arm = new Group();
  arm.position.set(-0.85, 0.79, 0);
  put(arm, box(1.7, 0.2, 0.08), bars, [0.85, 0.1, 0]);
  g.add(arm);
  return { group: g, arm };
};

const directorsChair = (m) => {
  const g = new Group();
  [-0.42, 0.42].forEach((z) => {
    rod(g, [-0.55, 0, z], [0.55, 1.05, z], 0.04, m.wood);
    rod(g, [0.55, 0, z], [-0.55, 1.05, z], 0.04, m.wood);
  });
  [-0.55, 0.55].forEach((x) => {
    rod(g, [x, 0.03, -0.5], [x, 0.03, 0.5], 0.04, m.wood);
    rod(g, [x, 1, -0.42], [x, 2.15, -0.5], 0.04, m.wood);
    rod(g, [x, 1, 0.4], [x, 1.45, 0.4], 0.035, m.wood);
    put(g, box(0.13, 0.05, 1.05), m.wood, [x, 1.47, -0.02]);
  });
  put(g, box(1.1, 0.04, 0.84), m.canvas, [0, 1.05, 0]);
  put(g, box(1.24, 0.46, 0.05), m.canvas, [0, 1.92, -0.49], [-0.07, 0, 0]);
  return g;
};

const megaphone = (m) => {
  const g = new Group();
  put(g, new CylinderGeometry(0.08, 0.34, 0.9, 32, 1, true), m.canvas, [0, 0.36, 0], [0, 0, -HALF]);
  put(g, new TorusGeometry(0.34, 0.03, 10, 36), m.brass, [-0.45, 0.36, 0], [0, HALF, 0]);
  put(g, new SphereGeometry(0.1, 16, 12), m.brass, [0.46, 0.36, 0]);
  return g;
};

/* Both sides of the film set. Everything stands on low wooden decks in the water. */
export const makeProps = () => {
  const m = makeMaterials();
  const left = new Group();
  const right = new Group();
  const place = (item, x, y, z, turn = 0, size = 1) => {
    item.position.set(x, y, z);
    item.rotation.y = turn;
    item.scale.setScalar(size);
    (x < 0 ? left : right).add(item);
    return item;
  };
  [[left, -5.1], [right, 5.1]].forEach(([side, x]) => put(side, box(5.4, 0.3, 4.6), m.wood, [x, 0.05, -3]));

  const camera = cinemaCamera(m);
  place(camera.group, -4.1, 0.2, -2.6, 0.95, 0.86);
  place(spotlight(m, 4.5, [6.6, 2.2, 1.6]), -6.6, 0.2, -4.2);

  place(spotlight(m, 4.5, [-6.6, 2.2, 1.6]), 6.6, 0.2, -4.2);
  place(directorsChair(m), 5.1, 0.2, -2.3, -0.55, 1.05);
  const clapper = clapperboard(m);
  place(clapper.group, 3.35, 1.9, -2.8, -0.3, 0.85);
  const loose = place(reel(0.7, m), 6.7, 0.9, -3, -0.5);
  const flat = place(reel(0.6, m), 3.1, 0.35, -1.6);
  flat.rotation.x = HALF;
  place(megaphone(m), -2.9, 0.2, -1.5, 2.2);

  const update = (t) => {
    camera.reels.forEach((r) => (r.rotation.z = t * 0.9));
    camera.head.rotation.y = Math.sin(t * 0.25) * 0.12;
    loose.rotation.z = Math.sin(t * 0.4) * 0.2;
    /* the clapper floats, and snaps shut every seven seconds */
    const beat = (t % 7) / 7;
    clapper.arm.rotation.z = beat > 0.94 ? 0.45 * Math.max(0, 1 - (beat - 0.94) * 60) : Math.min(0.45, beat * 2);
    clapper.group.position.y = 1.9 + Math.sin(t * 0.8) * 0.08;
    clapper.group.rotation.z = -0.08 + Math.sin(t * 0.5) * 0.04;
  };
  /* Tall screens see less to the sides, so both decks move in and back. */
  const gather = (tall) => {
    left.position.set(tall ? 2.3 : 0, 0, tall ? -3.5 : 0);
    right.position.set(tall ? -2.3 : 0, 0, tall ? -3.5 : 0);
  };
  return { sides: [left, right], update, gather };
};