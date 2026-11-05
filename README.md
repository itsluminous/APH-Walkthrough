# Adarsh Park Heights — 3 BHK Type D Viewer

An interactive, dimensionally-accurate web viewer for one specific flat: Adarsh Park Heights,
3 BHK Type D, Bangalore, as laid out by the owner's interior designer. It renders the same flat
two ways in one page — a **2D floor plan** and a **first-person 3D walkthrough** (Rapier physics,
real door/cupboard interaction, three independently-toggleable display layers) — with toggles for
furniture, interior, dimensions, labels, day/night and units. Vite-built static site: `npm run
build` produces `docs/`, which this repo also commits directly so GitHub Pages can serve it with
zero CI runs.

## What this is (and isn't)

This is a personal as-built/as-designed reference model, not a generic floor-plan tool. Every
wall, room, opening and furniture item is hand-transcribed from this flat's own architect plan
and interior-designer screenshots (see **Data provenance** below) — nothing is parametric or
user-editable. If you're looking for a floor-plan *editor*, this isn't it; if you want to see
exactly how this flat is laid out, with real numbers and an honest account of which numbers are
solid and which are estimated, that's what it's for.

## Running it locally

```bash
npm install
npm run dev       # Vite dev server with hot reload, http://localhost:5173/
npm run build     # production build into docs/
npm run preview   # serve the docs/ build locally, http://localhost:4173/
```

Node 18+ recommended. Three.js, Rapier (`@dimforge/rapier3d-compat`) and Vite are regular npm
dependencies (see `package.json`) — there is no CDN import at runtime any more (the previous
no-build version loaded three.js via an import map from a CDN; this version bundles it).

## Publishing on GitHub Pages

Two independent ways to serve this, pick either (or both):

1. **No CI, zero Actions runs** — `docs/` is committed directly to this repo on every build.
   Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch** → branch
   `main`, folder **`/docs`**. Save; GitHub Pages serves the already-built `docs/index.html`.
   The included `.nojekyll` file (empty, by design) tells Pages to skip Jekyll processing, which
   would otherwise ignore files/folders starting with an underscore.
2. **CI rebuild on push** — `.github/workflows/pages.yml` builds and deploys via
   `actions/deploy-pages` on every push to `main`. Repo **Settings → Pages → Source: GitHub
   Actions** instead of the branch option above if you want Pages to always reflect the latest
   `main` even if someone forgets to run `npm run build` before committing.

`vite.config.js` sets `base: './'`, so the build works unmodified under a GitHub Pages project URL
(`https://<user>.github.io/<repo>/`) — no absolute `/`-rooted paths anywhere in the output.

## Controls

Full control reference is also in the in-app **Help (?)** button, top-right of the toolbar.

**2D Plan** — mouse: drag to pan, wheel to zoom (toward the cursor), double-click a room to zoom
to it. Touch: one-finger drag to pan, pinch to zoom, double-tap a room to zoom to it. Keyboard:
arrow keys pan, `+`/`-` zoom, `0` or `F` fits the whole flat. Hover (or tap) furniture for its
name, dimensions, provenance, material and source.

**3D Walkthrough** — mouse+keyboard: click the view to lock the pointer and look around,
`W A S D` or arrow keys to move, `Shift` to run, `E` or click to open/close a door or cupboard
within reach, `Esc` releases the pointer. If the browser denies pointer lock, click-and-drag on
the view looks around instead. Touch: drag anywhere to look, the on-screen joystick (bottom-left)
moves you, tap a door/cupboard to open or close it.

**Toolbar toggles** — `Interior` (built-ins: wardrobes, counters, cabinetry) and `Furniture`
(loose: sofa, bed, appliances, decor) show/hide independently in both views without reloading;
structural items (walls, doors, windows, WC/shower fixtures) are always shown. `Dimensions` shows
dimension lines/labels — a cupboard's interior dimensions only while it's open. `Units` cycles
ft-in → inches → mm for every dimension shown; `Jump to room…` recentres/teleports to a room in
whichever view is active. All toolbar state persists across reloads via `localStorage`.

## Data provenance — read this before trusting a number

Accuracy of dimensions and layout is this project's top priority. **No dimension in this model
was invented.** Every wall, room polygon, opening and furniture item carries a `provenance` tag,
and the UI colour-codes dimension text and furniture-label borders by it (see the legend chips
in the toolbar, and the **Help** overlay's accuracy note):

| Provenance | Colour | Meaning |
|---|---|---|
| `measured` | green `#3BA55D` | A number printed directly on the designer's site-measurement screenshots. |
| `brochure` | amber `#E0A526` | A number from the architect's floor-plan legend (ft-in only, no sub-foot precision). |
| `derived` | grey `#9AA0A6` | Arithmetic from measured/brochure numbers (e.g. "wall A minus wall B"). |
| `inferred` | grey `#9AA0A6` | Read from the *model flat*'s photos — a similar but not identical unit — because this flat's own source material didn't cover it. |
| `estimated` | grey `#9AA0A6` | Scaled off sheet pixels where nothing was printed anywhere (e.g. wall thickness). |

The toolbar legend and in-app labels collapse `derived`/`inferred`/`estimated` into one grey
"derived / inferred / estimated" bucket, since all three mean "not read off a printed number for
this exact flat" — but the underlying per-item tag in the data (and every tooltip) keeps the
finer distinction. The current data set: 45 furniture items measured, 61 inferred (model-flat
photos), 6 derived — logged by `tools/check-data.mjs`.

**Full schema, the coordinate system, per-room dimension sourcing, and every logged conflict
between the architect plan and the designer screenshots are in
[`spec/50-data-model-notes.md`](./spec/50-data-model-notes.md)** — also linked from the in-app
Help overlay. Where a conflict couldn't be resolved, it's documented there rather than silently
picked.

## Source material

- `spec/00-floor-plan.md` — the architect's plan, brochure legend dimensions (ft-in).
- `spec/10-foyer-living-dining.md`, `spec/20-kitchen-utility-bath.md`, `spec/30-bedrooms.md` —
  the interior designer's own screenshots, with dimensions as printed (inches).
- `spec/40-model-flat.md` — photos of the builder's model flat (a similar, not identical, unit);
  used only to infer details the above don't cover, and always tagged `inferred`.
- `spec/50-data-model-notes.md` — the schema reference for `flat-data.js`, and the conflict log.
- `Pictures/` — the underlying screenshots and photos the specs above transcribe.

## File map

| File | Role |
|---|---|
| `index.html` | Vite entry page: toolbar markup, Help overlay markup, CSS, `<script type="module" src="/src/main.js">`. |
| `vite.config.js` | `base:'./'`, `build.outDir:'docs'`, `assetsInclude:['**/*.hdr']`. |
| `src/main.js` | Top-level controller: owns UI state, persists it to `localStorage`, switches between the 2D/3D views (lazy-inits each on first use, keeps exactly one visible), wires the toolbar and Help overlay. |
| `src/engine/scene.js` | The 3D walkthrough engine: three.js scene (walls/floors/ceiling/furniture/lighting), Rapier physics (static wall/furniture/floor colliders, kinematic door colliders, `KinematicCharacterController` player), openable doors/cupboards, three display layers, desktop pointer-lock + drag-to-look + keyboard and mobile joystick+drag-look navigation, floating labels. See `spec/80-engine-notes.md`. |
| `src/data/units.js` | Inch-based dimension formatting/conversion (`fmt`, `fmtDims`) for the three display units. |
| `src/data/flat-data.js` | Canonical data model: rooms (polygons), openings (doors/windows), walls (generated from room polygons), and normalised furniture placements. Every room/opening carries a `provenance` tag. **Source of truth for geometry.** |
| `src/data/flat-furniture.js` | Raw furniture item authoring list (type, footprint, material, provenance, layer, openable parts, interior dims, notes) that `flat-data.js` normalises. |
| `src/data/plan2d.js` | The 2D floor-plan renderer: pure SVG, pan/zoom/pinch, dimension lines, furniture icons (filtered by display layer), tooltips. |
| `src/data/minimap.js` | The in-HUD minimap (room outline rotates under a fixed player marker). |
| `public/assets/` | Shipped PBR textures + HDRI (Vite serves `public/` at the site root). |
| `assets/` | Source/reference copy of the same assets plus `manifest.json`/`LICENSES.md`/`ref/` (reference-site comparison fetches) — not shipped in the build. |
| `docs/` | Build output, committed directly so GitHub Pages can serve `main:/docs` with zero CI. |
| `spec/` | The text specs described above — the actual source of truth this whole app transcribes. |
| `tools/check-data.mjs` | Data integrity check: positive dimensions, furniture inside its room, openings on a real wall, room-area totals vs. the brochure carpet area, layer/openable-part validity. Run with `node tools/check-data.mjs`. |
| `Pictures/` | Source screenshots/photos referenced by the specs. |
| `.nojekyll` | Empty marker file telling GitHub Pages to skip Jekyll processing. |

## Verifying changes

```bash
node --check src/main.js && node --check src/data/units.js && node --check src/data/flat-data.js \
  && node --check src/data/flat-furniture.js && node --check src/data/plan2d.js
node tools/check-data.mjs
npm run build
```

The second command re-validates the data model (dimensions, furniture containment, opening
placement, provenance counts, layer/openable-part validity) and prints `ALL CHECKS PASSED` on
success. The build is the real syntax/bundling check for `src/engine/scene.js` (ESM + bundler
resolution for `three/addons/*` and `@dimforge/rapier3d-compat` means a standalone `node --check`
isn't a meaningful check for that file alone).
