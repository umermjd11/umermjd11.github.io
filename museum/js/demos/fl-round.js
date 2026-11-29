// Demo 1 (lobby): one round of blockchain-coordinated federated learning, the
// idea behind DIN, FLchain, ST-BFL and DAO-FL. Data never leaves a node; only
// model updates travel, and a smart contract records and aggregates them.
import * as THREE from 'three';
import { Demo, Flyers, MAT, labelSprite, ease, clamp01 } from '../demo-kit.js';

const NODES = ['Hospital', 'Bank', 'Phone', 'Lab', 'Factory'];

export function createFLRound(scene, renderer, position) {
  return new Demo(scene, {
    id: 'demo-fl',
    renderer,
    position,
    radius: 3,
    title: 'One round of federated learning on a blockchain',
    summary: 'Five organisations train one shared model without pooling their data. Each trains on its own private data and sends only a model update; a smart contract verifies the updates, aggregates them, and records the round on-chain. This is the idea behind DIN (Decentralized Intelligence Network), FLchain, ST-BFL and DAO-FL.',
    papers: ['FLchain', 'ST-BFL', 'DAO-FL', 'FL-Incentivizer'],
    lectern: { offset: [3.0, 3.1], facing: -0.5 },
    view: [-1.2, 6.4],
    stages: [
      { label: 'Global model sent to every node', detail: 'The current global model is broadcast to the participating nodes.', dur: 2.6 },
      { label: 'Nodes train on their private data', detail: 'Each node trains locally. Its raw data never leaves the building.', dur: 3.2 },
      { label: 'Only model updates leave the nodes', detail: 'Nodes send model updates (weights or gradients), not data.', dur: 2.6 },
      { label: 'Smart contract verifies and aggregates', detail: 'An on-chain contract checks the updates, averages them and records the round in a new block.', dur: 2.8 },
      { label: 'Improved global model, next round', detail: 'The aggregated model becomes the new global model and the round repeats.', dur: 2.6 },
    ],

    build(d) {
      const g = d.group, y0 = d.deck;
      // Global model: a turning icosahedron with a wireframe shell.
      d.model = new THREE.Group();
      d.model.position.set(0, 2.5, 0);
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), MAT.teal);
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1),
        new THREE.MeshBasicMaterial({ color: 0x7ff5e6, wireframe: true, transparent: true, opacity: 0.45 }));
      d.model.add(core, shell);
      d.modelLabel = labelSprite('Global model · round 1', { scale: 1.1, w: 900 });
      d.modelLabel.position.set(0, 3.35, 0);
      g.add(d.model, d.modelLabel);

      // Aggregator smart contract: a gold octahedron with a ring, under the model.
      d.contract = new THREE.Group();
      d.contract.position.set(0, y0 + 0.75, 0);
      const oct = new THREE.Mesh(new THREE.OctahedronGeometry(0.32), MAT.gold);
      d.ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.025, 8, 64), MAT.gold);
      d.ring.rotation.x = Math.PI / 2;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.45, 16), MAT.steel);
      stand.position.y = -0.5;
      d.contract.add(oct, d.ring, stand);
      const cLabel = labelSprite('Smart contract', { scale: 0.75, color: '#d9b26f' });
      cLabel.position.set(0, y0 + 1.35, 0);
      g.add(d.contract, cLabel);

      // Client nodes around the ring.
      d.nodes = NODES.map((name, i) => {
        const a = -Math.PI / 2 + (i / NODES.length) * Math.PI * 2 + Math.PI / NODES.length;
        const n = new THREE.Group();
        n.position.set(Math.cos(a) * 2.2, y0, Math.sin(a) * 2.2);
        n.lookAt(0, y0, 0);
        const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.85, 0.42), MAT.navy);
        box.position.y = 0.43;
        const screenMat = new THREE.MeshStandardMaterial({ color: 0x0c1a2e, emissive: 0x19c3b1, emissiveIntensity: 0.15 });
        const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.22), screenMat);
        screen.position.set(0, 0.62, 0.215);
        // Private data: a stack of disks beside the node, which never moves.
        const data = new THREE.Group();
        for (let k = 0; k < 3; k++) {
          const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.07, 20),
            new THREE.MeshStandardMaterial({ color: 0x5b7fd6, emissive: 0x1a2f66, emissiveIntensity: 0.4 }));
          disk.position.y = 0.04 + k * 0.085; data.add(disk);
        }
        data.position.set(0.42, 0, 0.05);
        // Training progress bar.
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1, 0.06), MAT.teal);
        bar.position.set(-0.36, 0, 0.1); bar.scale.y = 0.01;
        const label = labelSprite(name, { scale: 0.62 });
        label.position.set(0, 1.12, 0);
        n.add(box, screen, data, bar, label);
        g.add(n);
        return { group: n, screenMat, bar, data, top: new THREE.Vector3(n.position.x, y0 + 0.9, n.position.z) };
      });

      // On-chain record: blocks behind the dais (north side), one added per round.
      d.chain = new THREE.Group();
      d.chain.position.set(0, y0, -2.55);
      d.blocks = [];
      d.addBlock = (lit) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), lit ? MAT.gold : MAT.steel);
        d.chain.add(b); d.blocks.push(b);
        if (d.blocks.length > 7) d.chain.remove(d.blocks.shift());
        d.blocks.forEach((blk, k) => blk.position.set((k - (d.blocks.length - 1) / 2) * 0.48, 0.25, 0));
        return b;
      };
      for (let k = 0; k < 4; k++) d.addBlock(false);
      const link = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.04, 0.04), MAT.steel);
      link.position.y = 0.25; d.chain.add(link);
      const chainLabel = labelSprite('Blockchain record', { scale: 0.62 });
      chainLabel.position.set(0, 0.75, 0); d.chain.add(chainLabel);
      g.add(d.chain);

      d.down = new Flyers(g, NODES.length, MAT.teal, 0.09);
      d.up = new Flyers(g, NODES.length, MAT.gold, 0.09);
      d.accuracy = 71;
    },

    onStage(d, s) {
      if (s === 0) d.modelLabel.set(`Global model · round ${d.round} · ${d.accuracy}%`);
      if (s === 3) d.newBlock = d.addBlock(true);
      if (s === 4) {
        d.accuracy = Math.min(96, d.accuracy + Math.max(1, Math.round((96 - d.accuracy) * 0.3)));
        d.modelLabel.set(`Global model · round ${d.round} · ${d.accuracy}%`);
      }
    },
    onReset(d) { d.accuracy = 71; },

    update(d, s, p, dt, time) {
      d.model.rotation.y += dt * 0.5;
      d.model.children[1].rotation.x += dt * 0.2;
      d.ring.rotation.z += dt * (s === 3 ? 6 : 0.6);
      const modelPos = d.model.position;
      const contractPos = d.contract.position;
      // stage 0: model -> nodes
      if (s === 0) d.down.update(d.nodes.map((n, i) => ({ from: modelPos, to: n.top, lift: 0.4, delay: i * 0.06 })), p);
      else d.down.hide();
      // stage 1: training
      d.nodes.forEach((n, i) => {
        const training = s === 1;
        const target = training ? 0.25 + 0.55 * ease(clamp01(p * 1.1 - i * 0.04)) : (s === 2 ? 0.8 : 0.01);
        n.bar.scale.y += (Math.max(0.01, target) - n.bar.scale.y) * Math.min(1, dt * 8);
        n.bar.position.y = n.bar.scale.y / 2 + 0.02;
        n.screenMat.emissiveIntensity = training ? 0.6 + 0.4 * Math.sin(time * 8 + i) : 0.15;
        n.data.rotation.y = training ? n.data.rotation.y + dt * 2 : n.data.rotation.y;
      });
      // stage 2: updates -> contract
      if (s === 2) d.up.update(d.nodes.map((n, i) => ({ from: n.top, to: contractPos, lift: 0.5, delay: i * 0.05 })), p);
      else d.up.hide();
      // stage 3: new block grows in
      if (s === 3 && d.newBlock) d.newBlock.scale.setScalar(0.2 + 0.8 * ease(p));
      if (s === 4 && d.newBlock) { d.newBlock.material = MAT.steel; }
      // stage 4: model pulses
      const pulse = s === 4 ? 1 + 0.25 * Math.sin(Math.PI * p) : 1;
      d.model.scale.setScalar(pulse);
    },
  });
}
