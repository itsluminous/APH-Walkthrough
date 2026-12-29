// Panel that answers "what is this made of?": the finishes of each piece of interior work, by room,
// plus a list of every finish and where it is used. Data: src/data/materials.js.
import { FINISHES, WORKS, label } from '../data/materials.js';
import { PALETTE } from '../engine/build/palette.js';
import { getTexture, TEX } from '../engine/textures.js';

const hex = (c) => `#${c.toString(16).padStart(6, '0')}`, STATUS = { open: 'Not chosen', client: 'By owner', check: 'Please confirm' };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const roomKey = (id) => (id === 'dining' ? 'living' : id === 'passage' || id === 'balcony3' ? 'living' : id === 'balcony15' ? 'gbd' : id);

export function createMaterialsPanel(root, roomList, on) {
  let room = 'living', tab = 'room', sel = null, isOpen = false; const cache = new Map();
  const names = Object.fromEntries(roomList); names.living = 'Living and dining';
  function paint(chip, pal) { // real texture, about 20 cm of it, in the 3D view's own colour
    const d = PALETTE[pal]; if (!d) { chip.classList.add('none'); return; }
    if (cache.has(pal)) { chip.style.background = cache.get(pal); return; }
    let bg = hex(d.tint ?? d.color);
    if (d.tex) {
      const im = getTexture(d.tex, on.base, 4).image; if (TEX[d.tex].url && im.width < 9) { chip.style.background = hex(d.albedo); setTimeout(() => paint(chip, pal), 400); return; }
      const c = el('canvas'), x = c.getContext('2d'), n = Math.min(im.width, im.height) * Math.min(1, 0.22 / (TEX[d.tex].size || 0.4)); c.width = c.height = 128; x.drawImage(im, 0, 0, n, n, 0, 0, 128, 128); if (d.tint) { x.globalCompositeOperation = 'multiply'; x.fillStyle = bg; x.fillRect(0, 0, 128, 128); } bg = `url(${c.toDataURL('image/jpeg', 0.9)}) center/cover`;
    } else if (d.metal) bg = `linear-gradient(135deg,#fff8,#fff0 35%,#0003 60%,#fff6), ${bg}`; else if (d.glass) bg = `linear-gradient(135deg,#fffc,#fff3 40%,#fff9), ${bg}`; else if (d.rough < 0.3) bg = `linear-gradient(125deg,#fff0 30%,#fff9 46%,#fff0 60%), ${bg}`;
    cache.set(pal, bg); chip.style.background = bg;
  }
  const works = () => WORKS.filter((w) => !w.plan || w.plan === on.plan());
  const chip = (f, cls = 'sw') => { const c = el('i', cls); paint(c, f.pal); return c; };
  const badge = (f) => f.status && el('em', f.status, STATUS[f.status]);
  function row(part, f) { const r = el('div', 'fin'), t = el('div'), n = el('b', '', label(f)), b = badge(f); t.append(el('small', '', part), n); if (b) n.append(' ', b); t.append(el('span', '', f.kind)); if (f.note) t.append(el('p', '', f.note)); r.append(chip(f), t); return r; }
  function card(w) {
    const open = w === sel, a = el('section', open ? 'work on' : 'work'), h = el('button', 'head'), s = el('span', 'mini'); a.dataset.work = w.id; h.setAttribute('aria-expanded', open); h.append(el('b', '', w.name)); for (const [, f] of w.parts) if (FINISHES[f].pal) s.append(chip(FINISHES[f], 'dot')); h.append(s);
    h.onclick = () => { sel = open ? null : w; draw(); on.pick(sel, true); }; a.append(h); if (open) for (const [p, f] of w.parts) a.append(row(p, FINISHES[f])); return a;
  }
  function draw() {
    if (!isOpen) return; const top = el('header'), tabs = el('div', 'tabs'), body = el('div', 'list');
    for (const [k, t] of [['room', names[room] || room], ['all', 'All finishes']]) { const b = el('button', '', t); b.setAttribute('aria-pressed', tab === k); b.onclick = () => { tab = k; draw(); }; tabs.append(b); }
    const x = el('button', 'x', '×'); x.setAttribute('aria-label', 'Close materials'); x.onclick = on.close; top.append(tabs, x);
    if (tab === 'room') { const L = works().filter((w) => w.room === room); body.append(...L.map(card)); if (!L.length) body.append(el('p', 'none', 'No interior work in this room.')); } else for (const [k, f] of Object.entries(FINISHES)) {
      const used = works().filter((w) => w.parts.some((p) => p[1] === k)); if (!used.length) continue; const r = row(used.length > 1 ? `Used in ${used.length} places` : 'Used in 1 place', f), u = el('div', 'used'); for (const w of used) { const b = el('button', '', `${(names[w.room] || w.room).replace(' and dining', '')}: ${w.name[1] === w.name[1].toUpperCase() ? w.name : w.name[0].toLowerCase() + w.name.slice(1)}`); b.onclick = () => { tab = 'room'; room = w.room; sel = w; draw(); on.pick(w, true); }; u.append(b); } r.lastChild.append(u); body.append(r); }
    const keep = tab === draw.tab && room === draw.room ? root.querySelector('.list')?.scrollTop : 0; draw.tab = tab; draw.room = room; root.replaceChildren(top, body); body.scrollTop = keep || 0; if (tab === 'room' && sel) { const c = body.querySelector('.on'); if (c) { const a = c.offsetTop - body.offsetTop; if (a < body.scrollTop || a + c.offsetHeight > body.scrollTop + body.clientHeight) body.scrollTop = a - 6; } }
  }
  return {
    open(v) { if (v === isOpen) return; isOpen = v; root.hidden = !v; if (v) { tab = 'room'; draw(); } else sel = null; },
    setRoom(id) { const r = roomKey(id); if (r === room) return; room = r; if (sel && sel.room !== r) { sel = null; on.pick(null); } if (tab === 'room') draw(); },
    refresh() { if (sel?.plan && sel.plan !== on.plan()) { sel = null; on.pick(null); } draw(); },
    show(w) { sel = w; room = w.room; tab = 'room'; draw(); on.pick(w, false); },
  };
}
