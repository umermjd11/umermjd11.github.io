// Canvas painters: every poster, certificate, sign and plaque in the museum is
// drawn here onto a canvas and used as a texture, so text is always crisp and
// nothing has to be downloaded.
import * as THREE from 'three';

export const PALETTE = {
  navy: '#101c33', navy2: '#16264a', teal: '#19c3b1', tealDeep: '#0d6e68',
  gold: '#d9b26f', cream: '#f4efe6', ink: '#1b2433', muted: '#6b7588', white: '#ffffff',
};

export const SERIF = '"Playfair Display", Georgia, serif';
export const SANS = 'Inter, "Segoe UI", system-ui, sans-serif';

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

export function toTexture(c, renderer) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

export function wrap(ctx, text, maxW) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// Draws wrapped text; returns the y after the last line. Adds an ellipsis past maxLines.
export function text(ctx, str, x, y, maxW, lh, maxLines = 99) {
  let lines = wrap(ctx, str, maxW);
  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines);
    let last = lines[maxLines - 1];
    while (ctx.measureText(last + '…').width > maxW && last.length) last = last.slice(0, -1);
    lines[maxLines - 1] = last + '…';
  }
  for (const l of lines) { ctx.fillText(l, x, y); y += lh; }
  return y;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Chips that flow left to right and wrap; returns the y below the last row.
function chips(ctx, labels, x, y, maxW, { size = 26, fg = '#fff', bg = 'rgba(255,255,255,.14)', gap = 12, maxRows = 99 } = {}) {
  ctx.font = `600 ${size}px ${SANS}`;
  const h = size * 1.75;
  let cx = x, row = 0;
  for (const label of labels) {
    const w = ctx.measureText(label).width + size * 1.1;
    if (cx + w > x + maxW && cx > x) { cx = x; y += h + gap; row++; }
    if (row >= maxRows) break;
    ctx.fillStyle = bg; roundRect(ctx, cx, y, w, h, h / 2); ctx.fill();
    ctx.fillStyle = fg; ctx.textBaseline = 'middle';
    ctx.fillText(label, cx + size * 0.55, y + h / 2 + 1);
    ctx.textBaseline = 'alphabetic';
    cx += w + gap;
  }
  return y + h;
}

// Small seeded RNG so each poster's pattern is stable between visits.
function rng(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}

// A network of nodes and links: the motif for decentralised/federated work.
function network(ctx, seed, x, y, w, h, color) {
  const r = rng(seed);
  const n = 14 + Math.floor(r() * 8);
  const pts = Array.from({ length: n }, () => [x + r() * w, y + r() * h]);
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.globalAlpha = 0.35;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d < w * 0.28) { ctx.beginPath(); ctx.moveTo(...pts[i]); ctx.lineTo(...pts[j]); ctx.stroke(); }
    }
  }
  ctx.globalAlpha = 1;
  for (const [px, py] of pts) {
    const rad = 5 + r() * 9;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(px, py, rad * 0.4, 0, Math.PI * 2); ctx.fill();
  }
}

const CATEGORY = {
  journal: { label: 'INTERNATIONAL JOURNAL', bg: ['#0f1d3a', '#1d3566'], accent: PALETTE.gold },
  conference: { label: 'INTERNATIONAL CONFERENCE', bg: ['#0b3a42', '#11616a'], accent: PALETTE.teal },
  korean_journal: { label: 'KOREAN JOURNAL', bg: ['#2b2148', '#47367a'], accent: '#c9a7ff' },
  korean_conference: { label: 'KOREAN CONFERENCE', bg: ['#1f2a33', '#34495a'], accent: '#8fd3ff' },
};
export const categoryInfo = (c) => CATEGORY[c] || CATEGORY.korean_conference;

export function paintPublication(p) {
  const W = 1024, H = 1448;
  const [c, ctx] = canvas(W, H);
  const cat = categoryInfo(p.category);
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, cat.bg[0]); g.addColorStop(1, cat.bg[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  network(ctx, p.title, 60, 520, W - 120, 380, cat.accent);

  ctx.fillStyle = cat.accent; ctx.fillRect(70, 80, 90, 8);
  ctx.font = `700 30px ${SANS}`; ctx.fillStyle = cat.accent;
  ctx.fillText(cat.label, 70, 140);
  ctx.font = `800 120px ${SERIF}`; ctx.fillStyle = 'rgba(255,255,255,.92)';
  ctx.textAlign = 'right'; ctx.fillText(String(p.year || ''), W - 70, 175); ctx.textAlign = 'left';

  ctx.fillStyle = '#fff'; ctx.font = `700 58px ${SERIF}`;
  text(ctx, p.title, 70, 270, W - 140, 70, 4);

  ctx.font = `500 30px ${SANS}`; ctx.fillStyle = 'rgba(255,255,255,.82)';
  let y = text(ctx, p.venue, 70, 990, W - 140, 40, 3) + 18;
  ctx.font = `400 26px ${SANS}`; ctx.fillStyle = 'rgba(255,255,255,.62)';
  y = text(ctx, p.authors, 70, y, W - 140, 36, 3) + 20;
  if (p.tech?.length) chips(ctx, p.tech.slice(0, 8), 70, Math.min(y, 1250), W - 140, { size: 24, maxRows: 2 });

  if (p.firstAuthor) {
    ctx.fillStyle = PALETTE.gold; roundRect(ctx, 70, H - 110, 250, 52, 26); ctx.fill();
    ctx.fillStyle = PALETTE.navy; ctx.font = `700 24px ${SANS}`; ctx.fillText('FIRST AUTHOR', 98, H - 76);
  }
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.font = `500 22px ${SANS}`;
  ctx.textAlign = 'right'; ctx.fillText('Umer Majeed · Portfolio Museum', W - 70, H - 76); ctx.textAlign = 'left';
  return c;
}

const STATUS_COLOR = { completed: '#1f8f5f', audited: '#3b8fc2', 'in progress': '#8a2d3b', queued: '#6a3d9a', listed: '#5b6677' };

export function paintCertificate(cert) {
  const W = 1200, H = 880;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = PALETTE.cream; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 10; ctx.strokeRect(30, 30, W - 60, H - 60);
  ctx.lineWidth = 2; ctx.strokeRect(52, 52, W - 104, H - 104);
  // seal
  ctx.fillStyle = PALETTE.gold; ctx.beginPath(); ctx.arc(W - 170, H - 180, 74, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.cream; ctx.beginPath(); ctx.arc(W - 170, H - 180, 56, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.gold; ctx.font = `800 46px ${SERIF}`; ctx.textAlign = 'center';
  ctx.fillText('UM', W - 170, H - 164);

  ctx.fillStyle = PALETTE.muted; ctx.font = `700 26px ${SANS}`;
  ctx.fillText((cert.area || '').toUpperCase(), W / 2, 130);
  ctx.fillStyle = PALETTE.ink; ctx.font = `700 60px ${SERIF}`;
  const lines = wrap(ctx, cert.title, W - 220).slice(0, 3);
  let y = 250 - (lines.length - 1) * 30;
  for (const l of lines) { ctx.fillText(l, W / 2, y); y += 74; }
  ctx.fillStyle = PALETTE.muted; ctx.font = `500 32px ${SANS}`;
  ctx.fillText([cert.issuer, cert.dates].filter(Boolean).join('  ·  '), W / 2, y + 20);
  if (cert.courses?.length > 1) {
    ctx.font = `500 28px ${SANS}`;
    ctx.fillText(`${cert.courses.length} courses`, W / 2, y + 70);
  }
  ctx.textAlign = 'left';
  const label = cert.status === 'completed' ? 'COMPLETED' : String(cert.status || '').toUpperCase();
  ctx.font = `700 26px ${SANS}`;
  const bw = ctx.measureText(label).width + 50;
  ctx.fillStyle = STATUS_COLOR[cert.status] || STATUS_COLOR.listed;
  roundRect(ctx, 90, H - 200, bw, 56, 28); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillText(label, 115, H - 163);
  return c;
}

export function paintSkills(group) {
  const W = 1024, H = 1280;
  const [c, ctx] = canvas(W, H);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, PALETTE.navy2); g.addColorStop(1, PALETTE.navy);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = PALETTE.teal; ctx.fillRect(70, 90, 90, 8);
  ctx.font = `700 26px ${SANS}`; ctx.fillText('SKILLS', 70, 150);
  ctx.fillStyle = '#fff'; ctx.font = `700 64px ${SERIF}`;
  const y = text(ctx, group.group, 70, 240, W - 140, 74, 2);
  chips(ctx, group.skills, 70, y + 20, W - 140, { size: 30, bg: 'rgba(25,195,177,.18)', gap: 14 });
  return c;
}

// Text painted straight onto a wall (transparent background).
export function paintWallText({ kicker, title, body, align = 'left', w = 1600, h = 1000, dark = false, titleSize = 96, bodySize = 38 }) {
  const [c, ctx] = canvas(w, h);
  const fg = dark ? '#f4efe6' : PALETTE.ink;
  const sub = dark ? 'rgba(244,239,230,.72)' : '#4a5568';
  const x = align === 'center' ? w / 2 : 40;
  ctx.textAlign = align;
  let y = 40;
  if (kicker) {
    ctx.fillStyle = dark ? PALETTE.teal : PALETTE.tealDeep;
    ctx.font = `700 ${Math.round(bodySize * 0.8)}px ${SANS}`;
    y += bodySize; ctx.fillText(kicker.toUpperCase(), x, y); y += bodySize * 0.6;
  }
  if (title) {
    ctx.fillStyle = fg; ctx.font = `700 ${titleSize}px ${SERIF}`;
    y += titleSize; y = text(ctx, title, x, y, w - 80, titleSize * 1.12, 3) + 10;
  }
  if (body) {
    ctx.fillStyle = sub; ctx.font = `400 ${bodySize}px ${SANS}`;
    for (const para of [].concat(body)) {
      y += bodySize * 0.4;
      y = text(ctx, para, x, y + bodySize, w - 80, bodySize * 1.45) ;
    }
  }
  return c;
}

export function paintSign(label, sub, { w = 1400, h = 300 } = {}) {
  const [c, ctx] = canvas(w, h);
  ctx.fillStyle = PALETTE.navy; roundRect(ctx, 0, 0, w, h, 24); ctx.fill();
  ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 6; roundRect(ctx, 14, 14, w - 28, h - 28, 16); ctx.stroke();
  ctx.textAlign = 'center';
  if (sub) {
    ctx.fillStyle = PALETTE.gold; ctx.font = `700 46px ${SANS}`; ctx.fillText(sub.toUpperCase(), w / 2, 110);
  }
  ctx.fillStyle = '#fff'; ctx.font = `700 ${sub ? 84 : 100}px ${SERIF}`;
  ctx.fillText(label, w / 2, sub ? 215 : 185);
  return c;
}

export function paintLink({ icon, label, detail, color = PALETTE.teal }) {
  const W = 900, H = 560;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = PALETTE.navy; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(W / 2, 170, 92, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
  ctx.font = `800 ${icon.length > 2 ? 62 : 84}px ${SANS}`; ctx.fillText(icon, W / 2, 200);
  ctx.font = `700 62px ${SERIF}`; ctx.fillText(label, W / 2, 365);
  ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.font = `500 30px ${SANS}`;
  text(ctx, detail, W / 2, 425, W - 100, 40, 2);
  return c;
}

export function paintStats(stats) {
  const W = 1400, H = 560;
  const [c, ctx] = canvas(W, H);
  ctx.textAlign = 'center';
  const colW = W / stats.length;
  stats.forEach((s, i) => {
    const x = colW * i + colW / 2;
    ctx.fillStyle = PALETTE.gold; ctx.font = `800 150px ${SERIF}`; ctx.fillText(s.value, x, 250);
    ctx.fillStyle = '#f4efe6'; ctx.font = `600 40px ${SANS}`; ctx.fillText(s.label.toUpperCase(), x, 330);
    if (s.sub) { ctx.fillStyle = 'rgba(244,239,230,.6)'; ctx.font = `400 30px ${SANS}`; ctx.fillText(s.sub, x, 380); }
  });
  return c;
}

export function paintDemoLabel(title, stages, current) {
  const W = 1400, H = 520;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = 'rgba(16,28,51,.94)'; roundRect(ctx, 0, 0, W, H, 28); ctx.fill();
  ctx.fillStyle = PALETTE.teal; ctx.font = `700 34px ${SANS}`; ctx.fillText('CONCEPTUAL SIMULATION · CLICK TO EXPLORE', 50, 70);
  ctx.fillStyle = '#fff';
  let size = 64;
  do { ctx.font = `700 ${size}px ${SERIF}`; size -= 2; } while (ctx.measureText(title).width > W - 100 && size > 30);
  ctx.fillText(title, 50, 150);
  ctx.font = `500 34px ${SANS}`;
  stages.forEach((s, i) => {
    const y = 215 + i * 58;
    const on = i === current;
    ctx.fillStyle = on ? PALETTE.gold : 'rgba(255,255,255,.18)';
    ctx.beginPath(); ctx.arc(70, y - 11, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = on ? '#fff' : 'rgba(255,255,255,.55)';
    ctx.font = `${on ? 700 : 500} 34px ${SANS}`;
    ctx.fillText(`${i + 1}. ${s.label}`, 104, y);
  });
  return c;
}

// Procedural floor / wall surfaces.
export function paintWood(renderer) {
  const [c, ctx] = canvas(1024, 1024);
  const r = rng('wood');
  const plankH = 128;
  for (let row = 0; row < 8; row++) {
    let x = -r() * 400;
    while (x < 1024) {
      const len = 300 + r() * 400;
      const base = 120 + r() * 30;
      ctx.fillStyle = `rgb(${base + 40},${base * 0.72 + 10},${base * 0.45})`;
      ctx.fillRect(x, row * plankH, len, plankH);
      for (let i = 0; i < 18; i++) {
        ctx.strokeStyle = `rgba(60,35,15,${0.05 + r() * 0.08})`; ctx.lineWidth = 1 + r() * 2;
        const yy = row * plankH + r() * plankH;
        ctx.beginPath(); ctx.moveTo(x, yy); ctx.bezierCurveTo(x + len / 3, yy + r() * 8 - 4, x + 2 * len / 3, yy + r() * 8 - 4, x + len, yy); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(40,22,10,.55)'; ctx.fillRect(x, row * plankH, 3, plankH);
      x += len;
    }
    ctx.fillStyle = 'rgba(40,22,10,.6)'; ctx.fillRect(0, row * plankH, 1024, 3);
  }
  const t = toTexture(c, renderer);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function paintStone(renderer, tint = [200, 196, 188]) {
  const [c, ctx] = canvas(1024, 1024);
  const r = rng('stone' + tint.join());
  const n = 4, s = 1024 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = (r() - 0.5) * 16;
    ctx.fillStyle = `rgb(${tint[0] + k},${tint[1] + k},${tint[2] + k})`;
    ctx.fillRect(i * s, j * s, s, s);
    for (let m = 0; m < 260; m++) {
      ctx.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${r() * 0.05})`;
      ctx.fillRect(i * s + r() * s, j * s + r() * s, 2 + r() * 10, 2 + r() * 10);
    }
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 3; ctx.strokeRect(i * s, j * s, s, s);
  }
  const t = toTexture(c, renderer);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
