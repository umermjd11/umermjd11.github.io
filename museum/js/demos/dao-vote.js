// Demo 2 (Gallery II): a DAO decides to reward a federated-learning contributor,
// echoing DAO-FL (DAO-governed verification) and FL-Incentivizer (FL-Tokens and FL-NFTs).
import * as THREE from 'three';
import { Demo, Flyers, MAT, labelSprite, ease } from '../demo-kit.js';
import { canvas, toTexture, wrap, SANS, SERIF, PALETTE } from '../art.js';

const VOTES = [1, 1, 0, 1, 1, 0, 1]; // 1 = yes; 5 yes, 2 no

function boardPainter(renderer) {
  const [c, ctx] = canvas(1024, 600);
  const tex = toTexture(c, renderer);
  const paint = ({ head, title, lines = [], color = PALETTE.teal }) => {
    ctx.fillStyle = PALETTE.navy; ctx.fillRect(0, 0, 1024, 600);
    ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.strokeRect(12, 12, 1000, 576);
    ctx.fillStyle = color; ctx.font = `700 34px ${SANS}`; ctx.fillText(head, 50, 80);
    ctx.fillStyle = '#fff'; ctx.font = `700 54px ${SERIF}`;
    let y = 160;
    for (const l of wrap(ctx, title, 920).slice(0, 3)) { ctx.fillText(l, 50, y); y += 64; }
    ctx.font = `500 36px ${SANS}`; ctx.fillStyle = 'rgba(255,255,255,.8)';
    for (const l of lines) { y += 12; ctx.fillText(l, 50, y + 30); y += 46; }
    tex.needsUpdate = true;
  };
  return { tex, paint };
}

export function createDAOVote(scene, renderer, position) {
  return new Demo(scene, {
    id: 'demo-dao',
    renderer,
    position,
    radius: 3,
    title: 'A DAO rewards a federated-learning contributor',
    summary: 'Token holders of a DAO vote on a proposal to reward a node that contributed a good model update. The smart contract counts the votes, checks quorum, pays the contributor from the treasury in FL-Tokens and mints an FL-NFT as proof of the contribution. The research behind it: DAO-FL (DAO-governed input and output verification for federated learning) and FL-Incentivizer (FL-Tokens and FL-NFTs for model training and trading).',
    papers: ['DAO-FL', 'FL-Incentivizer'],
    lectern: { offset: [-3.1, 3.0], facing: -2.2 },
    view: [-6.4, -1.4],
    stages: [
      { label: 'A proposal is submitted on-chain', detail: 'Proposal: reward Node 3 for a verified model update.', dur: 2.8 },
      { label: 'Token holders vote', detail: 'Each holder casts a vote weighted by their governance tokens.', dur: 3.6 },
      { label: 'The contract checks quorum', detail: 'The smart contract tallies the votes and checks quorum and majority. No one can override it.', dur: 2.6 },
      { label: 'Treasury pays the contributor', detail: 'The contract releases FL-Tokens from the DAO treasury to the contributor.', dur: 2.6 },
      { label: 'An FL-NFT records the contribution', detail: 'An NFT is minted as a permanent, tradable record of the contribution.', dur: 2.8 },
    ],

    build(d) {
      const g = d.group, y0 = d.deck;
      // Proposal board on a frame, facing the entrance (west).
      d.board = boardPainter(renderer);
      const boardG = new THREE.Group();
      boardG.position.set(0.9, 0, 0); boardG.rotation.y = -Math.PI / 2;
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.11), new THREE.MeshBasicMaterial({ map: d.board.tex, toneMapped: false }));
      screen.position.y = 2.55;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 0.06), MAT.navy);
      frame.position.set(0, 2.55, -0.04);
      const legs = [-0.85, 0.85].map((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.0, 0.06), MAT.steel); l.position.set(x, 1.0 + y0 / 2, -0.06); return l; });
      boardG.add(screen, frame, ...legs);
      g.add(boardG);

      // Contract in the middle.
      d.contract = new THREE.Group(); d.contract.position.set(0, y0 + 0.55, 0);
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), MAT.gold);
      d.cRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 8, 64), MAT.gold);
      d.contract.add(cube, d.cRing);
      const cl = labelSprite('DAO contract', { scale: 0.7, color: '#d9b26f' }); cl.position.set(0, y0 + 1.25, 0);
      g.add(d.contract, cl);

      // Yes / No ballot boxes.
      const bin = (mat, z, text) => {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.4, 24), mat);
        b.position.set(-0.6, y0 + 0.2, z); g.add(b);
        const l = labelSprite(text, { scale: 0.55 }); l.position.set(-0.6, y0 + 0.62, z); g.add(l);
        return { mesh: b, label: l, top: new THREE.Vector3(-0.6, y0 + 0.42, z) };
      };
      d.yes = bin(MAT.teal, -0.75, 'Yes 0');
      d.no = bin(MAT.red, 0.75, 'No 0');

      // Token holders on an arc around the east side.
      d.holders = VOTES.map((v, i) => {
        const a = -Math.PI * 0.62 + (i / (VOTES.length - 1)) * Math.PI * 1.24; // east-facing arc
        const h = new THREE.Group();
        h.position.set(Math.cos(a) * 2.3, y0, Math.sin(a) * 2.3);
        const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.36, 4, 12), MAT.white);
        body.position.y = 0.32;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), MAT.white);
        head.position.y = 0.7;
        const token = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.025, 20), MAT.gold);
        token.rotation.x = Math.PI / 2; token.position.set(0, 0.45, 0.16);
        h.add(body, head, token); h.lookAt(0, y0, 0);
        g.add(h);
        return { group: h, vote: v, from: new THREE.Vector3(h.position.x, y0 + 0.6, h.position.z) };
      });

      // Treasury chest and the contributor node.
      const chest = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.38, 0.42), new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.6 }));
      chest.position.set(-1.7, y0 + 0.19, -1.7); g.add(chest);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.44), MAT.gold); lid.position.set(-1.7, y0 + 0.41, -1.7); g.add(lid);
      const tl = labelSprite('Treasury', { scale: 0.55 }); tl.position.set(-1.7, y0 + 0.8, -1.7); g.add(tl);
      d.treasury = new THREE.Vector3(-1.7, y0 + 0.45, -1.7);

      const node = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.75, 0.4), MAT.navy);
      node.position.set(-1.7, y0 + 0.38, 1.7); g.add(node);
      d.nodeScreen = new THREE.MeshStandardMaterial({ color: 0x0c1a2e, emissive: 0x19c3b1, emissiveIntensity: 0.3 });
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.2), d.nodeScreen);
      scr.position.set(-1.7 - 0.226, y0 + 0.55, 1.7); scr.rotation.y = -Math.PI / 2; g.add(scr);
      const nl = labelSprite('Node 3 (FL contributor)', { scale: 0.62, w: 640 }); nl.position.set(-1.7, y0 + 1.05, 1.7); g.add(nl);
      d.contributor = new THREE.Vector3(-1.7, y0 + 0.8, 1.7);

      // The FL-NFT card that is minted at the end.
      const [nc, nctx] = canvas(512, 640);
      const grd = nctx.createLinearGradient(0, 0, 512, 640); grd.addColorStop(0, '#19c3b1'); grd.addColorStop(1, '#3d2c8a');
      nctx.fillStyle = grd; nctx.fillRect(0, 0, 512, 640);
      nctx.fillStyle = '#fff'; nctx.font = `800 64px ${SERIF}`; nctx.textAlign = 'center';
      nctx.fillText('FL-NFT', 256, 120);
      nctx.font = `600 34px ${SANS}`; nctx.fillText('Model update · Node 3', 256, 520); nctx.fillText('Verified by DAO', 256, 570);
      nctx.strokeStyle = 'rgba(255,255,255,.8)'; nctx.lineWidth = 6;
      for (let k = 0; k < 6; k++) { nctx.beginPath(); nctx.arc(256, 320, 40 + k * 22, 0, Math.PI * 2); nctx.stroke(); }
      d.nft = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.6), new THREE.MeshBasicMaterial({ map: toTexture(nc, renderer), side: THREE.DoubleSide, toneMapped: false }));
      d.nft.position.copy(d.contributor); d.nft.visible = false; g.add(d.nft);

      d.votes = new Flyers(g, VOTES.length, MAT.gold, 0.07);
      d.coins = new Flyers(g, 6, MAT.gold, 0.06);
    },

    onStage(d, s) {
      const yes = VOTES.filter(Boolean).length, no = VOTES.length - yes;
      if (s === 0) {
        d.yes.label.set('Yes 0'); d.no.label.set('No 0'); d.nft.visible = false;
        d.board.paint({ head: 'PROPOSAL #12 · OPEN', title: 'Reward Node 3 for a verified model update', lines: ['Payout: 500 FL-Tokens + 1 FL-NFT', 'Quorum: 4 of 7 holders'] });
      }
      if (s === 2) {
        d.yes.label.set(`Yes ${yes}`); d.no.label.set(`No ${no}`);
        d.board.paint({ head: 'PROPOSAL #12 · COUNTING', title: 'Contract checks quorum and majority', lines: [`Votes cast: ${VOTES.length} of 7`, `Yes ${yes} · No ${no}`] });
      }
      if (s === 3) d.board.paint({ head: 'PROPOSAL #12 · PASSED', title: 'Executing: paying Node 3 from the treasury', lines: ['Quorum met, majority yes', 'Transfer: 500 FL-Tokens'], color: PALETTE.gold });
      if (s === 4) d.board.paint({ head: 'PROPOSAL #12 · EXECUTED', title: 'FL-NFT minted to Node 3', lines: ['A permanent, tradable record', 'of the model contribution'], color: PALETTE.gold });
    },

    update(d, s, p, dt, time) {
      d.cRing.rotation.x += dt * (s === 2 ? 5 : 0.5);
      d.cRing.rotation.y += dt * 0.3;
      d.contract.position.y = d.deck + 0.55 + Math.sin(time * 1.5) * 0.04;
      if (s === 1) {
        let yes = 0, no = 0;
        d.votes.update(d.holders.map((h, i) => ({ from: h.from, to: h.vote ? d.yes.top : d.no.top, lift: 0.7, delay: i * 0.08 })), p);
        d.holders.forEach((h, i) => { if (p > i * 0.08 + 0.12) h.vote ? yes++ : no++; });
        const label = `Yes ${yes}`; if (d.yes.label._t !== label) { d.yes.label.set(label); d.yes.label._t = label; }
        const nlab = `No ${no}`; if (d.no.label._t !== nlab) { d.no.label.set(nlab); d.no.label._t = nlab; }
      } else d.votes.hide();
      if (s === 3) d.coins.update(Array.from({ length: 6 }, (_, i) => ({ from: d.treasury, to: d.contributor, lift: 0.9, delay: i * 0.1 })), p);
      else d.coins.hide();
      d.nodeScreen.emissiveIntensity = s >= 3 ? 0.6 + 0.3 * Math.sin(time * 6) : 0.3;
      if (s === 4) {
        d.nft.visible = true;
        d.nft.position.set(d.contributor.x, d.contributor.y + 0.25 + 0.9 * ease(Math.min(1, p * 1.4)), d.contributor.z);
        d.nft.rotation.y = time * 1.6;
      } else if (s !== 4) d.nft.visible = false;
      d.holders.forEach((h, i) => { h.group.position.y = d.deck + (s === 1 ? Math.abs(Math.sin(time * 5 + i)) * 0.05 : 0); });
    },
  });
}
