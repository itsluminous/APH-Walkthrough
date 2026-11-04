// app.js — top-level app controller for the APH viewer.
// Owns UI state, persists it to localStorage, and drives the 2D/3D view modules.
import { FLAT } from './flat-data.js';
import { init as init2d, update as update2d } from './plan2d.js';
import { init as init3d, update as update3d } from './walk3d.js';
import { UNITS, UNIT_LABEL } from './units.js';

const STORAGE_KEY = 'aph-viewer';

const DEFAULT_STATE = {
  view: '2d',        // '2d' | '3d'
  furniture: true,
  dimensions: true,
  unit: 'ftin',       // 'ftin' | 'in' | 'mm'
  room: null,         // room id or null
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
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

// ---------------------------------------------------------------- DOM refs
const view2dEl = document.getElementById('view2d');
const view3dEl = document.getElementById('view3d');
const btnView2d = document.getElementById('btnView2d');
const btnView3d = document.getElementById('btnView3d');
const btnFurniture = document.getElementById('btnFurniture');
const btnDimensions = document.getElementById('btnDimensions');
const btnUnits = document.getElementById('btnUnits');
const roomSelect = document.getElementById('roomSelect');
const btnHelp = document.getElementById('btnHelp');
const helpOverlay = document.getElementById('helpOverlay');
const helpClose = document.getElementById('helpClose');
const helpContent = document.getElementById('helpContent');

let view2dInited = false;
let view3dInited = false;

// ---------------------------------------------------------------- room select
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

// ---------------------------------------------------------------- render / sync UI from state
function syncToolbarUI() {
  btnView2d.setAttribute('aria-pressed', String(state.view === '2d'));
  btnView3d.setAttribute('aria-pressed', String(state.view === '3d'));
  btnFurniture.setAttribute('aria-pressed', String(state.furniture));
  btnDimensions.setAttribute('aria-pressed', String(state.dimensions));
  btnUnits.textContent = `Units: ${UNIT_LABEL[state.unit]}`;
  roomSelect.value = state.room || '';

  view2dEl.classList.toggle('view-hidden', state.view !== '2d');
  view3dEl.classList.toggle('view-hidden', state.view !== '3d');
}

function ensureViewInited() {
  if (state.view === '2d' && !view2dInited) {
    init2d(view2dEl, FLAT, state);
    view2dInited = true;
  }
  if (state.view === '3d' && !view3dInited) {
    init3d(view3dEl, FLAT, state);
    view3dInited = true;
  }
}

function updateViews() {
  if (view2dInited) update2d(state);
  if (view3dInited) update3d(state);
}

function applyState() {
  syncToolbarUI();
  ensureViewInited();
  updateViews();
  saveState(state);
}

// ---------------------------------------------------------------- event wiring
btnView2d.addEventListener('click', () => { state.view = '2d'; applyState(); });
btnView3d.addEventListener('click', () => { state.view = '3d'; applyState(); });

btnFurniture.addEventListener('click', () => { state.furniture = !state.furniture; applyState(); });
btnDimensions.addEventListener('click', () => { state.dimensions = !state.dimensions; applyState(); });

btnUnits.addEventListener('click', () => {
  const idx = UNITS.indexOf(state.unit);
  state.unit = UNITS[(idx + 1) % UNITS.length];
  applyState();
});

roomSelect.addEventListener('change', () => {
  state.room = roomSelect.value || null;
  applyState();
});

function openHelp() {
  helpContent.innerHTML = helpHtml();
  helpOverlay.classList.remove('hidden');
}
function closeHelp() {
  helpOverlay.classList.add('hidden');
}
btnHelp.addEventListener('click', openHelp);
helpClose.addEventListener('click', closeHelp);
helpOverlay.addEventListener('click', (e) => { if (e.target === helpOverlay) closeHelp(); });
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !helpOverlay.classList.contains('hidden')) closeHelp();
  if (e.key === '?' && helpOverlay.classList.contains('hidden')) openHelp();
});

function helpHtml() {
  return `
    <h2 id="helpTitle">Help &amp; controls</h2>
    <h3>2D Plan</h3>
    <ul>
      <li><strong>Mouse:</strong> drag to pan, scroll wheel to zoom (zooms toward the cursor), double-click a room to zoom to it.</li>
      <li><strong>Touch:</strong> drag with one finger to pan, pinch with two fingers to zoom, double-tap a room to zoom to it.</li>
      <li><strong>Keyboard:</strong> arrow keys pan, <kbd>+</kbd> / <kbd>-</kbd> zoom in/out, <kbd>0</kbd> or <kbd>F</kbd> fits the whole flat on screen.</li>
      <li>Hover (or tap, on touch) a furniture item for its name, dimensions, provenance, material and source.</li>
      <li>Use <em>Jump to room…</em> to centre the plan on a room.</li>
    </ul>
    <h3>3D Walkthrough</h3>
    <ul>
      <li><strong>Mouse + keyboard:</strong> click the view to lock the pointer and look around, <kbd>W A S D</kbd> or arrow keys to move, <kbd>Shift</kbd> to move faster, <kbd>Esc</kbd> releases the pointer (then <kbd>Q</kbd> / <kbd>E</kbd> turn left/right while unlocked).</li>
      <li><strong>Touch:</strong> drag anywhere to look around; the on-screen joystick (bottom-left) moves you.</li>
    </ul>
    <h3>Toggles</h3>
    <ul>
      <li><strong>Furniture:</strong> show or hide modelled furniture/fixtures, in both views.</li>
      <li><strong>Dimensions:</strong> show or hide dimension lines/labels, in both views.</li>
      <li><strong>Units:</strong> cycles ft-in → inches → mm for every dimension shown.</li>
    </ul>
    <div class="caveat">
      <strong>Accuracy note:</strong> every dimension in this model carries a provenance tag —
      <span style="color:#3BA55D">measured</span> (printed on the designer's site-measurement screenshots),
      <span style="color:#E0A526">brochure</span> (the architect's legend, ft-in only),
      or <span style="color:#9AA0A6">derived / inferred / estimated</span> (worked out from the measured/brochure
      numbers, read from model-flat photos of a similar unit, or scaled from sheet pixels where nothing was printed).
      No dimension here was invented: where a number could not be sourced, it is flagged rather than guessed.
      Use the legend chips in the toolbar to read the colour coding on screen.
      Full schema, per-room sourcing and the logged conflicts are in
      <a href="./spec/50-data-model-notes.md" target="_blank" rel="noopener" id="helpSpecLink">spec/50-data-model-notes.md</a>.
    </div>
  `;
}

// ---------------------------------------------------------------- boot
populateRoomSelect();
applyState();
