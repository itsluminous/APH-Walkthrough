// main.js — top-level app controller for the APH viewer.
// Owns UI state, persists it to localStorage, and drives the 2D overlay / 3D walkthrough modules.
import { FLAT } from './data/flat-data.js';
import { init as init2d, update as update2d } from './data/plan2d.js';
import { init as init3d, update as update3d } from './engine/scene.js';
import { createMinimap } from './data/minimap.js';
import { UNITS, UNIT_LABEL } from './data/units.js';

// v3: default interior/furniture to OFF (bare shell first, matching the reference's empty-flat
// screenshots) — bumped so a saved v2 state (interior:true/furniture:true) from before this
// change doesn't silently override the new default for existing visitors.
const STORAGE_KEY = 'aph-viewer-v3';

// ---------------------------------------------------------------- state schema
// view:        '3d' | '2d'        — which full-screen surface is active. '3d' always stays mounted;
//                                   '2d' is a full-screen overlay on top of it (see #view2dOverlay).
// paused:      boolean            — pause card is showing over the 3D view (true on first load).
// interior:    boolean            — show/hide built-in furniture (layer:'builtin' + false-ceiling
//                                   cove), both views. 'structure' items have no toggle (always on).
// furniture:   boolean            — show/hide loose furniture (layer:'loose'), both views.
// dimensions:  boolean            — show/hide dimension lines/labels, both views.
// labels:      boolean            — show/hide room/wall name labels in the 3D view.
// night:       boolean            — 3D day/night lighting toggle.
// unit:        'ftin' | 'in' | 'mm'
// room:        string | null      — teleport target room id; walk3d consumes it on `update3d`, then
//                                   this controller clears it back to null (fire-once semantics).
const DEFAULT_STATE = {
  view: '3d',
  paused: true,
  // Bare shell by default (reference's own empty-flat screenshots): structure (walls, doors,
  // windows, switchboards, pipes, WC/shower) is always on regardless of these two; interior/
  // furniture are opt-in via the I/F keys or Settings rows.
  interior: false,
  furniture: false,
  dimensions: false,
  labels: false,
  night: false,
  unit: 'ftin',
  room: null,
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    // Always re-land on the pause card and the 3D view on a fresh load — a saved `paused:false`
    // or `view:'2d'` from a previous tab close shouldn't skip the entry flow or pointer-lock gate.
    return { ...DEFAULT_STATE, ...parsed, paused: true, view: '3d', room: null };
  } catch (e) {
    console.warn('aph-viewer: failed to load saved state', e);
    return { ...DEFAULT_STATE };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('aph-viewer: failed to persist state', e);
  }
}

const state = loadState();

// ---------------------------------------------------------------- hooks (walk3d -> app)
// walk3d's rewritten init(container, FLAT, state, hooks) calls these from its own render loop.
// The CURRENT (in-progress) walk3d.js may still be the old 3-arg version and never call these at
// all — everything here is purely additive and the app functions fully without them (room bar
// just keeps showing "Type D" and the minimap only recentres on its initial placement).
const hooks = {
  onRoomChange(roomId) {
    setRoomBarText(roomId);
    if (minimap) minimap.setRoom(roomId);
  },
  onPosition(x, y, yawRad) {
    if (minimap) minimap.setPlayer(x, y, yawRad);
  },
  // Reference prompt (spec/72 §2/§7): "<kbd>E</kbd> open/close" shown only while a raycast from
  // screen centre hits an openable (door/shutter/drawer) within interact range. scene.js polls
  // this at the recipe's own ~0.1s cadence and calls with null when nothing is in range.
  onPrompt(text) {
    if (!interactPromptEl) return;
    if (text) {
      interactPromptTextEl.textContent = text;
      interactPromptEl.style.display = '';
    } else {
      interactPromptEl.style.display = 'none';
    }
  },
};

// ---------------------------------------------------------------- DOM refs
const view3dEl = document.getElementById('view3d');
const view2dOverlayEl = document.getElementById('view2dOverlay');
const view2dEl = document.getElementById('view2d');
const hudEl = document.getElementById('hud');
const pauseCardEl = document.getElementById('pauseCard');
const roomBarEl = document.getElementById('roomBar');
const minimapWrapEl = document.getElementById('minimapWrap');
const minimapRoomLabelEl = document.getElementById('minimapRoomLabel');
const interactPromptEl = document.getElementById('interactPrompt');
const interactPromptTextEl = document.getElementById('interactPromptText');

const btnEnter = document.getElementById('btnEnter');
const btnOpenPlan = document.getElementById('btnOpenPlan');
const btnPause = document.getElementById('btnPause');
const btnBackToWalk = document.getElementById('btnBackToWalk');

const btnHelp = document.getElementById('btnHelp');
const helpOverlay = document.getElementById('helpOverlay');
const helpClose = document.getElementById('helpClose');
const helpContent = document.getElementById('helpContent');

const settingsDetails = document.getElementById('settingsDetails');
const toggleNight = document.getElementById('toggleNight');
const toggleDimensions = document.getElementById('toggleDimensions');
const toggleLabels = document.getElementById('toggleLabels');
const toggleInterior = document.getElementById('toggleInterior');
const toggleFurniture = document.getElementById('toggleFurniture');
const toggleUnits = document.getElementById('toggleUnits');
const unitsLabel = document.getElementById('unitsLabel');

// 2D overlay toolbar (ids collide with the old toolbar's by design — same semantics, new look)
const planBtnFurniture = view2dOverlayEl.querySelector('#btnFurniture');
const planBtnInterior = view2dOverlayEl.querySelector('#btnInterior');
const planBtnDimensions = view2dOverlayEl.querySelector('#btnDimensions');
const planBtnUnits = view2dOverlayEl.querySelector('#btnUnits');
const roomSelect = document.getElementById('roomSelect');

let view3dInited = false;
let view2dInited = false;
let minimap = null;

// ---------------------------------------------------------------- room select (2D overlay)
function populateRoomSelect() {
  for (const room of FLAT.rooms) {
    if (room.exterior) continue; // duct / AC ledge aren't navigable rooms
    const opt = document.createElement('option');
    opt.value = room.id;
    opt.textContent = room.name;
    roomSelect.appendChild(opt);
  }
  roomSelect.value = state.room || '';
}

function roomName(id) {
  const room = FLAT.rooms.find(r => r.id === id);
  return room ? room.name : null;
}

function setRoomBarText(roomId) {
  const name = roomName(roomId);
  const text = name ? `Type D · ${name}` : 'Type D';
  roomBarEl.textContent = text;
  if (minimapRoomLabelEl) minimapRoomLabelEl.textContent = text;
}

// ---------------------------------------------------------------- sync UI from state
function syncUI() {
  // 3D stage blur + HUD + pause card visibility. reference.css's own class for showing/hiding
  // .overlay is "hidden" (not our old "is-hidden") — see .overlay.hidden in src/ui/reference.css.
  const showingPause = state.paused && state.view === '3d';
  view3dEl.classList.toggle('is-blurred', showingPause);
  pauseCardEl.classList.toggle('hidden', !showingPause);
  hudEl.classList.toggle('is-hidden', state.view !== '3d' || state.paused);
  hudEl.setAttribute('aria-hidden', String(state.view !== '3d' || state.paused));

  // 2D overlay
  const showingPlan = state.view === '2d';
  view2dOverlayEl.classList.toggle('is-open', showingPlan);
  view2dOverlayEl.setAttribute('aria-hidden', String(!showingPlan));

  // settings pill toggles — reference.css styles the pressed state via a plain ".on" class on
  // the button (`.toggles button.on`), not `aria-pressed`; keep aria-pressed too for a11y, it's
  // just not what the reference stylesheet keys its look off.
  for (const [btn, on] of [
    [toggleNight, state.night], [toggleDimensions, state.dimensions], [toggleLabels, state.labels],
    [toggleInterior, state.interior], [toggleFurniture, state.furniture],
  ]) {
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', String(on));
  }
  unitsLabel.textContent = `Units: ${UNIT_LABEL[state.unit]}`;

  // 2D overlay toolbar toggles (shared state fields)
  planBtnFurniture.setAttribute('aria-pressed', String(state.furniture));
  planBtnInterior.setAttribute('aria-pressed', String(state.interior));
  planBtnDimensions.setAttribute('aria-pressed', String(state.dimensions));
  planBtnUnits.textContent = `Units: ${UNIT_LABEL[state.unit]}`;
  roomSelect.value = state.room || '';
}

function ensureViewsInited() {
  if (!view3dInited) {
    // Tolerate the current (pre-rewrite) walk3d.js, which only accepts 3 args and ignores hooks.
    init3d(view3dEl, FLAT, state, hooks);
    view3dInited = true;
  }
  if (state.view === '2d' && !view2dInited) {
    init2d(view2dEl, FLAT, state);
    view2dInited = true;
  }
}

function updateViews() {
  if (view3dInited) update3d(state);
  if (view2dInited) update2d(state);
  // fire-once teleport: once walk3d/plan2d have had a chance to read state.room on this tick,
  // clear it so the same room isn't re-applied on every subsequent update() call.
  if (state.room) {
    state.room = null;
    roomSelect.value = '';
  }
}

function applyState() {
  syncUI();
  ensureViewsInited();
  updateViews();
  saveState(state);
}

// ---------------------------------------------------------------- pointer lock
// Per the brief: pointer lock is requested on the renderer's actual WebGL CANVAS (not the
// container div it's painted into) — scene.js exposes the live renderer at window.__walk3d once
// init() resolves, so this always targets the real canvas element rather than a wrapper that
// itself has no pointer-lock-relevant rendering surface.
function getViewCanvas() {
  return window.__walk3d?.renderer?.domElement || view3dEl.querySelector('canvas');
}
function requestPointerLockOnView3d() {
  const canvas = getViewCanvas();
  if (canvas?.requestPointerLock) {
    // requestPointerLock() returns a Promise in modern Chrome (spec) — a synchronous try/catch
    // does NOT catch a promise rejection, so a denied/invalid lock request (e.g. "The root
    // document of this element is not valid for pointer lock.", reproduced by this stage's QA on
    // literally every Enter-click in real headful Chrome, not just automation) was surfacing as an
    // unhandled rejection / page error on every single walkthrough entry. scene.js's own copy of
    // this same call already handled the Promise case; this one didn't. Mirrored here.
    try {
      const p = canvas.requestPointerLock();
      if (p && typeof p.catch === 'function') p.catch(() => { /* ignore — drag-to-look fallback still works */ });
    } catch (e) { /* older browsers that throw synchronously instead of rejecting */ }
  }
}

function enterWalkthrough() {
  state.paused = false;
  state.view = '3d';
  applyState();
  requestPointerLockOnView3d();
}

function pauseWalkthrough() {
  state.paused = true;
  applyState();
  if (document.pointerLockElement) document.exitPointerLock();
}

function openPlan() {
  state.view = '2d';
  applyState();
  if (document.pointerLockElement) document.exitPointerLock();
}

function closePlan() {
  state.view = '3d';
  applyState();
}

// ---------------------------------------------------------------- minimap
function initMinimap() {
  minimap = createMinimap(minimapWrapEl, FLAT);
}
function openMinimapClick() { openPlan(); }

// ---------------------------------------------------------------- event wiring
btnEnter.addEventListener('click', enterWalkthrough);
btnOpenPlan.addEventListener('click', openPlan);
btnPause.addEventListener('click', pauseWalkthrough);
btnBackToWalk.addEventListener('click', closePlan);

minimapWrapEl.addEventListener('click', openMinimapClick);
minimapWrapEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMinimapClick(); }
});

// Clicking directly on the (blurred) 3D canvas while the pause card is hidden re-requests pointer
// lock (desktop convenience, matches most first-person web demos); while the card is showing the
// canvas sits behind it so this listener naturally only fires in the unpaused state. scene.js's
// own canvas click listener (set up in setupDesktopControls) ALSO requests lock directly — this
// one is kept too so clicking anywhere in the container (not just exactly on the canvas, e.g. a
// CSS2DRenderer label overlay sitting on top of it) still re-requests lock.
view3dEl.addEventListener('click', () => {
  if (state.view === '3d' && !state.paused) requestPointerLockOnView3d();
});

// Tracks whether the pointer was ACTUALLY locked at some point, so the auto-pause-on-unlock
// handler below only fires on a real locked->unlocked transition. Without this, a pointerlockchange
// event firing with document.pointerLockElement already/still null (a failed lock request, which
// some browsers/automation contexts dispatch as a change event even though nothing was ever
// locked) silently re-paused the game on every subsequent canvas click — found via this engine's
// own Playwright verification harness, where a second click to "ensure focus" after Enter kept
// landing back on the pause card with no visible error.
let wasPointerLocked = false;
document.addEventListener('pointerlockchange', () => {
  const canvas = getViewCanvas();
  const isLocked = document.pointerLockElement === canvas;
  if (isLocked) { wasPointerLocked = true; return; }
  // Losing pointer lock unexpectedly (browser Esc handling fires before our keydown handler in
  // some browsers) should land back on the pause card, matching the Esc-to-pause contract — but
  // only when we were really locked before; a failed/no-op lock request must not pause anything.
  if (wasPointerLocked && state.view === '3d' && !state.paused) {
    wasPointerLocked = false;
    pauseWalkthrough();
  }
});

function setToggle(key) {
  state[key] = !state[key];
  applyState();
}
toggleNight.addEventListener('click', () => setToggle('night'));
toggleDimensions.addEventListener('click', () => setToggle('dimensions'));
toggleLabels.addEventListener('click', () => setToggle('labels'));
toggleInterior.addEventListener('click', () => setToggle('interior'));
toggleFurniture.addEventListener('click', () => setToggle('furniture'));
toggleUnits.addEventListener('click', cycleUnit);
planBtnFurniture.addEventListener('click', () => setToggle('furniture'));
planBtnInterior.addEventListener('click', () => setToggle('interior'));
planBtnDimensions.addEventListener('click', () => setToggle('dimensions'));
planBtnUnits.addEventListener('click', cycleUnit);

function cycleUnit() {
  const idx = UNITS.indexOf(state.unit);
  state.unit = UNITS[(idx + 1) % UNITS.length];
  applyState();
}

roomSelect.addEventListener('change', () => {
  state.room = roomSelect.value || null;
  applyState();
});

function openHelp() {
  helpContent.innerHTML = helpHtml();
  helpOverlay.classList.add('is-open');
}
function closeHelp() {
  helpOverlay.classList.remove('is-open');
}
btnHelp.addEventListener('click', openHelp);
helpClose.addEventListener('click', closeHelp);
helpOverlay.addEventListener('click', (e) => { if (e.target === helpOverlay) closeHelp(); });

// ---------------------------------------------------------------- keyboard
// M/N/T/L/F/U/Esc/? are handled here (app-level UI state). WASD/Shift/mouse-look belong to
// walk3d. Suppressed while focus is in the room-jump <select> (or any text input) so typing/
// selecting there doesn't also fire a shortcut.
function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
}

window.addEventListener('keydown', (e) => {
  if (isTypingTarget(e.target)) return;

  if (helpOverlay.classList.contains('is-open')) {
    if (e.key === 'Escape') { closeHelp(); e.preventDefault(); }
    return;
  }

  switch (e.key) {
    case 'Escape':
      if (state.view === '2d') { closePlan(); e.preventDefault(); }
      else if (!state.paused) { pauseWalkthrough(); e.preventDefault(); }
      break;
    case 'm': case 'M':
      if (state.view === '2d') closePlan(); else openPlan();
      e.preventDefault();
      break;
    case 'n': case 'N':
      setToggle('night'); e.preventDefault();
      break;
    case 't': case 'T':
      setToggle('dimensions'); e.preventDefault();
      break;
    case 'l': case 'L':
      setToggle('labels'); e.preventDefault();
      break;
    case 'i': case 'I':
      setToggle('interior'); e.preventDefault();
      break;
    case 'f': case 'F':
      setToggle('furniture'); e.preventDefault();
      break;
    case 'u': case 'U':
      cycleUnit(); e.preventDefault();
      break;
    case '?':
      openHelp(); e.preventDefault();
      break;
    default:
      break;
  }
});

function helpHtml() {
  return `
    <h2 id="helpTitle">Help &amp; controls</h2>
    <h3>3D Walkthrough</h3>
    <ul>
      <li><strong>Mouse + keyboard:</strong> click the view to lock the pointer and look around (if the browser denies pointer lock, click-and-drag looks around instead), <kbd>W A S D</kbd> or arrow keys to move, <kbd>Shift</kbd> to run, <kbd>Esc</kbd> pauses and releases the pointer.</li>
      <li><kbd>E</kbd> or click/tap &mdash; open or close the door, shutter or drawer you're facing (within reach).</li>
      <li><strong>Touch:</strong> left joystick moves, drag anywhere on the right to look around, tap a door/cupboard to open or close it.</li>
      <li><kbd>M</kbd> opens the floor plan; the minimap (bottom-right) does the same when clicked.</li>
    </ul>
    <h3>Floor plan</h3>
    <ul>
      <li><strong>Mouse:</strong> drag to pan, scroll wheel to zoom (toward the cursor), double-click a room to zoom to it.</li>
      <li><strong>Touch:</strong> drag with one finger to pan, pinch with two fingers to zoom, double-tap a room to zoom to it.</li>
      <li>Hover (or tap) a furniture item for its name, dimensions, provenance, material and source.</li>
      <li>Use <em>Jump to room…</em> to teleport in the 3D view or centre the plan on a room.</li>
    </ul>
    <h3>Display layers</h3>
    <ul>
      <li><kbd>I</kbd> &mdash; built-in furniture: wardrobes, counters, kitchen/bath cabinetry, the false-ceiling cove. Independent of Furniture.</li>
      <li><kbd>F</kbd> &mdash; loose furniture: sofa, beds, appliances, decor. Independent of Interior.</li>
      <li>Structural items (walls, doors, windows, WC/shower fixtures) are always shown &mdash; turning both off leaves the bare empty flat.</li>
    </ul>
    <h3>Other toggles</h3>
    <ul>
      <li><kbd>N</kbd> &mdash; day / night lighting in the 3D view.</li>
      <li><kbd>T</kbd> &mdash; dimension lines/labels, both views. A cupboard's interior dimensions show only while it's open.</li>
      <li><kbd>L</kbd> &mdash; room / wall name labels in the 3D view.</li>
      <li><kbd>U</kbd> &mdash; cycles ft-in &rarr; inches &rarr; mm for every dimension shown.</li>
    </ul>
    <div class="caveat">
      <strong>Accuracy note:</strong> every dimension in this model carries a provenance tag &mdash;
      <span style="color:#3BA55D">measured</span> (printed on the designer's site-measurement screenshots),
      <span style="color:#E0A526">brochure</span> (the architect's legend, ft-in only),
      or <span style="color:#9AA0A6">derived / inferred / estimated</span> (worked out from the measured/brochure
      numbers, read from model-flat photos of a similar unit, or scaled from sheet pixels where nothing was printed).
      No dimension here was invented: where a number could not be sourced, it is flagged rather than guessed.
      The floor plan's legend chips show this colour coding; the 3D view does not, since it's one continuous
      finished space rather than a technical drawing.
      Full schema, per-room sourcing and the logged conflicts are in
      <a href="./spec/50-data-model-notes.md" target="_blank" rel="noopener">spec/50-data-model-notes.md</a>.
    </div>
  `;
}

// ---------------------------------------------------------------- boot
populateRoomSelect();
initMinimap();
setRoomBarText(null);
applyState();
