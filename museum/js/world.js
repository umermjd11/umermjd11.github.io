// The building: rooms, walls with doorways, floors, ceilings and lights.
// Coordinates are metres; +x is east, -z is north, y is up.
import * as THREE from 'three';
import { paintWood, paintStone } from './art.js';

export const WALL_T = 0.2;

export const ROOMS = [
  { id: 'lobby', name: 'Lobby', x0: -10, x1: 10, z0: -10, z1: 10, h: 7, wall: 0x16233f, dark: true, floor: 'stone',
    spawn: [0, 8.4, 0] },
  { id: 'publications', name: 'Gallery I · Publications', x0: -14, x1: 14, z0: -36, z1: -10, h: 6, wall: 0xece7de, floor: 'wood',
    spawn: [0, -13, 0] },
  { id: 'research', name: 'Gallery II · DIN & Web3 Research', x0: 10, x1: 30, z0: -9, z1: 9, h: 6, wall: 0xe4ebee, floor: 'wood',
    spawn: [13, 0, -Math.PI / 2] },
  { id: 'skills', name: 'Gallery III · Skills & Certificates', x0: -36, x1: -10, z0: -12, z1: 12, h: 6, wall: 0xeee8e0, floor: 'wood',
    spawn: [-13, 0, Math.PI / 2] },
  { id: 'contact', name: 'Contact', x0: -8, x1: 8, z0: 10, z1: 22, h: 5.4, wall: 0x16233f, dark: true, floor: 'stone',
    spawn: [0, 12.5, Math.PI] },
];
// spawn = [x, z, yaw]; yaw 0 looks north (-z), +PI/2 looks west.

// Doors sit on a shared wall line. axis 'x' = the wall runs along x (a north/south wall).
export const DOORS = [
  { axis: 'x', at: -10, c: 0, w: 3.4, h: 4.2, to: 'publications' },
  { axis: 'z', at: 10, c: 0, w: 3.4, h: 4.2, to: 'research' },
  { axis: 'z', at: -10, c: 0, w: 3.4, h: 4.2, to: 'skills' },
  { axis: 'x', at: 10, c: 0, w: 3.4, h: 4.2, to: 'contact' },
];

export const roomById = (id) => ROOMS.find((r) => r.id === id);

export function roomAt(x, z) {
  return ROOMS.find((r) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1);
}

// Wall frames: where to hang things. side = 'n' | 's' | 'e' | 'w'.
// Returns origin (west/north end of the wall's inner face), dir along the wall, inward normal and length.
export function wallFrame(room, side) {
  const t = WALL_T;
  switch (side) {
    case 'n': return { origin: new THREE.Vector3(room.x0, 0, room.z0 + t), dir: new THREE.Vector3(1, 0, 0), normal: new THREE.Vector3(0, 0, 1), length: room.x1 - room.x0 };
    case 's': return { origin: new THREE.Vector3(room.x1, 0, room.z1 - t), dir: new THREE.Vector3(-1, 0, 0), normal: new THREE.Vector3(0, 0, -1), length: room.x1 - room.x0 };
    case 'w': return { origin: new THREE.Vector3(room.x0 + t, 0, room.z1), dir: new THREE.Vector3(0, 0, -1), normal: new THREE.Vector3(1, 0, 0), length: room.z1 - room.z0 };
    case 'e': return { origin: new THREE.Vector3(room.x1 - t, 0, room.z0), dir: new THREE.Vector3(0, 0, 1), normal: new THREE.Vector3(-1, 0, 0), length: room.z1 - room.z0 };
  }
}

// Place an object on a wall: s metres along it, y metres up, `out` metres off the face.
export function onWall(obj, frame, s, y, out = 0.03) {
  const p = frame.origin.clone().addScaledVector(frame.dir, s).addScaledVector(frame.normal, out);
  obj.position.set(p.x, y, p.z);
  obj.rotation.y = Math.atan2(frame.normal.x, frame.normal.z);
  return obj;
}

// Evenly spaced positions along [from, to] for n items.
export function slots(n, from, to) {
  if (n <= 0) return [];
  const step = (to - from) / n;
  return Array.from({ length: n }, (_, i) => from + step * (i + 0.5));
}

function doorsOn(axis, at, lo, hi) {
  return DOORS.filter((d) => d.axis === axis && d.at === at && d.c > lo && d.c < hi)
    .sort((a, b) => a.c - b.c);
}

// ---------------------------------------------------------------- walkable area
const obstacles = []; // { x, z, r } circles or { x0, z0, x1, z1 } boxes
export function addObstacle(o) { obstacles.push(o); }

const BODY = 0.35;
export function walkable(x, z) {
  let inside = false;
  for (const r of ROOMS) {
    if (x > r.x0 + WALL_T + BODY && x < r.x1 - WALL_T - BODY && z > r.z0 + WALL_T + BODY && z < r.z1 - WALL_T - BODY) { inside = true; break; }
  }
  if (!inside) {
    for (const d of DOORS) {
      const half = d.w / 2 - BODY;
      const depth = WALL_T + BODY + 0.05;
      if (d.axis === 'x' && Math.abs(x - d.c) < half && Math.abs(z - d.at) < depth) { inside = true; break; }
      if (d.axis === 'z' && Math.abs(z - d.c) < half && Math.abs(x - d.at) < depth) { inside = true; break; }
    }
  }
  if (!inside) return false;
  for (const o of obstacles) {
    if (o.r !== undefined) { if (Math.hypot(x - o.x, z - o.z) < o.r + BODY) return false; }
    else if (x > o.x0 - BODY && x < o.x1 + BODY && z > o.z0 - BODY && z < o.z1 + BODY) return false;
  }
  return true;
}

// ---------------------------------------------------------------- build
export function buildWorld(scene, renderer, quality) {
  const wood = paintWood(renderer);
  const stone = paintStone(renderer, [170, 172, 178]);
  const darkStone = paintStone(renderer, [58, 66, 82]);

  const floorMats = {
    wood: (w, d) => { const t = wood.clone(); t.needsUpdate = true; t.repeat.set(w / 4, d / 4); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, metalness: 0.0 }); },
    stone: (w, d, dark) => { const t = (dark ? darkStone : stone).clone(); t.needsUpdate = true; t.repeat.set(w / 3, d / 3); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.05 }); },
  };

  const trim = new THREE.MeshStandardMaterial({ color: 0xb8925a, roughness: 0.4, metalness: 0.6 });

  for (const room of ROOMS) {
    const w = room.x1 - room.x0, d = room.z1 - room.z0;
    const cx = (room.x0 + room.x1) / 2, cz = (room.z0 + room.z1) / 2;

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), floorMats[room.floor](w, d, room.dark));
    floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0, cz);
    floor.receiveShadow = true;
    floor.userData.floor = true;
    scene.add(floor);

    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
      new THREE.MeshStandardMaterial({ color: room.dark ? 0x0d1628 : 0xf6f3ee, roughness: 0.9 }));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, room.h, cz);
    scene.add(ceil);

    // Ceiling light panel ("laylight") in each gallery.
    const lay = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.55, d * 0.55),
      new THREE.MeshBasicMaterial({ color: room.dark ? 0x2a4a7a : 0xfffbf2 }));
    lay.rotation.x = Math.PI / 2; lay.position.set(cx, room.h - 0.01, cz);
    scene.add(lay);

    const wallMat = new THREE.MeshStandardMaterial({ color: room.wall, roughness: 0.92 });
    const baseMat = new THREE.MeshStandardMaterial({ color: room.dark ? 0x0b1220 : 0x3a3f4a, roughness: 0.6 });

    const addBox = (x0, x1, y0, y1, z0, z1, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      m.receiveShadow = true;
      scene.add(m);
      return m;
    };

    // Each wall is built inside its own room, so back-to-back walls never overlap.
    const walls = [
      { axis: 'x', at: room.z0, lo: room.x0, hi: room.x1, a: room.z0, b: room.z0 + WALL_T },
      { axis: 'x', at: room.z1, lo: room.x0, hi: room.x1, a: room.z1 - WALL_T, b: room.z1 },
      { axis: 'z', at: room.x0, lo: room.z0, hi: room.z1, a: room.x0, b: room.x0 + WALL_T },
      { axis: 'z', at: room.x1, lo: room.z0, hi: room.z1, a: room.x1 - WALL_T, b: room.x1 },
    ];
    for (const wl of walls) {
      let cur = wl.lo;
      const pieces = [];
      for (const door of doorsOn(wl.axis, wl.at, wl.lo, wl.hi)) {
        pieces.push([cur, door.c - door.w / 2, 0, room.h]);
        pieces.push([door.c - door.w / 2, door.c + door.w / 2, door.h, room.h]);
        cur = door.c + door.w / 2;
      }
      pieces.push([cur, wl.hi, 0, room.h]);
      for (const [s0, s1, y0, y1] of pieces) {
        if (s1 - s0 < 0.01) continue;
        // Skirting board: 2 cm proud of the wall's inner face.
        const [ba, bb] = wl.a === wl.at ? [wl.a, wl.b + 0.02] : [wl.a - 0.02, wl.b];
        if (wl.axis === 'x') {
          addBox(s0, s1, y0, y1, wl.a, wl.b, wallMat);
          if (y0 === 0) addBox(s0, s1, 0, 0.18, ba, bb, baseMat);
        } else {
          addBox(wl.a, wl.b, y0, y1, s0, s1, wallMat);
          if (y0 === 0) addBox(ba, bb, 0, 0.18, s0, s1, baseMat);
        }
      }
    }

    // Lighting: one warm fill per room; galleries get a second one so long walls are even.
    const fill = new THREE.PointLight(room.dark ? 0x9fb8ff : 0xfff1dc, room.dark ? 60 : 90, 0, 1.4);
    fill.position.set(cx, room.h - 0.6, cz);
    scene.add(fill);
    if (Math.max(w, d) > 22) {
      const along = w > d ? [[cx - w / 4, cz], [cx + w / 4, cz]] : [[cx, cz - d / 4], [cx, cz + d / 4]];
      fill.position.set(along[0][0], room.h - 0.6, along[0][1]);
      const f2 = fill.clone(); f2.position.set(along[1][0], room.h - 0.6, along[1][1]); scene.add(f2);
    }
  }

  // Brass trim around each doorway.
  for (const door of DOORS) {
    const t = 0.12;
    const mk = (sx, sy, sz, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), trim); m.position.set(x, y, z); scene.add(m); };
    const depth = WALL_T * 2 + 0.06;
    if (door.axis === 'x') {
      mk(t, door.h, depth, door.c - door.w / 2 + t / 2, door.h / 2, door.at);
      mk(t, door.h, depth, door.c + door.w / 2 - t / 2, door.h / 2, door.at);
      mk(door.w, t, depth, door.c, door.h - t / 2, door.at);
    } else {
      mk(depth, door.h, t, door.at, door.h / 2, door.c - door.w / 2 + t / 2);
      mk(depth, door.h, t, door.at, door.h / 2, door.c + door.w / 2 - t / 2);
      mk(depth, t, door.w, door.at, door.h - t / 2, door.c);
    }
  }

  scene.add(new THREE.HemisphereLight(0xf4f1ff, 0x30343d, 1.25));
  const key = new THREE.DirectionalLight(0xffffff, 0.9);
  key.position.set(8, 20, 6);
  if (quality === 'high') {
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 });
    key.shadow.bias = -0.0005;
  }
  scene.add(key);
  return { key };
}
