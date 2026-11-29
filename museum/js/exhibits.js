// Hangs everything from data/*.json in the rooms. Each clickable thing carries
// userData.exhibit = { id, kind, title, data, view } so controls.js can raycast it
// and panels.js can describe it.
import * as THREE from 'three';
import { ROOMS, DOORS, WALL_T, roomById, wallFrame, onWall, slots, addObstacle } from './world.js';
import { toTexture, paintPublication, paintCertificate, paintSkills, paintWallText, paintSign, paintLink, paintStats } from './art.js';

const FRAME_MAT = {
  dark: new THREE.MeshStandardMaterial({ color: 0x1b1f27, roughness: 0.45, metalness: 0.3 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xb8925a, roughness: 0.35, metalness: 0.7 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x5a3c22, roughness: 0.6 }),
};

export const exhibits = []; // every exhibit record, in hanging order

function register(group, exhibit) {
  exhibits.push(exhibit);
  exhibit.object = group;
  group.traverse((o) => { if (o.isMesh) o.userData.exhibit = exhibit; });
  return exhibit;
}

// A framed picture whose face shows canvas `c`. Returns a group centred on the face.
function framed(c, renderer, w, h, { frame = FRAME_MAT.dark, border = 0.05, depth = 0.05 } = {}) {
  const g = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: c.isTexture ? c : toTexture(c, renderer), toneMapped: false }));
  face.position.z = depth + 0.002;
  const box = new THREE.Mesh(new THREE.BoxGeometry(w + border * 2, h + border * 2, depth), frame);
  box.position.z = depth / 2;
  box.castShadow = true;
  g.add(box, face);
  return g;
}

// Text painted on the wall: an unlit transparent plane, so it reads like paint.
function wallText(c, renderer, w) {
  const h = w * c.height / c.width;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: toTexture(c, renderer), transparent: true, toneMapped: false, depthWrite: false }));
  return m;
}

function viewFor(frame, s, y, dist = 2.8) {
  const p = frame.origin.clone().addScaledVector(frame.dir, s);
  const v = p.clone().addScaledVector(frame.normal, dist);
  return { x: v.x, z: v.z, lookAt: new THREE.Vector3(p.x, y, p.z) };
}

function hang(scene, room, side, s, y, obj, exhibit, dist) {
  const f = wallFrame(room, side);
  onWall(obj, f, s, y);
  scene.add(obj);
  if (exhibit) {
    exhibit.room = room.id;
    exhibit.view = viewFor(f, s, y, dist);
    register(obj, exhibit);
  }
  return obj;
}

// Door gap on a wall, in that wall's own s coordinates (for picking free space).
function doorGap(room, side) {
  const f = wallFrame(room, side);
  for (const d of DOORS) {
    const onThis = (side === 'n' && d.axis === 'x' && d.at === room.z0) || (side === 's' && d.axis === 'x' && d.at === room.z1)
      || (side === 'w' && d.axis === 'z' && d.at === room.x0) || (side === 'e' && d.axis === 'z' && d.at === room.x1);
    if (!onThis) continue;
    const c = side === 'n' ? d.c - room.x0 : side === 's' ? room.x1 - d.c : side === 'w' ? room.z1 - d.c : d.c - room.z0;
    return { c, w: d.w, door: d, length: f.length };
  }
  return null;
}

// Centres of the two wall stretches either side of a door.
function besideDoor(room, side) {
  const g = doorGap(room, side);
  const left = (g.c - g.w / 2) / 2;
  const right = (g.c + g.w / 2 + g.length) / 2;
  const width = g.c - g.w / 2;
  return { left, right, width };
}

export function hangAll(scene, renderer, data) {
  const { profile, publications, skills, certificates, scholar } = data;
  const lobby = roomById('lobby'), pubs = roomById('publications'), research = roomById('research');
  const skillRoom = roomById('skills'), contact = roomById('contact');

  // ------------------------------------------------------------ door signs
  const SIGN = { publications: ['Publications', 'Gallery I'], research: ['DIN & Web3 Research', 'Gallery II'],
    skills: ['Skills & Certificates', 'Gallery III'], contact: ['Contact', ''] };
  for (const d of DOORS) {
    const [label, sub] = SIGN[d.to];
    for (const lobbySide of [true, false]) {
      const c = lobbySide ? paintSign(label, sub) : paintSign('Lobby', 'Back to the');
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.6), new THREE.MeshBasicMaterial({ map: toTexture(c, renderer), toneMapped: false }));
      const off = WALL_T + 0.02;
      // which side of the wall line is the lobby on?
      const lobbyDir = d.axis === 'x' ? Math.sign((lobby.z0 + lobby.z1) / 2 - d.at) : Math.sign((lobby.x0 + lobby.x1) / 2 - d.at);
      const dir = lobbySide ? lobbyDir : -lobbyDir;
      if (d.axis === 'x') { m.position.set(d.c, d.h + 0.55, d.at + dir * off); m.rotation.y = dir > 0 ? 0 : Math.PI; }
      else { m.position.set(d.at + dir * off, d.h + 0.55, d.c); m.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
      scene.add(m);
    }
  }

  // ------------------------------------------------------------ lobby
  const nPubs = publications.length;
  const nJournal = publications.filter((p) => p.category === 'journal').length;
  const nCourses = certificates.reduce((a, c) => a + c.courses.length, 0);
  {
    const b = besideDoor(lobby, 'n');
    hang(scene, lobby, 'n', b.left, 3.2, wallText(paintStats([
      { value: String(nPubs), label: 'Papers', sub: `${nJournal} international journals` },
      { value: scholar.citations || '900+', label: 'Citations', sub: 'Google Scholar' },
      { value: String(certificates.length), label: 'Programmes', sub: `${nCourses} courses` },
    ]), renderer, 6.6));
    hang(scene, lobby, 'n', b.right, 3.2, wallText(paintWallText({ dark: true, kicker: 'Research interests', title: 'Private, decentralised, trustworthy AI',
      body: ['Federated learning · Blockchain and smart contracts · DAOs · Privacy-preserving computation · LLM engineering (fine-tuning, RAG, agents)'], titleSize: 84 }), renderer, 6.2));
  }
  {
    const b = besideDoor(lobby, 'e'); // origin is the north end; left = north stretch
    // Portrait (loaded async; frame appears when the image arrives).
    if (profile.avatar) {
      new THREE.TextureLoader().load(profile.avatar, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        const h = 2.6, w = h * tex.image.width / tex.image.height;
        const g = framed(tex, renderer, w, h, { frame: FRAME_MAT.gold, border: 0.08, depth: 0.06 });
        hang(scene, lobby, 'e', b.left, 2.6, g, { id: 'portrait', kind: 'portrait', title: profile.name, data: profile });
      });
    }
    hang(scene, lobby, 'e', b.right, 3.1, wallText(paintWallText({ dark: true, kicker: profile.location, title: profile.name,
      body: [profile.title, profile.roles.join(' · ')], titleSize: 110, bodySize: 40 }), renderer, 6.2));
  }
  {
    const b = besideDoor(lobby, 'w');
    const bio = profile.bio || [];
    const t1 = wallText(paintWallText({ dark: true, kicker: 'About', title: 'Engineer and researcher', body: [bio[0]], titleSize: 80, bodySize: 36 }), renderer, 6.2);
    hang(scene, lobby, 'w', b.left, 3.1, t1, { id: 'bio', kind: 'text', title: 'About Umer Majeed', data: { body: bio } });
    const t2 = wallText(paintWallText({ dark: true, kicker: 'Now', title: 'Building DIN', body: [bio[2] || ''], titleSize: 80, bodySize: 36 }), renderer, 6.2);
    hang(scene, lobby, 'w', b.right, 3.1, t2, { id: 'bio-din', kind: 'text', title: 'Decentralized Intelligence Network', data: { body: [bio[2] || ''] } });
  }
  {
    const b = besideDoor(lobby, 's');
    hang(scene, lobby, 's', b.left, 3.2, wallText(paintWallText({ dark: true, kicker: 'Welcome', title: 'The Portfolio Museum',
      body: ['Walk through the galleries to see the research, the skills and the certificates. Click any work to read about it.'], titleSize: 84 }), renderer, 6.2));
    hang(scene, lobby, 's', b.right, 3.2, wallText(paintWallText({ dark: true, kicker: 'How to visit', title: 'Controls',
      body: ['W A S D or arrow keys to walk · drag to look · click the floor to walk there · click a work or press Enter to read it · C for the catalogue · H for help'], titleSize: 84 }), renderer, 6.2));
  }

  // ------------------------------------------------------------ Gallery I: publications
  {
    const W = 1.15, H = W * 1448 / 1024, Y = 1.85;
    const poster = (p, i) => ({ id: `pub-${i}`, kind: 'publication', title: p.title, data: p });
    const intl = publications.map((p, i) => [p, i]).filter(([p]) => p.category === 'journal' || p.category === 'conference');
    const korean = publications.map((p, i) => [p, i]).filter(([p]) => !(p.category === 'journal' || p.category === 'conference'));
    const fN = wallFrame(pubs, 'n');
    slots(intl.length, 1, fN.length - 1).forEach((s, k) => {
      const [p, i] = intl[k];
      hang(scene, pubs, 'n', s, Y, framed(paintPublication(p), renderer, W, H), poster(p, i));
    });
    const half = Math.ceil(korean.length / 2);
    const fW = wallFrame(pubs, 'w');
    slots(half, 1.5, fW.length - 1.5).forEach((s, k) => {
      const [p, i] = korean[k];
      hang(scene, pubs, 'w', s, Y, framed(paintPublication(p), renderer, W, H), poster(p, i));
    });
    slots(korean.length - half, 1.5, fW.length - 1.5).forEach((s, k) => {
      const [p, i] = korean[half + k];
      hang(scene, pubs, 'e', s, Y, framed(paintPublication(p), renderer, W, H), poster(p, i));
    });
    const b = besideDoor(pubs, 's');
    hang(scene, pubs, 's', b.left, 2.9, wallText(paintWallText({ kicker: 'Gallery I', title: 'Publications',
      body: [`${nPubs} papers on federated learning, blockchain, DAOs and networks. International journals and conferences hang on the far wall; Korean venues line the side walls.`] }), renderer, 6.4));
    hang(scene, pubs, 's', b.right, 2.9, wallText(paintWallText({ kicker: 'Reading the posters', title: 'Colour = venue',
      body: ['Navy: international journal · Teal: international conference · Violet: Korean journal · Slate: Korean conference. A gold FIRST AUTHOR tag marks Umer\'s lead papers. Click a poster for links to the paper, PDF and code.'] }), renderer, 6.4));
  }

  // ------------------------------------------------------------ Gallery II: research
  {
    const find = (prefix) => publications.findIndex((p) => p.title.startsWith(prefix));
    const key = [['n', 7, 'DAO-FL'], ['n', 13, 'FL-Incentivizer'], ['s', 7, 'ST-BFL'], ['s', 13, 'FLchain']];
    const W = 1.4, H = W * 1448 / 1024;
    for (const [side, s, prefix] of key) {
      const i = find(prefix);
      if (i < 0) continue;
      const p = publications[i];
      hang(scene, research, side, s, 2.0, framed(paintPublication(p), renderer, W, H, { frame: FRAME_MAT.gold, border: 0.06 }),
        { id: `key-${i}`, kind: 'publication', title: p.title, data: p, ref: `pub-${i}` });
    }
    const fE = wallFrame(research, 'e');
    hang(scene, research, 'e', fE.length / 2, 3.0, wallText(paintWallText({ kicker: 'Leading the protocol', title: 'Decentralized Intelligence Network (DIN)',
      body: ['A blockchain-coordinated federated learning protocol. Organisations train shared AI models without handing over their data: smart contracts coordinate the rounds, verify contributions and reward the people who improve the model.',
        'The two demonstrations in this museum show the core ideas: one round of federated learning on a blockchain (lobby), and a DAO rewarding a contributor (this room).'], w: 1800, h: 1100, titleSize: 84 }), renderer, 7.4));
    const b = besideDoor(research, 'w');
    hang(scene, research, 'w', b.left, 2.9, wallText(paintWallText({ kicker: 'Gallery II', title: 'DIN & Web3 Research',
      body: ['Federated learning, blockchains and DAOs: how many parties can build AI together and trust the result.'] }), renderer, 5.6));
    hang(scene, research, 'w', b.right, 2.9, wallText(paintWallText({ kicker: 'A note on the models', title: 'Conceptual simulations',
      body: ['The animated models illustrate how the methods work. They are not measured results. Click one to pause, replay or step through it.'] }), renderer, 5.6));
  }

  // ------------------------------------------------------------ Gallery III: skills & certificates
  {
    const W = 1.6, H = W * 880 / 1200, Y = 1.8;
    const cert = (c, i) => ({ id: `cert-${i}`, kind: 'certificate', title: c.title, data: c });
    const half = Math.ceil(certificates.length / 2);
    const fN = wallFrame(skillRoom, 'n');
    slots(half, 0.8, fN.length - 0.8).forEach((s, k) =>
      hang(scene, skillRoom, 'n', s, Y, framed(paintCertificate(certificates[k]), renderer, W, H, { frame: FRAME_MAT.wood }), cert(certificates[k], k)));
    slots(certificates.length - half, 0.8, fN.length - 0.8).forEach((s, k) =>
      hang(scene, skillRoom, 's', s, Y, framed(paintCertificate(certificates[half + k]), renderer, W, H, { frame: FRAME_MAT.wood }), cert(certificates[half + k], half + k)));

    const SW = 1.7, SH = SW * 1280 / 1024;
    const groupEx = (g, i) => ({ id: `skills-${i}`, kind: 'skills', title: g.group, data: g });
    const onWallGroups = skills.slice(0, 4);
    const fW = wallFrame(skillRoom, 'w');
    slots(onWallGroups.length, 1, fW.length - 1).forEach((s, k) =>
      hang(scene, skillRoom, 'w', s, 2.0, framed(paintSkills(onWallGroups[k]), renderer, SW, SH), groupEx(onWallGroups[k], k)));
    // Free-standing double-sided boards for the remaining groups.
    const rest = skills.slice(4);
    const standX = -23;
    [-4.5, 4.5].forEach((z, k) => {
      const pair = rest.slice(k * 2, k * 2 + 2);
      if (!pair.length) return;
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.0, SW + 0.3), FRAME_MAT.dark);
      stand.position.set(standX, 1.5, z); scene.add(stand);
      addObstacle({ x0: standX - 0.1, x1: standX + 0.1, z0: z - SW / 2 - 0.2, z1: z + SW / 2 + 0.2 });
      pair.forEach((g, j) => {
        const facing = j === 0 ? 1 : -1; // +1 faces east (towards the door)
        const fr = framed(paintSkills(g), renderer, SW, SH);
        fr.position.set(standX + facing * 0.06, 2.0, z);
        fr.rotation.y = facing > 0 ? Math.PI / 2 : -Math.PI / 2;
        scene.add(fr);
        const ex = groupEx(g, 4 + k * 2 + j);
        ex.room = 'skills';
        ex.view = { x: standX + facing * 2.4, z, lookAt: new THREE.Vector3(standX, 2.0, z) };
        register(fr, ex);
      });
    });
    const b = besideDoor(skillRoom, 'e');
    hang(scene, skillRoom, 'e', b.left, 2.9, wallText(paintWallText({ kicker: 'Gallery III', title: 'Skills & Certificates',
      body: [`${skills.reduce((a, g) => a + g.skills.length, 0)} tools and languages across ${skills.length} areas, and ${certificates.length} programmes (${nCourses} courses) in AI, blockchain and data science.`] }), renderer, 6.2));
    hang(scene, skillRoom, 'e', b.right, 2.9, wallText(paintWallText({ kicker: 'Always learning', title: 'Latest: generative AI',
      body: ['IBM Generative AI Engineering and IBM AI Engineering Professional Certificates (2026): transformers, fine-tuning (LoRA, RLHF, DPO), RAG and agents.'] }), renderer, 6.2));
  }

  // ------------------------------------------------------------ Contact
  {
    const L = profile.links || {};
    const plaque = (key, icon, label, detail, color) => L[key] && { key, icon, label, detail, url: L[key], color };
    const south = [
      plaque('email', '@', 'Email', (L.email || '').replace('mailto:', ''), '#19c3b1'),
      plaque('linkedin', 'in', 'LinkedIn', 'linkedin.com/in/umermjd11', '#0a66c2'),
      plaque('scholar', 'GS', 'Google Scholar', 'Citations and papers', '#4285f4'),
      plaque('orcid', 'iD', 'ORCID', (L.orcid || '').replace('https://', ''), '#a6ce39'),
      plaque('researchgate', 'RG', 'ResearchGate', 'Profile and full texts', '#00ccbb'),
    ].filter(Boolean);
    const east = [
      plaque('githubPersonal', 'GH', 'GitHub', 'github.com/umermjd11', '#333a45'),
      plaque('github', 'GH', 'GitHub (research)', 'github.com/umermajeedkhu', '#333a45'),
      plaque('twitter', 'X', 'X', 'x.com/umermjd11', '#111111'),
    ].filter(Boolean);
    const west = [
      plaque('cv', 'CV', 'CV and resumes', 'Download the PDFs', '#d9b26f'),
      plaque('classic', '↩', 'Classic site', 'umermjd11.github.io', '#d9b26f'),
    ].filter(Boolean);
    const PW = 1.5, PH = PW * 560 / 900;
    const put = (side, list) => {
      const f = wallFrame(contact, side);
      slots(list.length, 1, f.length - 1).forEach((s, k) => {
        const p = list[k];
        hang(scene, contact, side, s, 1.7, framed(paintLink(p), renderer, PW, PH, { frame: FRAME_MAT.gold, border: 0.04 }),
          { id: `link-${p.key}`, kind: 'link', title: p.label, data: p }, 2.0);
      });
    };
    put('s', south); put('e', east); put('w', west);
    const fS = wallFrame(contact, 's');
    hang(scene, contact, 's', fS.length / 2, 3.45, wallText(paintWallText({ dark: true, align: 'center', kicker: 'Contact', title: 'Get in touch', body: [], w: 1600, h: 420, titleSize: 96 }), renderer, 4.4));

    // Information desk.
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.0, 0.9), FRAME_MAT.wood);
    desk.position.set(0, 0.5, 16.4); scene.add(desk);
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.06, 1.0), FRAME_MAT.gold);
    top.position.set(0, 1.03, 16.4); scene.add(top);
    addObstacle({ x0: -1.35, x1: 1.35, z0: 15.9, z1: 16.9 });
    const deskSign = wallText(paintWallText({ dark: true, align: 'center', kicker: 'Information desk', title: profile.location || 'Islamabad, Pakistan', body: [], w: 1400, h: 380, titleSize: 76 }), renderer, 2.4);
    deskSign.position.set(0, 0.6, 15.94); deskSign.rotation.y = Math.PI; scene.add(deskSign);
  }
}
