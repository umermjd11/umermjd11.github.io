// Boot: load the data, build the museum, wire the HUD, run the render loop.
import * as THREE from 'three';
import { ROOMS, roomById, roomAt, buildWorld } from './world.js';
import { hangAll, exhibits } from './exhibits.js';
import { Controls } from './controls.js';
import { Panels, buildCatalogue } from './panels.js';
import { createFLRound } from './demos/fl-round.js';
import { createDAOVote } from './demos/dao-vote.js';

const $ = (s) => document.querySelector(s);
const DATA = ['profile', 'publications', 'skills', 'certificates', 'portfolio', 'scholar'];
const HASH_ROOM = { home: 'lobby', lobby: 'lobby', publications: 'publications', research: 'research', din: 'research', skills: 'skills', certificates: 'skills', contact: 'contact' };

function setLoader(msg, pct) {
  $('#loader .msg').textContent = msg;
  if (pct !== undefined) $('#loader .bar span').style.width = `${pct}%`;
}

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch { return false; }
}

async function loadData() {
  const entries = await Promise.all(DATA.map(async (k) => {
    const r = await fetch(`data/${k}.json`);
    if (!r.ok) throw new Error(`data/${k}.json: ${r.status}`);
    return [k, await r.json()];
  }));
  return Object.fromEntries(entries);
}

async function main() {
  setLoader('Opening the doors…', 10);
  const data = await loadData();

  const chosen = new URLSearchParams(location.search).has('list');
  if (!hasWebGL() || chosen) {
    document.body.classList.add('standalone');
    $('#loader').hidden = true;
    const root = $('#catalogue');
    root.hidden = false;
    buildCatalogue(root.querySelector('.cat-body'), data, { standalone: true, chosen: chosen && hasWebGL() });
    return;
  }

  setLoader('Mixing the paint…', 30);
  await Promise.race([
    Promise.all(['700 60px "Playfair Display"', '400 30px Inter', '700 30px Inter'].map((f) => document.fonts.load(f))),
    new Promise((r) => setTimeout(r, 2500)),
  ]).catch(() => {});

  const touch = matchMedia('(pointer: coarse)').matches;
  const quality = localStorage.getItem('museum-quality') || (touch || innerWidth < 900 ? 'fast' : 'high');
  document.body.dataset.quality = quality;
  $('#quality').textContent = quality === 'high' ? 'Graphics: High' : 'Graphics: Fast';

  const renderer = new THREE.WebGLRenderer({ antialias: quality === 'high', powerPreference: 'high-performance' });
  renderer.setPixelRatio(quality === 'high' ? Math.min(devicePixelRatio, 2) : 1);
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = quality === 'high';
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  $('#stage').appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1222);
  const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.05, 120);

  setLoader('Building the galleries…', 50);
  buildWorld(scene, renderer, quality);
  setLoader('Hanging the works…', 70);
  hangAll(scene, renderer, data);
  setLoader('Starting the demonstrations…', 85);
  const demos = [
    createFLRound(scene, renderer, new THREE.Vector3(0, 0, 0)),
    createDAOVote(scene, renderer, new THREE.Vector3(20, 0, 0)),
  ];
  for (const d of demos) { d.exhibit.room = roomAt(d.position.x, d.position.z).id; exhibits.push(d.exhibit); }

  // Everything the pointer can hit: exhibits and floors. Rebuilt when works are added.
  let pickCache = [], pickCount = -1;
  const pickables = () => {
    if (pickCount !== exhibits.length) {
      pickCache = [];
      scene.traverse((o) => { if (o.isMesh && (o.userData.exhibit || o.userData.floor)) pickCache.push(o); });
      pickCount = exhibits.length;
    }
    return pickCache;
  };

  const panels = new Panels({
    onPaper: (prefix) => {
      const ex = exhibits.find((e) => e.kind === 'publication' && e.room === 'publications' && e.title.startsWith(prefix));
      if (ex) goTo(ex, { teleport: true });
    },
  });

  const tooltip = $('#tooltip'), prompt = $('#prompt');
  const controls = new Controls(camera, renderer.domElement, {
    pickables,
    onPick: (ex, { distance = 0, direct = false } = {}) => goTo(ex, { near: direct || distance < 4.2 }),
    onHover: (ex) => {
      tooltip.hidden = !ex;
      if (ex) tooltip.textContent = ex.title;
    },
    onFocus: (ex) => {
      prompt.hidden = !ex || panels.isOpen;
      if (ex) prompt.innerHTML = `<kbd>Enter</kbd> ${ex.title.length > 60 ? ex.title.slice(0, 58) + '…' : ex.title}`;
    },
  });
  renderer.domElement.addEventListener('pointermove', (e) => { tooltip.style.left = `${e.clientX + 14}px`; tooltip.style.top = `${e.clientY + 16}px`; });
  renderer.domElement.addEventListener('pointerleave', () => (tooltip.hidden = true));

  // Walk to a work (or jump there) and open its panel.
  function goTo(ex, { near = false, teleport = false } = {}) {
    const v = ex.view;
    if (!v) { panels.open(ex); return; }
    if (near) { controls.lookTarget = v.lookAt; panels.open(ex); return; }
    if (teleport) {
      controls.place(v.x, v.z, Math.atan2(-(v.lookAt.x - v.x), -(v.lookAt.z - v.z)));
      controls.lookTarget = v.lookAt;
      panels.open(ex);
      return;
    }
    panels.close();
    const ok = controls.walkTo(v.x, v.z, { lookAt: v.lookAt, arrive: () => panels.open(ex) });
    if (!ok) goTo(ex, { teleport: true });
  }

  function enterRoom(id) {
    const r = roomById(id);
    if (!r) return;
    panels.close();
    controls.place(r.spawn[0], r.spawn[1], r.spawn[2]);
  }

  // ---------------------------------------------------------------- HUD
  const roomList = $('#rooms');
  ROOMS.forEach((r, i) => {
    const b = document.createElement('button');
    b.textContent = r.name.replace(/^Gallery [IVX]+ · /, '');
    b.title = `${r.name} (${i + 1})`;
    b.dataset.room = r.id;
    b.addEventListener('click', () => { enterRoom(r.id); history.replaceState(null, '', `#${r.id === 'lobby' ? 'home' : r.id}`); });
    roomList.appendChild(b);
  });

  const catalogue = $('#catalogue');
  buildCatalogue(catalogue.querySelector('.cat-body'), data, {
    onPick: (id) => {
      const ex = exhibits.find((e) => e.id === id);
      catalogue.hidden = true;
      if (ex) goTo(ex, { teleport: true });
    },
  });
  const toggle = (el, force) => { el.hidden = force !== undefined ? !force : !el.hidden; controls.enabled = catalogue.hidden && $('#help').hidden; };
  $('#btn-catalogue').addEventListener('click', () => toggle(catalogue, true));
  $('#btn-help').addEventListener('click', () => toggle($('#help'), true));
  document.querySelectorAll('.overlay .close').forEach((b) => b.addEventListener('click', () => toggle(b.closest('.overlay'), false)));
  $('#quality').addEventListener('click', () => {
    localStorage.setItem('museum-quality', quality === 'high' ? 'fast' : 'high');
    location.reload();
  });

  addEventListener('keydown', (e) => {
    if (e.target.closest?.('input, textarea')) { if (e.key === 'Escape') toggle(catalogue, false); return; }
    const k = e.key.toLowerCase();
    if (k === 'escape') {
      if (!catalogue.hidden) toggle(catalogue, false);
      else if (!$('#help').hidden) toggle($('#help'), false);
      else panels.close();
    } else if (k === 'c') toggle(catalogue);
    else if (k === 'h' || k === '?') toggle($('#help'));
    else if (/^[1-5]$/.test(k)) enterRoom(ROOMS[Number(k) - 1].id);
    else if (k === ' ' && panels.current?.demo) { e.preventDefault(); panels.current.demo.toggle(); }
  });

  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  const start = HASH_ROOM[location.hash.slice(1)] || 'lobby';
  enterRoom(start);
  // ?at=x,z,yaw places the camera (handy for sharing a view and for screenshots).
  const at = new URLSearchParams(location.search).get('at');
  if (at) { const [x, z, yaw] = at.split(',').map(Number); controls.place(x, z, yaw || 0); }
  // ?open=<exhibit id> (e.g. pub-0, cert-3, demo-fl) opens straight onto that work: shareable links.
  const openId = new URLSearchParams(location.search).get('open');
  const openEx = openId && exhibits.find((e) => e.id === openId);
  if (openEx) goTo(openEx, { teleport: true });
  if (new URLSearchParams(location.search).has('nohelp')) localStorage.setItem('museum-visited', '1');

  if (touch) document.body.classList.add('touch');
  if (!localStorage.getItem('museum-visited')) { toggle($('#help'), true); localStorage.setItem('museum-visited', '1'); }

  // ---------------------------------------------------------------- loop
  const roomLabel = $('#room-name');
  let lastRoom = null;
  const clock = new THREE.Clock();
  renderer.compile(scene, camera);
  setLoader('Welcome', 100);
  setTimeout(() => $('#loader').classList.add('done'), 150);
  setTimeout(() => ($('#loader').hidden = true), 900);

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    controls.update(dt);
    for (const d of demos) {
      // Demos off in other rooms keep their place but skip the work.
      const here = roomAt(camera.position.x, camera.position.z);
      if (here && here.id === d.exhibit.room) d.tick(dt);
    }
    const r = roomAt(camera.position.x, camera.position.z);
    if (r && r !== lastRoom) {
      lastRoom = r;
      roomLabel.textContent = r.name;
      roomList.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.room === r.id));
    }
    renderer.render(scene, camera);
  });
}

main().catch((err) => {
  console.error(err);
  setLoader(`Something went wrong: ${err.message}. Try the classic site.`);
  $('#loader').classList.add('error');
});
