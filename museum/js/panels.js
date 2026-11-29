// HTML overlays: the detail panel for one work, the searchable catalogue
// (also the whole page when WebGL is missing) and the help card.
import { categoryInfo } from './art.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel) => document.querySelector(sel);

function btn(href, label, cls = '') {
  if (!href) return '';
  const ext = /^https?:|^mailto:/.test(href) ? ' target="_blank" rel="noopener"' : '';
  return `<a class="btn ${cls}" href="${esc(href)}"${ext}>${esc(label)}</a>`;
}
const chips = (list) => (list?.length ? `<div class="chips">${list.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : '');
const boldName = (authors) => esc(authors).replace(/Umer Majeed/g, '<strong>Umer Majeed</strong>');
const doiUrl = (doi) => (doi ? `https://doi.org/${doi}` : '');

function publicationHTML(p) {
  const cat = categoryInfo(p.category);
  return `
    <p class="kicker">${esc(cat.label.toLowerCase())}${p.year ? ` · ${p.year}` : ''}${p.firstAuthor ? ' · <span class="gold">first author</span>' : ''}</p>
    <h2>${esc(p.title)}</h2>
    <p class="meta">${boldName(p.authors)}</p>
    <p class="meta">${esc(p.venue)}</p>
    ${p.doi ? `<p class="meta">DOI: <a href="${esc(doiUrl(p.doi))}" target="_blank" rel="noopener">${esc(p.doi)}</a></p>` : ''}
    <div class="actions">${btn(p.links?.article, 'Read the paper', 'primary')}${btn(p.links?.pdf, 'PDF')}${btn(p.links?.code, 'Code')}</div>
    ${chips(p.tech)}`;
}

function certificateHTML(c) {
  const courses = (c.courses || []).map((k) => `
    <li><a href="${esc(k.url)}" target="_blank" rel="noopener">${esc(k.title)}</a>
      <span class="status s-${esc(k.status.replace(/\s/g, '-'))}">${esc(k.status)}</span>
      ${k.pdf ? `<a class="mini" href="${esc(k.pdf)}" target="_blank" rel="noopener">PDF</a>` : ''}
      ${k.verify ? `<a class="mini" href="${esc(k.verify)}" target="_blank" rel="noopener">verify</a>` : ''}</li>`).join('');
  return `
    <p class="kicker">${esc(c.area)}</p>
    <h2>${esc(c.title)}</h2>
    <p class="meta">${esc([c.issuer, c.dates].filter(Boolean).join(' · '))} · <span class="status s-${esc(c.status.replace(/\s/g, '-'))}">${esc(c.status)}</span></p>
    <div class="actions">${btn(c.verify, 'Verify', 'primary')}${btn(c.pdf, 'Certificate PDF')}</div>
    ${courses ? `<h3>${c.courses.length} course${c.courses.length > 1 ? 's' : ''}</h3><ul class="courses">${courses}</ul>` : ''}`;
}

function demoHTML(d) {
  const stages = d.stages.map((s, i) => `<li class="${i === d.stage ? 'on' : ''}" data-stage="${i}"><strong>${esc(s.label)}</strong><span>${esc(s.detail)}</span></li>`).join('');
  return `
    <p class="kicker">Conceptual simulation · not measured results</p>
    <h2>${esc(d.title)}</h2>
    <p>${esc(d.summary)}</p>
    <div class="actions demo-controls">
      <button class="btn" data-act="prev" aria-label="Previous stage">◀ Prev</button>
      <button class="btn primary" data-act="toggle">${d.playing ? 'Pause' : 'Play'}</button>
      <button class="btn" data-act="next" aria-label="Next stage">Next ▶</button>
      <button class="btn" data-act="replay">Replay</button>
    </div>
    <ol class="stages">${stages}</ol>
    ${d.papers?.length ? `<p class="meta">Based on: ${d.papers.map((t) => `<a href="#" data-paper="${esc(t)}">${esc(t)}</a>`).join(' · ')}</p>` : ''}`;
}

function profileHTML(p) {
  const L = p.links || {};
  return `
    <p class="kicker">${esc(p.location)}</p>
    <h2>${esc(p.name)}</h2>
    <p class="meta">${esc(p.title)}</p>
    <p class="meta">${esc(p.roles.join(' · '))}</p>
    ${(p.bio || []).map((t) => `<p>${esc(t)}</p>`).join('')}
    <div class="actions">${btn(L.cv, 'CV', 'primary')}${btn(L.scholar, 'Google Scholar')}${btn(L.linkedin, 'LinkedIn')}${btn(L.githubPersonal, 'GitHub')}</div>`;
}

export class Panels {
  constructor({ onClose, onPaper } = {}) {
    this.el = $('#panel');
    this.body = $('#panel .panel-body');
    this.onClose = onClose; this.onPaper = onPaper;
    this.current = null;
    $('#panel .close').addEventListener('click', () => this.close());
    this.body.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      const d = this.current?.demo;
      if (act && d) { d[act](); return; }
      const st = e.target.closest('[data-stage]');
      if (st && d) { d.pause(); d.setStage(Number(st.dataset.stage)); d.t = d.stages[d.stage].dur * 0.6; return; }
      const paper = e.target.closest('[data-paper]');
      if (paper) { e.preventDefault(); this.onPaper?.(paper.dataset.paper); }
    });
  }

  get isOpen() { return !this.el.hidden; }

  open(ex) {
    this.unlisten?.();
    this.current = ex;
    this.render();
    if (ex.demo) this.unlisten = ex.demo.on(() => this.current === ex && this.render());
    this.el.hidden = false;
    this.el.scrollTop = 0;
  }

  render() {
    const ex = this.current;
    const html = ex.kind === 'publication' ? publicationHTML(ex.data)
      : ex.kind === 'certificate' ? certificateHTML(ex.data)
      : ex.kind === 'skills' ? `<p class="kicker">Skills</p><h2>${esc(ex.data.group)}</h2>${chips(ex.data.skills)}`
      : ex.kind === 'link' ? `<p class="kicker">Contact</p><h2>${esc(ex.data.label)}</h2><p class="meta">${esc(ex.data.detail)}</p><div class="actions">${btn(ex.data.url, 'Open', 'primary')}</div>`
      : ex.kind === 'demo' ? demoHTML(ex.demo)
      : ex.kind === 'portrait' ? profileHTML(ex.data)
      : `<h2>${esc(ex.title)}</h2>${(ex.data.body || []).map((t) => `<p>${esc(t)}</p>`).join('')}`;
    this.body.innerHTML = html;
  }

  close() {
    if (this.el.hidden) return;
    this.el.hidden = true;
    this.unlisten?.(); this.unlisten = null;
    this.current = null;
    this.onClose?.();
  }
}

// The catalogue lists every work as plain text. With a world, entries walk you
// to the work; without one (no WebGL) it is the whole page.
export function buildCatalogue(root, data, { onPick, standalone = false, chosen = false } = {}) {
  const { profile, publications, certificates, skills, portfolio } = data;
  const L = profile.links || {};
  const sec = (title, items) => `<section><h3>${esc(title)}</h3><ul>${items.join('')}</ul></section>`;
  const pick = (id, inner) => (standalone ? `<li>${inner}</li>` : `<li><button class="pick" data-id="${esc(id)}">${inner}</button></li>`);

  const groups = [['journal', 'International journals'], ['conference', 'International conferences'],
    ['korean_journal', 'Korean journals'], ['korean_conference', 'Korean conferences']];
  const pubSections = groups.map(([cat, title]) => sec(title, publications.map((p, i) => [p, i]).filter(([p]) => p.category === cat).map(([p, i]) =>
    pick(`pub-${i}`, `<span class="t">${esc(p.title)}</span><span class="m">${boldName(p.authors)} · ${esc(p.venue)}</span>${standalone ? `<span class="links">${btn(p.links?.article, 'Paper')}${btn(p.links?.pdf, 'PDF')}${btn(p.links?.code, 'Code')}</span>` : ''}`))));

  const certSection = sec('Certificates and programmes', certificates.map((c, i) =>
    pick(`cert-${i}`, `<span class="t">${esc(c.title)}</span><span class="m">${esc([c.issuer, c.dates, c.status].filter(Boolean).join(' · '))}${c.courses.length > 1 ? ` · ${c.courses.length} courses` : ''}</span>${standalone ? `<span class="links">${btn(c.verify, 'Verify')}${btn(c.pdf, 'PDF')}</span>` : ''}`)));
  const skillSection = sec('Skills', skills.map((g, i) => pick(`skills-${i}`, `<span class="t">${esc(g.group)}</span><span class="m">${esc(g.skills.join(', '))}</span>`)));
  const projSection = sec('Projects (on the classic site)', (portfolio || []).map((p) =>
    `<li><a class="t" href="${esc(p.url || '/portfolio/')}" target="_blank" rel="noopener">${esc(p.title)}</a><span class="m">${esc(p.section)}</span></li>`));
  const linkSection = `<section><h3>Contact</h3><p class="actions">${btn(L.email, 'Email')}${btn(L.linkedin, 'LinkedIn')}${btn(L.scholar, 'Google Scholar')}${btn(L.orcid, 'ORCID')}${btn(L.researchgate, 'ResearchGate')}${btn(L.githubPersonal, 'GitHub')}${btn(L.cv, 'CV')}</p></section>`;

  root.innerHTML = `
    <header>
      <h2>${standalone ? esc(profile.name) : 'Catalogue'}</h2>
      ${standalone ? `<p class="meta">${esc(profile.title)}</p>${(profile.bio || []).map((t) => `<p>${esc(t)}</p>`).join('')}
        <p class="note">${chosen ? 'The whole collection as a list. <a href="./">Walk through it in 3D instead</a>.' : "This browser can't show the 3D museum (WebGL is off or unsupported), so here is the whole collection as a list."}</p>` : '<p class="meta">Every work in the museum. Pick one to walk to it.</p>'}
      <input type="search" placeholder="Search papers, skills, certificates…" aria-label="Search the catalogue" />
    </header>
    ${pubSections.join('')}${certSection}${skillSection}${projSection}${linkSection}`;

  const input = root.querySelector('input');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    root.querySelectorAll('section li').forEach((li) => { li.hidden = q && !li.textContent.toLowerCase().includes(q); });
    root.querySelectorAll('section').forEach((s) => { s.hidden = q && ![...s.querySelectorAll('li')].some((li) => !li.hidden) && s.querySelector('li'); });
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('.pick');
    if (b) onPick?.(b.dataset.id);
  });
}
