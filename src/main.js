// App shell: state, buttons and keys. The 3D view is src/engine/scene.js, the plan is src/data/plan2d.js.
import { FLAT } from './data/flat-data.js';
import { init as init2d, update as update2d } from './data/plan2d.js';
import { createMinimap } from './data/minimap.js';
import { UNITS, UNIT_LABEL } from './data/units.js';
import { Walkthrough } from './engine/scene.js';
import { ROOM_LIST } from './engine/views.js';
import { describe } from './engine/notes.js';
import { createMaterialsPanel } from './ui/materials-panel.js';
import { workOf } from './data/materials.js';
import { planOf } from './data/layers.js';

const $ = (id) => document.getElementById(id), KEY = 'aph-home-v4', body = document.body;
const DEFAULTS = { view: '3d', interior: true, furniture: true, proposed: true, dimensions: false, labels: false, night: false, materials: false, unit: 'ftin', room: null };
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* storage unavailable */ }
const state = { ...DEFAULTS, ...saved, view: '3d', materials: false, room: null };
if (!UNITS.includes(state.unit)) state.unit = 'ftin';
let started = false, has2d = false, pickedRoom = null;
body.classList.add('start');

const mini = createMinimap($('mini'), FLAT), rooms = $('rooms');
for (const [id, name] of ROOM_LIST) rooms.add(new Option(name, id));
const toast = (t, ms = 5000) => { const e = $('toast'); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { e.hidden = true; }, ms); };

const walk = new Walkthrough($('view3d'), state, {
  progress(p, t) { document.querySelector('.track i').style.width = `${Math.max(4, p * 100)}%`; document.querySelector('#load p').textContent = `${t}…`; },
  work: (w, tapped) => mat.show(w, tapped),
  room(id) { mini.setRoom(id); mat.setRoom(id); if (pickedRoom === 'dining' && id === 'living') return; pickedRoom = null; if ([...rooms.options].some((o) => o.value === id)) rooms.value = id; },
  pos: (x, y, h) => mini.setPlayer(x, y, h),
  prompt(t) { $('prompt').hidden = !t; if (t) document.querySelector('#prompt span').textContent = t; },
  duck(on) { const b = $('duck'); b.setAttribute('aria-pressed', on); b.firstElementChild.textContent = on ? 'Stand up' : 'Duck'; },
  fly(on) { const b = $('fly'); b.setAttribute('aria-pressed', on); b.innerHTML = on ? 'Land<span class="kb"> (<b class="k">Y</b>)</span>' : 'Fl<b class="k">y</b>'; body.classList.toggle('flying', on); },
  zoom(z) { const b = $('zoom'); b.hidden = z <= 1; b.firstElementChild.textContent = `${z.toFixed(1)}×`; },
  size(t) { const e = $('size'); e.hidden = !t; if (!t) return; const d = describe(t, state.unit), add = (tag, s) => { if (!s) return; const n = document.createElement(tag); n.textContent = s; e.append(n); }; e.replaceChildren(); add('b', d.name); add('strong', d.size); add('span', d.place); if (d.inside?.length) { add('small', 'Inside'); for (const l of d.inside) add('span', l); } add('em', d.source); },
  joy(at, v) { const j = $('joy'); j.hidden = !at; if (!at) return; body.classList.add('walked'); j.style.left = `${at[0]}px`; j.style.top = `${at[1]}px`; j.firstElementChild.style.transform = `translate(${v[0] * 38}px,${v[1] * 38}px)`; },
  error: (m) => toast(m, 12000),
});
window.__home = walk;
const mat = createMaterialsPanel($('mat'), ROOM_LIST, { base: import.meta.env.BASE_URL, plan: () => planOf(state), close: () => { state.materials = false; sync(); }, pick(w, fromList) { walk.mark?.(w); if (w && fromList && state.view === '3d') { if (w.items.length && !(state.interior)) { state.interior = true; sync(); } walk.face?.(w); } } });
$('view2d').addEventListener('plan-item', (e) => { const w = workOf(e.detail.id); if (w) { if (!state.materials) { state.materials = true; sync(); } mat.show(w, true); } });

function sync() {
  const plan = state.view === '2d'; body.classList.toggle('plan', plan); body.classList.toggle('dims', state.dimensions); $('view2d').hidden = !plan; $('view3d').style.visibility = plan ? 'hidden' : ''; walk.hidden = plan; walk.active = started && !plan;
  $('btn3d').setAttribute('aria-pressed', !plan); $('btn2d').setAttribute('aria-pressed', plan); $('btnUnits').firstElementChild.textContent = UNIT_LABEL[state.unit];
  for (const b of document.querySelectorAll('[data-key]')) b.setAttribute('aria-pressed', !!state[b.dataset.key]);
  $('btnPlan').innerHTML = state.proposed ? '<b class="k">P</b>roposed' : 'Current<span class="kb"> (<b class="k">P</b>)</span>';
  if (plan) { if (!has2d) { has2d = true; init2d($('view2d'), FLAT, state); } update2d(state); }
  body.classList.toggle('mats', state.materials); mat.open(state.materials); if (!state.materials) walk.mark?.(null);
  walk.set(state); state.room = null; try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
}
const canvas = () => walk.renderer?.domElement, unlock = () => document.pointerLockElement && document.exitPointerLock();
const lock = () => { if (matchMedia('(pointer:fine)').matches && canvas()?.requestPointerLock) Promise.resolve(canvas().requestPointerLock()).catch(() => { /* dragging still works */ }); };
function toggle(k) {
  state[k] = !state[k]; sync(); if (k === 'proposed' || k === 'interior') mat.refresh();
  if (k === 'proposed') toast(!state.interior ? 'The proposed changes are interior work. Turn on Interior (I) to see them.' : state.proposed ? 'Proposed: fire pipe above the master door boxed in, utility sink on one flat counter under the wall cabinet, wood on the kids\' wardrobe side below the table, wood skirting on the tall unit beside the pooja, and three shelves a side in the pooja unit.' : 'Current: the interior company\'s design as drawn.', 7000);
}
function view(v) { state.view = v; if (v === '2d') unlock(); sync(); }
function enter() { started = true; body.classList.remove('start'); sync(); canvas()?.focus?.(); }

$('enter').onclick = () => { enter(); lock(); };
$('enterEmpty').onclick = () => { state.interior = state.furniture = false; enter(); lock(); };
$('btn3d').onclick = () => view('3d'); $('btn2d').onclick = () => view('2d'); $('mini').onclick = () => view('2d');
rooms.onchange = () => { pickedRoom = rooms.value; mat.setRoom(rooms.value); state.room = rooms.value === 'dining' && state.view === '2d' ? 'living' : rooms.value; rooms.blur(); sync(); };
for (const b of document.querySelectorAll('[data-key]')) b.onclick = () => { toggle(b.dataset.key); b.blur(); };
const closeMenu = () => { $('toggles').classList.remove('open'); $('btnMenu').setAttribute('aria-expanded', false); }; for (const id of ['btnMat', 'rooms', 'btn2d', 'btn3d']) $(id).addEventListener('click', closeMenu);
$('btnUnits').onclick = units; function units() { state.unit = UNITS[(UNITS.indexOf(state.unit) + 1) % UNITS.length]; sync(); }
$('btnHelp').onclick = help; function help() { unlock(); started = false; body.classList.add('start'); $('enter').textContent = 'Continue'; $('enterEmpty').hidden = true; sync(); }
$('duck').onclick = () => { walk.setDuck(!walk.player.duck); $('duck').blur(); };
$('fly').onclick = () => { walk.setFly(!walk.player.fly || !!walk.player.down); $('fly').blur(); };
$('zoom').onclick = () => { walk.setZoom(1); $('zoom').blur(); };
for (const n of ['gesturestart', 'gesturechange']) document.addEventListener(n, (e) => e.preventDefault()); // iPhone page zoom would fight the pinch
$('btnMenu').onclick = () => { const o = $('toggles').classList.toggle('open'); $('btnMenu').setAttribute('aria-expanded', o); };
$('view3d').addEventListener('pointerdown', (e) => { $('toggles').classList.remove('open'); $('btnMenu').setAttribute('aria-expanded', false); if (started && e.pointerType === 'mouse' && !document.pointerLockElement) walk.dragStart = [e.clientX, e.clientY]; });
$('view3d').addEventListener('dblclick', () => started && !document.pointerLockElement && lock());
addEventListener('keydown', (e) => { if (!started || e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.target.matches('select,input')) return; const k = e.key.toLowerCase(), m = { i: 'interior', f: 'furniture', t: 'dimensions', l: 'labels', n: 'night', c: 'materials', p: 'proposed' }[k]; if (m) toggle(m); else if (k === 'u') units(); else if (k === 'm') view(state.view === '2d' ? '3d' : '2d'); else if (k === 'h') help(); else if (k === 'escape' && state.view === '2d') view('3d'); });

walk.init().then(() => { $('load').hidden = true; $('go').hidden = false; $('enter').focus({ preventScroll: true }); sync(); }).catch((e) => { console.error(e); document.querySelector('#load p').textContent = 'The 3D view could not start in this browser. The floor plan still works.'; $('go').hidden = false; $('enter').hidden = true; $('enterEmpty').textContent = 'Open the floor plan'; $('enterEmpty').onclick = () => { started = true; body.classList.remove('start'); state.view = '2d'; walk.set = () => {}; sync(); }; });
